import { GoogleGenerativeAI } from '@google/generative-ai';

// API keys with fallback support (Fourth key removed - suspended)
const API_KEYS = [
  process.env.GEMINI_API_KEY || "AIzaSyCqiHOLDMf_WlIyUCa1bX_-XMQ_7sKaBpA",
  process.env.GEMINI_API_KEY_ALT || "AIzaSyBuU_VMkH6AsKqm2AJOxS5D40jcCfZv2ks",
  "AIzaSyAfxRCB31CWA7XJMEIM6LTFMqHy9gqV_dI"
].filter(Boolean);

// Active models in priority order (tested and verified working)
const ACTIVE_MODELS = [
  "gemini-2.0-flash-lite",  // Fast and reliable
  "gemini-2.0-flash",        // Good balance
  "gemini-2.5-flash"         // Latest version (may be overloaded)
];

const GEMINI_MODEL = process.env.GEMINI_MODEL || ACTIVE_MODELS[0];

if (API_KEYS.length === 0) {
  console.warn('[geminiClient] ⚠ No GEMINI_API_KEY found. Falling back to stubbed responses.');
}

// Track current API key and model indexes
let currentApiKeyIndex = 0;
let currentModelIndex = ACTIVE_MODELS.indexOf(GEMINI_MODEL);
if (currentModelIndex === -1) currentModelIndex = 0;

function getModel() {
  if (API_KEYS.length === 0) return null;
  
  const apiKey = API_KEYS[currentApiKeyIndex];
  const modelName = ACTIVE_MODELS[currentModelIndex];
  
  const genAI = new GoogleGenerativeAI(apiKey);
  return genAI.getGenerativeModel({
    model: modelName,
    generationConfig: {
      temperature: 0.7,
      topP: 0.9,
      topK: 40
    }
  });
}


// Call Gemini API for text generation with retry and fallback logic.
export async function callGeminiText({ prompt, system, messages = [], user, fallback = 'Response unavailable.', responseMimeType }) {
  const model = getModel();
  
  if (!model) {
    console.log('[geminiClient] Using fallback response (no API key)');
    return fallback;
  }

  const contents = [];

  if (Array.isArray(messages) && messages.length > 0) {
    for (const message of messages) {
      if (!message || !message.text) continue;
      contents.push({ role: message.role || 'user', parts: [{ text: message.text }] });
    }
  }

  if (typeof prompt === 'string' && prompt.trim().length > 0) {
    contents.push({ role: 'user', parts: [{ text: prompt }] });
  }

  if (typeof user === 'string' && user.trim().length > 0) {
    contents.push({ role: 'user', parts: [{ text: user }] });
  }

  if (contents.length === 0) {
    console.warn('[geminiClient] No prompt content supplied.');
    return fallback;
  }

  const request = { contents };

  if (system) {
    request.systemInstruction = { role: 'system', parts: [{ text: system }] };
  }

  if (responseMimeType) {
    request.generationConfig = {
      ...(request.generationConfig || {}),
      responseMimeType
    };
  }

  // Retry logic with API key and model rotation
  const maxRetries = API_KEYS.length * ACTIVE_MODELS.length;
  let attempts = 0;
  
  while (attempts < maxRetries) {
    try {
      const currentModel = getModel();
      const modelName = ACTIVE_MODELS[currentModelIndex];
      const apiKeyNum = currentApiKeyIndex + 1;
      
      console.log(`[geminiClient] Attempting with model: ${modelName}, API key #${apiKeyNum}, attempt ${attempts + 1}/${maxRetries}`);
      
      const result = await currentModel.generateContent(request);
      const response = await result.response;

      let text = '';
      
      try {
        text = response.text();
      } catch (textError) {
        console.warn('[geminiClient] Could not call response.text():', textError.message);
        const candidates = response?.candidates || [];
        text = candidates
          .flatMap((candidate) => candidate?.content?.parts || [])
          .map((part) => part?.text)
          .filter(Boolean)
          .join('\n');
      }

      if (typeof text === 'string') {
        text = text.trim();

        if (responseMimeType === 'application/json') {
          text = text.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
        }
      }

      if (!text) {
        console.warn('[geminiClient] Empty response received from Gemini.');
        return fallback;
      }

      console.log(`[geminiClient] ✓ Successfully received response from ${modelName}`);
      return text;
      
    } catch (e) {
      attempts++;
      const isModelError = e.message?.includes('not found') || e.message?.includes('404');
      const isRateLimit = e.message?.includes('429') || e.message?.includes('quota');
      const isAuthError = e.message?.includes('401') || e.message?.includes('403') || e.message?.includes('API key');
      
      console.error(`[geminiClient] API error (attempt ${attempts}):`, e.message);
      
      if (isModelError) {
        // Try next model
        currentModelIndex = (currentModelIndex + 1) % ACTIVE_MODELS.length;
        console.log(`[geminiClient] Switching to model: ${ACTIVE_MODELS[currentModelIndex]}`);
      } else if (isAuthError || isRateLimit) {
        // Try next API key
        currentApiKeyIndex = (currentApiKeyIndex + 1) % API_KEYS.length;
        console.log(`[geminiClient] Switching to API key #${currentApiKeyIndex + 1}`);
      } else {
        // For other errors, try both next key and next model
        currentApiKeyIndex = (currentApiKeyIndex + 1) % API_KEYS.length;
        if (currentApiKeyIndex === 0) {
          currentModelIndex = (currentModelIndex + 1) % ACTIVE_MODELS.length;
        }
      }
      
      // If we've tried all combinations, give up
      if (attempts >= maxRetries) {
        console.error('[geminiClient] All retry attempts exhausted');
        return fallback;
      }
      
      // Small delay before retry
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }
  
  return fallback;
}

// Simple async generator to simulate token streaming over SSE.
export async function* simulateStream(fullText) {
  const parts = fullText.split(/(\s+)/);
  for (const p of parts) {
    yield p;
    await new Promise(r => setTimeout(r, 20));
  }
}
