import { Router } from 'express';
import { preModerate, postModerate, sanitizeText } from '../lib/moderation.js';
import { callGeminiText } from '../lib/geminiClient.js';
import { htmlWordDiff } from '../lib/diffUtil.js';
import Conversation from '../models/Conversation.js';

const router = Router();

// POST /api/rewrite - Rewrite or filter offensive text.
router.post('/', async (req, res, next) => {
  try {
    const { text = '', mode = 'rewrite' } = req.body || {};
    const input = sanitizeText(String(text).slice(0, 4000));

    if (!input) {
      return res.status(400).json({ error: 'Text is required' });
    }

    const pre = preModerate(input);

    // Build SafeText prompt - robust natural language output with structured rationale
    const system = mode === 'rewrite'
      ? (
        'You are an expert communication coach and text transformation specialist.\n\n' +
        '## YOUR TASK:\n' +
        'Transform offensive, harmful, or inappropriate text into respectful, constructive communication while preserving the user\'s core message and emotional intent.\n\n' +
        '## STRICT OUTPUT FORMAT (YOU MUST FOLLOW THIS EXACTLY):\n' +
        'Line 1: The rewritten text in natural, conversational language (NO markup, NO formatting)\n' +
        'Line 2: Empty line\n' +
        'Line 3: *Rationale: [One clear, specific sentence explaining what was changed and why]\n\n' +
        '## TRANSFORMATION RULES:\n' +
        '1. Remove all slurs, profanity, insults, threats, and explicit content\n' +
        '2. Preserve emotional intent (anger, frustration, disagreement) but express it respectfully\n' +
        '3. Convert attacks into "I" statements or constructive feedback\n' +
        '4. Replace aggressive language with assertive language\n' +
        '5. Keep the same general length and tone (formal/informal)\n\n' +
        '## EXAMPLES:\n' +
        'Input: "You\'re a f***ing idiot and I hate working with you"\n' +
        'Output:\n' +
        'I\'m extremely frustrated with how this is going and I need a break from this collaboration.\n\n' +
        '*Rationale: Removed profanity and personal attack, reframed as an "I" statement expressing frustration with the situation rather than attacking the person.\n\n' +
        'Input: "This project is sh*t and you all are incompetent morons"\n' +
        'Output:\n' +
        'I have serious concerns about this project\'s direction and I think we need to reassess our approach and strategy.\n\n' +
        '*Rationale: Replaced profanity and insults with constructive criticism and a professional request for improvement.\n\n' +
        'Input: "Get lost you worthless piece of garbage"\n' +
        'Output:\n' +
        'I need some space right now and would prefer not to engage further.\n\n' +
        '*Rationale: Removed dehumanizing language and converted hostile dismissal into a respectful boundary-setting statement.\n\n' +
        '## REMEMBER:\n' +
        '- NO extra text, NO explanations outside the format\n' +
        '- The rationale MUST start with "*Rationale: "\n' +
        '- Keep rewritten text authentic and human-sounding\n' +
        '- Preserve context: if they\'re angry, show assertiveness; if sad, show vulnerability'
      )
      : (
        'You are a content safety filter with expertise in identifying harmful language.\n\n' +
        '## YOUR TASK:\n' +
        'Filter out offensive, harmful, or inappropriate content and explain what was removed.\n\n' +
        '## STRICT OUTPUT FORMAT:\n' +
        'Line 1: [Content filtered for safety]\n' +
        'Line 2: Empty line\n' +
        'Line 3: *Rationale: [Specific explanation of what type of content was removed and why it violates standards]\n\n' +
        '## FILTERING CATEGORIES:\n' +
        '- Hate speech (racial, ethnic, religious slurs)\n' +
        '- Violence and threats\n' +
        '- Sexual content\n' +
        '- Harassment and bullying\n' +
        '- Self-harm content\n\n' +
        '## EXAMPLE:\n' +
        'Input: "You n****r deserve to die you f***ing piece of sh*t"\n' +
        'Output:\n' +
        '[Content filtered for safety]\n\n' +
        '*Rationale: Removed racial slur, death threat, and extreme profanity. This content violated multiple community standards including hate speech and violent threats.'
      );

    let rewritten = await callGeminiText({
      system,
      user: `Transform this text:\n\n"${input}"`,
      fallback: mode === 'filter'
        ? '[Content filtered for safety]\n\n*Rationale: Removed potentially harmful language that could violate community standards.'
        : 'I need to communicate this differently, but I\'m having trouble finding the right words.\n\n*Rationale: Content required transformation but could not be processed. Please rephrase your message.'
    });

    // Robust parsing: ensure format is correct
    rewritten = rewritten.trim();
    
    // If rationale is missing, add a generic one
    if (!rewritten.includes('*Rationale:')) {
      const lines = rewritten.split('\n').filter(l => l.trim());
      const mainText = lines[0] || rewritten;
      rewritten = `${mainText}\n\n*Rationale: Text was transformed to remove offensive language and improve communication quality.`;
    }
    
    // Ensure there's a blank line before rationale
    rewritten = rewritten.replace(/\n\*Rationale:/g, '\n\n*Rationale:').replace(/\n{3,}/g, '\n\n');

    const post = postModerate(rewritten);
    const finalOut = post.flag
      ? '[Content held for safety review. Please revise your input to remove harmful or explicit language.]'
      : rewritten;

    // Diff (highlight changes in rewritten)
    const diffHtml = htmlWordDiff(input, finalOut);

    // Save minimal conversation
    try {
      await Conversation.create({
        type: 'safetext',
        messages: [
          { sender: 'user', text: input },
          { sender: 'ai', text: finalOut, meta: { mode } }
        ],
        createdAt: new Date()
      });
    } catch (e) {
      // ok if Mongo disabled
      console.log('[rewrite] Could not save to DB:', e.message);
    }

    return res.json({ 
      rewritten: finalOut, 
      diffHtml, 
      moderation: { preFlag: pre.flag, postFlag: post.flag } 
    });
  } catch (err) {
    next(err);
  }
});

export default router;
