// @ts-nocheck
/* Picks the Diyanet entry for TODAY by its real date; never "the first entry of the list". Also tells which source the shown times come from. */
(function () {
  if (typeof window === 'undefined' || window.__wsbPickDiyanet) return;
  var TRM = { ocak: 1, subat: 2, mart: 3, nisan: 4, mayis: 5, haziran: 6, temmuz: 7, agustos: 8, eylul: 9, ekim: 10, kasim: 11, aralik: 12 };
  function norm(x) { return String(x || '').toLowerCase().replace(/\u0307/g, '').replace(/ü/g, 'u').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ö/g, 'o'); }
  function ymd(s) {
    s = String(s || '');
    var m = /(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s);
    if (m) return [+m[1], +m[2], +m[3]];
    m = /(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{4})/.exec(s);
    if (m) return [+m[3], +m[2], +m[1]];
    m = /(\d{1,2})\s+([^\s\d]+)\s+(\d{4})/.exec(s);
    if (m && TRM[norm(m[2])]) return [+m[3], TRM[norm(m[2])], +m[1]];
    return null;
  }
  window.__wsbPickDiyanet = function (list, y, m, d) {
    if (!Array.isArray(list)) return null;
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      if (!it) continue;
      var f = [it.MiladiTarihKisa, it.MiladiTarihKisaIso8601, it.MiladiTarihUzunIso8601, it.MiladiTarihUzun];
      for (var k = 0; k < f.length; k++) {
        var v = ymd(f[k]);
        if (v && v[0] === +y && v[1] === +m && v[2] === +d) return it;
      }
    }
    return null; // today is not in the list: the app must use another source instead of showing a wrong day
  };
  var LB = {
    diyanet: 'DİYANET RESMİ TAKVİMİ',
    aladhan: 'DİYANET YÖNTEMİ · YEDEK KAYNAK',
    cache: 'KAYITLI VAKİTLER (ÇEVRİMDIŞI)',
    calc: 'HESAPLANMIŞ VAKİTLER (ÇEVRİMDIŞI)'
  };
  window.__wsbSrcLabel = function () { return LB[window.__wsbSource] || LB.diyanet; };
})();

export {};
