// Extraction de coordonnées GPS dans un texte libre
function extraireCoordonnees(texte) {
  let t = String(texte).replace(/[\u2032\u2019\u2018\u00B4]/g, "'").replace(/[\u2033\u201D\u201C]/g, '"')
    .replace(/''/g, '"').replace(/""/g, '"').replace(/[\u00BA]/g, '°').replace(/\u2212/g, '-');
  const trouves = [];
  const ajoute = (lat, lon) => {
    if (Math.abs(lat) > 90 || Math.abs(lon) > 180) return;
    if (!trouves.some(p => Math.abs(p.lat - lat) < 0.0003 && Math.abs(p.lon - lon) < 0.0003))
      trouves.push({ lat: +lat.toFixed(6), lon: +lon.toFixed(6) });
  };
  const dms = /(\d{1,3})\s*°\s*(\d{1,2})\s*'\s*(?:(\d{1,2}(?:[.,]\d+)?)\s*"\s*)?([NS])\s*[,;\/]?\s*(\d{1,3})\s*°\s*(\d{1,2})\s*'\s*(?:(\d{1,2}(?:[.,]\d+)?)\s*"\s*)?([EWO])(?![a-zà-ÿ])/gi;
  const val = (d, m, s, h) => {
    const v = +d + m / 60 + parseFloat((s || '0').replace(',', '.')) / 3600;
    return /[SWO]/i.test(h) ? -v : v;
  };
  t = t.replace(dms, (x, a, b, c, d, e, f, g, h) => {
    if (b < 60 && f < 60) ajoute(val(a, b, c, d), val(e, f, g, h));
    return ' ';
  });
  // Point décimal, puis virgule décimale à la française
  for (const m of t.matchAll(/(?<![\d.])(-?\d{1,2}\.\d{3,})\s*(?:[,;\/]|\s)\s*(-?\d{1,3}\.\d{3,})(?!\.?\d)/g))
    ajoute(+m[1], +m[2]);
  for (const m of t.matchAll(/(?<![\d.,])(-?\d{1,2},\d{3,})(?:\s*[;\/]\s*|,?\s+)(-?\d{1,3},\d{3,})(?!\d)/g))
    ajoute(+m[1].replace(',', '.'), +m[2].replace(',', '.'));
  return trouves;
}
if (typeof module !== 'undefined') module.exports = extraireCoordonnees;
