// Word-level diff that highlights changed words in the rewritten text.
export function htmlWordDiff(original, rewritten) {
  try {
    const o = (original || '').split(/\s+/);
    const r = (rewritten || '').split(/\s+/);
    const max = Math.max(o.length, r.length);
    const out = [];
    for (let i = 0; i < max; i++) {
      const ow = o[i] || '';
      const rw = r[i] || '';
      if (!ow || !rw) {
        out.push(`<span class="bg-yellow-200 px-1 rounded">${escapeHtml(rw)}</span>`);
      } else if (normalize(ow) !== normalize(rw)) {
        out.push(`<span class="bg-yellow-200 px-1 rounded">${escapeHtml(rw)}</span>`);
      } else {
        out.push(escapeHtml(rw));
      }
    }
    return out.join(' ');
  } catch {
    return rewritten || '';
  }
}

function normalize(s) { return String(s).toLowerCase().replace(/[^a-z0-9]/g, ''); }
function escapeHtml(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
