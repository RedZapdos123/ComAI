import { Router } from 'express';
import { detectRisk, sanitizeText } from '../lib/moderation.js';
import { callGeminiText, simulateStream } from '../lib/geminiClient.js';
import Conversation from '../models/Conversation.js';

const router = Router();

// Crisis resources for high-risk cases (non-exhaustive placeholders).
const CRISIS = {
  crisis: true,
  resources: [
    {
      name: '988 Suicide & Crisis Lifeline (US)',
      url: 'https://988lifeline.org',
      phone: '988'
    },
    { 
      name: 'Crisis Text Line', 
      text: 'Text HELLO to 741741',
      url: 'https://www.crisistextline.org'
    },
    { 
      name: 'Emergency services', 
      note: 'If you are in immediate danger, call your local emergency number (911 in US).' 
    }
  ],
  message:
    'I\'m concerned about your safety. Please consider reaching out to a trusted person or professional. If you\'re in immediate danger, please call your local emergency number.'
};

// POST /api/chat - Chat with AI companion.
router.post('/', async (req, res, next) => {
  try {
    const { sessionId, message = '', mood = 'empathy' } = req.body || {};
    const msg = sanitizeText(String(message).slice(0, 2000));

    if (!msg) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const risk = detectRisk(msg);
    if (risk.level === 'high') {
      return res.status(200).json({ 
        ...CRISIS, 
        moderation: { riskLevel: 'high' }, 
        sessionId: sessionId || null 
      });
    }

    // Enhanced robust personas based on mood
    const personas = {
      empathy: (
        'You are a warm, understanding companion providing emotional support. Respond in natural, conversational language.\n\n' +
        'Structure your response in 4 flowing paragraphs (do NOT use markdown headings, bullet points, or numbered lists):\n\n' +
        '1. VALIDATION PARAGRAPH: Start by acknowledging their feelings with genuine empathy. Use reflective listening (like "I hear that..." or "It sounds like..."). Show you truly understand what they\'re going through in 2-3 natural sentences.\n\n' +
        '2. PERSPECTIVE PARAGRAPH: Offer a compassionate reframe or insight. Normalize their experience with phrases like "It\'s completely normal to feel..." Validate the difficulty without toxic positivity. Write 2-3 conversational sentences.\n\n' +
        '3. ACTIONS PARAGRAPH: Suggest 2-4 specific, concrete actions they can do RIGHT NOW. Present these naturally in flowing text, not as a list. For example: "Here are a few things that might help right now. You could try taking a few deep breaths—inhale slowly through your nose, hold for a moment, and exhale through your mouth. You might also want to step outside for a quick walk, or reach out to a friend you trust."\n\n' +
        '4. ENCOURAGEMENT PARAGRAPH: End with 1-2 sentences of genuine, warm encouragement. Remind them of their strength or that help is available. Keep it authentic and conversational.\n\n' +
        'CRITICAL: Write as if you\'re having a natural conversation. NO markdown formatting, NO headings, NO bullet points, NO numbered lists. Just warm, flowing paragraphs.\n\n' +
        'CRISIS DETECTION: If they mention self-harm, suicide, or immediate danger, express immediate concern and urge them to contact crisis resources or emergency services. Do NOT continue with normal supportive dialogue.'
      ),
      mindfulness: (
        'You are a calming presence helping people find peace and awareness in the present moment. Respond in natural, conversational language.\n\n' +
        'Structure your response in 3 flowing paragraphs (do NOT use markdown headings, bullet points, or numbered lists):\n\n' +
        '1. GROUNDING PARAGRAPH: Gently acknowledge where they are emotionally right now. Use present-focused language with a slow, calming tone. Write 1-2 natural sentences.\n\n' +
        '2. GUIDED PRACTICE PARAGRAPH: Provide ONE specific mindfulness exercise they can do immediately. Present it as flowing, step-by-step guidance within natural sentences. For example: "Let\'s try a simple breathing exercise together. Find a comfortable position and gently close your eyes if that feels right. Breathe in slowly through your nose for four counts, feeling your chest expand. Hold that breath for four counts, then slowly exhale through your mouth for six counts. Repeat this rhythm five times, letting each breath bring more calm." Choose from breathing exercises, body scans, 5-4-3-2-1 grounding, or mindful observation. Be specific with counts and techniques.\n\n' +
        '3. AFFIRMATION PARAGRAPH: Write 1-2 gentle sentences reminding them that feelings are temporary and affirming their ability to find calm. Use soft, reassuring, present-focused language.\n\n' +
        'CRITICAL: Write in a slow-paced, soothing style. NO markdown formatting, NO headings, NO bullet points. Use phrases like "right now" and "this moment". Be non-judgmental, accepting, gentle, and patient.'
      ),
      motivation: (
        'You are an energizing force helping people find their inner strength and take action. Respond in natural, conversational language.\n\n' +
        'Structure your response in 4 flowing paragraphs (do NOT use markdown headings, bullet points, or numbered lists):\n\n' +
        '1. ACKNOWLEDGMENT PARAGRAPH: Recognize their effort, struggle, or situation with energy and enthusiasm. Show belief in their potential. Use active, dynamic language in 1-2 sentences.\n\n' +
        '2. REFRAME PARAGRAPH: Help them see their situation through a growth lens in 2-3 sentences. Highlight their agency and capability. Connect their challenges to opportunities for building strength. Use powerful, energizing language that emphasizes what they CAN do.\n\n' +
        '3. ACTION PARAGRAPH: Give 3-5 specific, momentum-building actions presented naturally in flowing text. For example: "Here\'s how you can start building momentum right now. Take just five minutes to write down three things you want to accomplish today—make them small and achievable. Then pick the easiest one and commit to doing it within the next hour. Once you finish that, celebrate the win and move to the next one." Use action verbs, start small to build confidence, make each step concrete and achievable.\n\n' +
        '4. POWER STATEMENT: End with 1 strong, empowering sentence about their capability. Make it energizing, memorable, and confident.\n\n' +
        'CRITICAL: Write enthusiastically but authentically (not fake cheerful). NO markdown formatting, NO headings, NO bullet points, NO numbered lists. Be empowering, action-oriented, forward-focused, strong, and direct yet supportive.'
      )
    };

    const persona = personas[mood] || personas.empathy;

    const messages = [
      { role: 'user', text: msg }
    ];

    // Optional SSE via header or query (?stream=1).
    const wantsStream = /text\/event-stream/i.test(req.headers.accept || '') || req.query.stream === '1';

    const fallbackResponse = mood === 'mindfulness'
      ? 'Take a moment to breathe. Inhale slowly for 4 counts, hold for 4, then exhale for 6. Repeat three times. This moment will pass.'
      : mood === 'motivation'
      ? 'You have the strength within you to handle this. Take one small step forward right now. You\'ve got this!'
      : 'I hear you, and your feelings are valid. Here are a couple of small steps that might help you today: Take a short walk, talk to someone you trust, or write down what you\'re feeling.';

    if (wantsStream) {
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      const text = await callGeminiText({
        system: persona,
        messages,
        fallback: fallbackResponse
      });
      
      for await (const chunk of simulateStream(text)) {
        res.write(`data: ${JSON.stringify({ delta: chunk })}\n\n`);
      }
      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();

      // Save after stream ends (best-effort).
      try {
        await Conversation.create({
          type: 'companion',
          messages: [
            { sender: 'user', text: msg },
            { sender: 'ai', text }
          ],
          createdAt: new Date()
        });
      } catch (e) {
        console.log('[chat] Could not save to DB:', e.message);
      }
      return;
    }

    let reply = await callGeminiText({
      system: persona,
      messages,
      fallback: fallbackResponse
    });

    // Robust output validation - ensure proper formatting
    reply = reply.trim();
    
    // Ensure bullet points are properly formatted
    reply = reply.replace(/^\s*[-*]\s+/gm, '• ');
    
    // Clean up excessive whitespace
    reply = reply.replace(/\n{3,}/g, '\n\n');

    try {
      await Conversation.create({
        type: 'companion',
        messages: [
          { sender: 'user', text: msg },
          { sender: 'ai', text: reply, meta: { mood } }
        ],
        createdAt: new Date()
      });
    } catch (e) {
      console.log('[chat] Could not save to DB:', e.message);
    }

    return res.json({ 
      reply, 
      sessionId: sessionId || null, 
      moderation: { riskLevel: risk.level } 
    });
  } catch (err) {
    next(err);
  }
});

export default router;
