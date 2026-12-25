// @ts-nocheck
import './localPrayerCalc';
/* Keeps the official Diyanet list on the device: works offline for ~a month and never shows a wrong day. */
(function () {
  if (typeof window === 'undefined' || !window.fetch || window.__wsbFetchShim) return;
  window.__wsbFetchShim = true;
  var orig = window.fetch.bind(window);
  var KEY = 'wsb_diyanet_list_v1', CAL = 'wsb_calc_cal_v1';
  var MAP = { Imsak: 'Fajr', Gunes: 'Sunrise', Ogle: 'Dhuhr', Ikindi: 'Asr', Aksam: 'Maghrib', Yatsi: 'Isha' };
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function isDiyanet(u) { return typeof u === 'string' && u.indexOf('namazvakti.mtopal.dev/vakitler') >= 0; }
  function hasDay(list, d) {
    var dot = pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear();
    var iso = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      if (it && (it.MiladiTarihKisa === dot || it.MiladiTarihKisaIso8601 === dot || (it.MiladiTarihUzunIso8601 && String(it.MiladiTarihUzunIso8601).indexOf(iso) === 0))) return true;
    }
    return false;
  }
  function mins(t) { var m = /^(\d{1,2}):(\d{2})/.exec(t || ''); return m ? parseInt(m[1], 10) * 60 + parseInt(m[2], 10) : null; }
  function median(a) { a = a.slice().sort(function (x, y) { return x - y; }); return a.length ? a[Math.floor(a.length / 2)] : 0; }
  function calibrate(list) {
    try {
      var calc = window.__wsbCalcFn; if (!calc) return;
      var diffs = { Fajr: [], Sunrise: [], Dhuhr: [], Asr: [], Maghrib: [], Isha: [] };
      list.forEach(function (it) {
        var m = /^(\d{2})\.(\d{2})\.(\d{4})/.exec((it && it.MiladiTarihKisa) || ''); if (!m) return;
        var d = new Date(parseInt(m[3], 10), parseInt(m[2], 10) - 1, parseInt(m[1], 10), 12);
        var raw = calc(d, { noCal: true });
        Object.keys(MAP).forEach(function (k) {
          var a = mins(it[k]), b = mins(raw[MAP[k]]);
          if (a !== null && b !== null) { var df = a - b; if (df > 720) df -= 1440; if (df < -720) df += 1440; diffs[MAP[k]].push(df); }
        });
      });
      var v = {}, ok = true;
      Object.keys(diffs).forEach(function (n) {
        if (diffs[n].length < 5) { ok = false; return; }
        var md = median(diffs[n]);
        if (Math.abs(md) > 20) { ok = false; return; } // looks wrong, do not learn it
        v[n] = md;
      });
      if (ok) localStorage.setItem(CAL, JSON.stringify({ ts: Date.now(), v: v }));
    } catch (e) {}
  }
  var HM = { muharrem: 1, safer: 2, rebiulevvel: 3, rebiulahir: 4, cemaziyelevvel: 5, cemaziyelahir: 6, recep: 7, saban: 8, ramazan: 9, sevval: 10, zilkade: 11, zilhicce: 12 };
  function norm(x) { return String(x || '').toLowerCase().replace(/ü/g, 'u').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ö/g, 'o').replace(/â/g, 'a').replace(/î/g, 'i').replace(/û/g, 'u').replace(/i̇/g, 'i'); }
  function parseHijri(it) {
    var srcs = [it && it.HicriTarihUzun, it && it.HicriTarihKisa];
    for (var i = 0; i < srcs.length; i++) {
      var s = String(srcs[i] || '');
      var m = /^\s*(\d{1,2})\s+(\S+)\s+(\d{4})/.exec(s);
      if (m && HM[norm(m[2])]) return [parseInt(m[1], 10), HM[norm(m[2])], parseInt(m[3], 10)];
      var n = /(\d{1,2})\.(\d{1,2})\.(\d{4})/.exec(s);
      if (n && parseInt(n[3], 10) > 1300 && parseInt(n[3], 10) < 1700) return [parseInt(n[1], 10), parseInt(n[2], 10), parseInt(n[3], 10)];
    }
    return null;
  }
  function ingestHijri(list) {
    try {
      if (!window.__wsbHijriIngest) return;
      var rows = [];
      list.forEach(function (it) {
        var m = /^(\d{2})\.(\d{2})\.(\d{4})/.exec((it && it.MiladiTarihKisa) || ''); if (!m) return;
        var h = parseHijri(it); if (!h) return;
        rows.push([parseInt(m[3], 10), parseInt(m[2], 10), parseInt(m[1], 10), h[0], h[1], h[2]]);
      });
      if (rows.length) window.__wsbHijriIngest(rows);
    } catch (e) {}
  }
  function load() { try { var c = JSON.parse(localStorage.getItem(KEY) || 'null'); return c && Array.isArray(c.list) ? c : null; } catch (e) { return null; } }
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    if (!isDiyanet(url)) return orig(input, init);
    return orig(input, init).then(function (res) {
      if (!res.ok) throw new Error('diyanet http ' + res.status);
      return res.clone().json().then(function (list) {
        // online: pass the answer through untouched (exactly as the app handled it before); only keep a copy
        if (Array.isArray(list) && list.length > 0) {
          try { localStorage.setItem(KEY, JSON.stringify({ ts: Date.now(), list: list })); } catch (e) {}
          calibrate(list);
          ingestHijri(list);
        }
        return res;
      });
    }).catch(function (err) {
      var c = load();
      if (c && hasDay(c.list, new Date())) {
        return new Response(JSON.stringify(c.list), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      throw err;
    });
  };
})();

export {};
