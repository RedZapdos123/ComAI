import { Router } from 'express';
import { sanitizeText } from '../lib/moderation.js';
import { callGeminiText } from '../lib/geminiClient.js';
import StoryNode from '../models/StoryNode.js';

const router = Router();

// Track story progress to ensure exactly 5 chapters
const storyProgress = new Map(); // storyId -> { nodeCount, ended }

// POST /api/story - Generate or continue interactive story.
router.post('/', async (req, res, next) => {
  try {
    const { theme = '', nodeId, choiceId, storyId } = req.body || {};
    const safeTheme = sanitizeText(String(theme).slice(0, 200));

    // If no nodeId: generate root node.
    if (!nodeId) {
      if (!safeTheme) {
        return res.status(400).json({ error: 'Theme is required' });
      }

      const newStoryId = `s_${Date.now()}`;
      storyProgress.set(newStoryId, { nodeCount: 1, ended: false });

      const system = (
        '# ROLE: Interactive Story Creator for Online Safety Education\n\n' +
        '## YOUR TASK:\n' +
        'Create an engaging, educational interactive story opening about online safety.\n\n' +
        '## STORY REQUIREMENTS:\n' +
        '- **Length:** 80-120 words\n' +
        '- **Style:** Engaging narrative that hooks the reader\n' +
        '- **Content:** Realistic online safety scenario related to the theme\n' +
        '- **Tension:** Create a clear decision point with stakes\n' +
        '- **Relatability:** Use scenarios teens/young adults actually face\n\n' +
        '## CHOICES (EXACTLY 3 REQUIRED):\n' +
        'Each choice must include:\n' +
        '1. **id**: "c1", "c2", or "c3"\n' +
        '2. **text**: Clear, actionable choice (5-10 words)\n' +
        '3. **consequence**: One sentence showing immediate result\n' +
        '4. **note**: One sentence teaching moment (start with emoji if fitting)\n\n' +
        '## CHOICE STRUCTURE:\n' +
        '- Choice 1: Safe/recommended action\n' +
        '- Choice 2: Cautious/seeking help option\n' +
        '- Choice 3: Risky/problematic action (shows consequences)\n\n' +
        '## OUTPUT FORMAT (CRITICAL - MUST BE VALID JSON):\n' +
        '```json\n' +
        '{\n' +
        '  "nodeText": "Your engaging story scenario here...",\n' +
        '  "choices": [\n' +
        '    {\n' +
        '      "id": "c1",\n' +
        '      "text": "Action description",\n' +
        '      "consequence": "What happens next",\n' +
        '      "note": "Learning point"\n' +
        '    }\n' +
        '  ]\n' +
        '}\n' +
        '```\n\n' +
        '## QUALITY CHECKLIST:\n' +
        '- ✓ Story creates emotional investment\n' +
        '- ✓ Choices have clear differences\n' +
        '- ✓ Consequences are realistic and immediate\n' +
        '- ✓ Learning notes are educational but not preachy\n' +
        '- ✓ JSON is perfectly formatted\n\n' +
        'Output ONLY the JSON, nothing else.'
      );

      const raw = await callGeminiText({
        system,
        user: `Theme: ${safeTheme}\n\nCreate the OPENING scene of an interactive story. This is node 1 of a story that will have 3-10 total nodes. Make it compelling!`,
        fallback: '{"nodeText":"You receive a message from an unknown account asking for personal info.","choices":[{"id":"c1","text":"Ignore it","consequence":"You stay safe and avoid oversharing.","note":"🛡️ Protect your privacy."},{"id":"c2","text":"Ask a trusted adult","consequence":"You get guidance and feel supported.","note":"👥 Seek help when unsure."},{"id":"c3","text":"Share your phone number","consequence":"You risk unwanted contact.","note":"⚠️ Never share sensitive info."}]}',
        responseMimeType: 'application/json'
      });

      // Best-effort JSON parse.
      let parsed;
      try { 
        parsed = JSON.parse(raw); 
      } catch (e) {
        parsed = { 
          nodeText: 'A friend asks for your password to "help" with a game.', 
          choices: [
            { id: 'c1', text: 'Say no and suggest alternatives' },
            { id: 'c2', text: 'Ask a parent/teacher for advice' },
            { id: 'c3', text: 'Share your password' }
          ]
        };
      }

      const newNode = await StoryNode.create({
        storyId: newStoryId,
        nodeText: parsed.nodeText || 'Stay safe online by keeping info private.',
        choices: (parsed.choices || []).map((c, i) => ({ 
          id: c.id || `c${i + 1}`, 
          text: c.text || `Choice ${i + 1}`, 
          consequence: c.consequence || '', 
          note: c.note || '',
          nextNodeId: '' 
        })),
        meta: { theme: safeTheme, nodeNumber: 1 },
        createdAt: new Date()
      }).catch(async () => ({ 
        _id: `mem_${Date.now()}`, 
        storyId: newStoryId,
        nodeText: parsed.nodeText, 
        choices: parsed.choices || [], 
        meta: { theme: safeTheme, nodeNumber: 1 } 
      }));

      return res.json({
        storyId: newStoryId,
        nodeId: String(newNode._id),
        nodeText: newNode.nodeText,
        choices: newNode.choices.map(c => ({ 
          id: c.id, 
          text: c.text,
          consequence: c.consequence,
          note: c.note
        })),
        progress: { current: 1, total: 5 }
      });
    }

    // If choiceId present: branch to next node.
    if (nodeId && choiceId) {
      const prev = await StoryNode.findById(nodeId).catch(() => null);
      const currentStoryId = storyId || prev?.storyId || `s_${Date.now()}`;
      const progress = storyProgress.get(currentStoryId) || { nodeCount: 1, ended: false };
      
      const nodeNumber = progress.nodeCount + 1;
      const chosenOption = (prev?.choices || []).find(c => c.id === choiceId);
      const context = prev ? `Previous: ${prev.nodeText}\nUser chose: ${chosenOption?.text || 'unknown'}\nConsequence: ${chosenOption?.consequence || ''}` : '';

      // Story always ends at chapter 5
      const shouldEnd = nodeNumber >= 5;

      const system = shouldEnd
        ? (
          'You are wrapping up an educational interactive story about online safety.\n\n' +
          'Create a CONCLUDING scene (80-120 words) that:\n' +
          '1. Shows the outcome of their journey based on their previous choice\n' +
          '2. Reinforces key safety lessons learned\n' +
          '3. Provides a satisfying resolution\n' +
          '4. Ends with an empowering message about staying safe online\n\n' +
          'Provide ONE choice only:\n' +
          '{"id":"end","text":"Finish story","consequence":"Story complete!","note":"Remember these lessons to stay safe online."}\n\n' +
          'OUTPUT ONLY VALID JSON:\n' +
          '{"nodeText":"...","choices":[{"id":"end","text":"Finish story","consequence":"...","note":"..."}],"ending":true}'
        )
        : (
          'You are continuing an interactive educational story about online safety.\n\n' +
          `This is node ${nodeNumber} of the story. Create a scene (80-120 words) that:\n` +
          '1. Shows what happens based on their previous choice\n' +
          '2. Introduces a new decision point or complication\n' +
          '3. Maintains engagement and teaches safety concepts\n\n' +
          'Provide exactly 3 choices with different risk levels (safe, cautious, risky).\n\n' +
          'OUTPUT ONLY VALID JSON:\n' +
          '{"nodeText":"...","choices":[{"id":"c1","text":"...","consequence":"...","note":"..."},...]}'
        );

      const raw = await callGeminiText({
        system,
        user: `Theme: ${safeTheme}\nStory progress: Node ${nodeNumber}\n\n${context}\n\nContinue the story based on this context.`,
        fallback: shouldEnd
          ? '{"nodeText":"You made it through safely by making thoughtful choices. Remember: online safety comes from thinking before acting, trusting your instincts, and asking for help when needed. You\'ve got this!","choices":[{"id":"end","text":"Finish story","consequence":"Story complete!","note":"Remember these lessons to stay safe online."}],"ending":true}'
          : '{"nodeText":"You decide how to respond next.","choices":[{"id":"c1","text":"Set boundaries","consequence":"You protect your wellbeing.","note":"Boundaries are healthy."},{"id":"c2","text":"Report and block","consequence":"You reduce harm to others.","note":"Reporting helps keep spaces safe."},{"id":"c3","text":"Engage further","consequence":"The situation escalates.","note":"Avoid risky conversations."}]}',
        responseMimeType: 'application/json'
      });

      let parsed;
      try { 
        parsed = JSON.parse(raw); 
      } catch (e) {
        parsed = shouldEnd
          ? { 
            nodeText: 'Your journey taught you valuable lessons about staying safe online. Well done!', 
            choices: [{ id: 'end', text: 'Finish story', consequence: 'Story complete!', note: 'Stay safe online!' }],
            ending: true
          }
          : { 
            nodeText: 'Consider your next move carefully.', 
            choices: [
              { id: 'c1', text: 'Set boundaries', consequence: 'You protect yourself.', note: 'Boundaries matter.' },
              { id: 'c2', text: 'Report and block', consequence: 'You stay safe.', note: 'Report harmful content.' },
              { id: 'c3', text: 'Engage further', consequence: 'Risk increases.', note: 'Think before acting.' }
            ]
          };
      }

      // Update progress
      storyProgress.set(currentStoryId, { 
        nodeCount: nodeNumber, 
        ended: parsed.ending || false 
      });

      const nextNode = await StoryNode.create({
        storyId: currentStoryId,
        nodeText: parsed.nodeText,
        choices: (parsed.choices || []).map((c, i) => ({ 
          id: c.id || `c${i + 1}`, 
          text: c.text || `Choice ${i + 1}`, 
          consequence: c.consequence || '', 
          note: c.note || '',
          nextNodeId: '' 
        })),
        meta: { 
          theme: safeTheme, 
          parentId: nodeId, 
          choiceId,
          nodeNumber,
          ending: parsed.ending || false
        },
        createdAt: new Date()
      }).catch(async () => ({ 
        _id: `mem_${Date.now()}`, 
        storyId: currentStoryId,
        nodeText: parsed.nodeText, 
        choices: parsed.choices || [], 
        meta: { theme: safeTheme, parentId: nodeId, choiceId, nodeNumber } 
      }));

      return res.json({
        storyId: currentStoryId,
        nodeId: String(nextNode._id),
        nodeText: nextNode.nodeText,
        choices: nextNode.choices.map(c => ({ 
          id: c.id, 
          text: c.text,
          consequence: c.consequence,
          note: c.note
        })),
        progress: { 
          current: nodeNumber, 
          total: 5,
          ending: parsed.ending || false
        }
      });
    }

    // If nodeId provided but no choiceId, return existing node.
    const existing = await StoryNode.findById(nodeId).catch(() => null);
    if (!existing) return res.status(404).json({ error: 'Story node not found' });

    const currentStoryId = storyId || existing.storyId;
    const progress = storyProgress.get(currentStoryId) || { nodeCount: existing.meta?.nodeNumber || 1, ended: false };

    return res.json({
      storyId: currentStoryId,
      nodeId,
      nodeText: existing.nodeText,
      choices: (existing.choices || []).map(c => ({ 
        id: c.id, 
        text: c.text,
        consequence: c.consequence,
        note: c.note
      })),
      progress: {
        current: existing.meta?.nodeNumber || 1,
        total: 5,
        ending: existing.meta?.ending || false
      }
    });
  } catch (err) {
    next(err);
  }
});

export default router;
