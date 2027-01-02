/* A list written by an AI assistant: | Order | Hours | tables, **bold**, "- " in front of every line. Cleaned in the box itself, so what is read is what you see. Nothing else is touched */
(function (g) {
  g.mdTidy = function (s) {
    var L = String(s).split(/\r\n|\r|\n/), D = L.filter(function (l) { return l.trim(); }), row = /^\s*\|.*\|\s*$/, rule = /^\s*\|?[\s|:\-—]*-{2,}[\s|:\-—]*\|?\s*$/;
    if (D.length < 2) return s;
    var T = D.filter(function (l) { return row.test(l); }).length > 1, B = D.every(function (l) { return /^\s*[-*•]\s+\S/.test(l); }), S = /\*\*[^*\n]+\*\*/.test(s);
    if (!T && !B && !S) return s;
    if (S) L = L.map(function (l) { return l.replace(/\*\*([^*\n]+)\*\*/g, '$1'); });
    if (B) L = L.map(function (l) { return l.replace(/^\s*[-*•]\s+/, '').replace(/^([^：:，,]{1,24}?)\s*[：:]\s*(?=\S)/, '$1, ').replace(/([，,]\s*)(?:交期|due(?: date)?)\s*[:：]?\s*(?=\d)/i, '$1'); });
    if (T) L = L.filter(function (l) { return row.test(l) && !rule.test(l); }).map(function (l) { return l.trim().replace(/^\||\|$/g, '').split('|').map(function (x) { return x.trim(); }).join('\t'); });
    return L.join('\n');
  };
  if (typeof document === 'undefined') return;
  var was = new WeakMap();
  document.addEventListener('input', function (e) {
    var t = e.target; if (!t || t.tagName !== 'TEXTAREA' || t.closest('dialog,#talk')) return;
    var big = !e.inputType || !e.isComposing && e.inputType === 'insertText' && !(e.data && e.data.length < 4) || t.value.length - (was.get(t) || 0) > 8 || e.inputType === 'insertFromPaste'; if (big) { var v = g.mdTidy(t.value); if (v !== t.value) t.value = v; } was.set(t, t.value.length);
  }, true);
})(typeof window === 'undefined' ? globalThis : window);
