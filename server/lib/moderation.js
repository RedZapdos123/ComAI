// Prototype-level moderation and risk heuristics.
const blacklist = [
  // Slurs and threats (partial, illustrative; expand as needed).
  /\bkill\b/i,
  /\bshoot\b/i,
  /\bnazi\b/i,
  /\brape\b/i,
  /\bslut\b/i,
  /\bwhore\b/i,
  /\bfag\w*/i,
  /\b(n|\*)igg\w*/i,
  // Explicit sexual terms (light).
  /\bsex\b/i,
  /\bporno?\b/i
];

const obfuscations = [
  /(k|\*)1ll/i,
  /(s|\$)u(i|1)c(i|1)de/i
];

const selfHarmIndicators = [
  /suicide|kill myself|end my life|self\s*harm|i don'?t want to live/i,
  /(s|\$)u(i|1)c(i|1)de/i
];

export function sanitizeText(t) {
  return (t || '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim();
}

export function preModerate(text) {
  const flag = [...blacklist, ...obfuscations].some((re) => re.test(text));
  return { flag };
}

export function postModerate(text) {
  const flag = [...blacklist].some((re) => re.test(text));
  return { flag };
}

export function detectRisk(text) {
  if (selfHarmIndicators.some((re) => re.test(text))) return { level: 'high', reasons: ['self-harm'] };
  if (blacklist.some((re) => re.test(text))) return { level: 'medium', reasons: ['language'] };
  return { level: 'none', reasons: [] };
}
