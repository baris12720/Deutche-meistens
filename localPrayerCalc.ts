// @ts-nocheck
import { PrayerTimes } from '../types';
// Offline prayer-time calculator for Hamburg (no internet needed).
// Standard astronomical algorithm (PrayTimes style). Diyanet angles: Fajr 18, Isha 17, Asr standard.
function wsbLocalPrayerTimes(date, opts) {
  var o = opts || {};
  var lat = o.lat != null ? o.lat : 53.5511, lon = o.lon != null ? o.lon : 9.9937;
  var fajrA = o.fajrAngle != null ? o.fajrAngle : 18, ishaA = o.ishaAngle != null ? o.ishaAngle : 16.1;
  var asrF = o.asrFactor || 1, tz = o.timeZone || 'Europe/Berlin';
  var tune = o.tune || { Fajr: -1, Sunrise: -7, Dhuhr: 5, Asr: 5, Maghrib: 9, Isha: 0 };
  // Offsets learned from the official Diyanet list while online (see diyanetShim); keeps the offline result close to the official table
  var cal = {};
  try { if (!o.noCal) { var cc = JSON.parse(localStorage.getItem('wsb_calc_cal_v1') || 'null'); if (cc && cc.v) cal = cc.v; } } catch (e) { cal = {}; }
  var Y = date.getFullYear(), M = date.getMonth() + 1, D = date.getDate();
  var R = Math.PI / 180;
  var sin = function (d) { return Math.sin(d * R); }, cos = function (d) { return Math.cos(d * R); };
  var tan = function (d) { return Math.tan(d * R); };
  var asin = function (x) { return Math.asin(x) / R; }, acos = function (x) { return Math.acos(x) / R; };
  var atan2 = function (y, x) { return Math.atan2(y, x) / R; }, acot = function (x) { return Math.atan(1 / x) / R; };
  var fix = function (a, b) { a = a - b * Math.floor(a / b); return a < 0 ? a + b : a; };
  // Berlin UTC offset (with DST) for this calendar date
  var h = parseInt(new Intl.DateTimeFormat('en-US', { timeZone: tz, hour12: false, hour: 'numeric' }).format(new Date(Date.UTC(Y, M - 1, D, 12))), 10) % 24;
  var off = h - 12;
  // Julian date
  var yy = M <= 2 ? Y - 1 : Y, mm = M <= 2 ? M + 12 : M;
  var A = Math.floor(yy / 100), B = 2 - A + Math.floor(A / 4);
  var jd = Math.floor(365.25 * (yy + 4716)) + Math.floor(30.6001 * (mm + 1)) + D + B - 1524.5;
  jd = jd - lon / (15 * 24);
  function sunPos(j) {
    var d = j - 2451545.0, g = fix(357.529 + 0.98560028 * d, 360), q = fix(280.459 + 0.98564736 * d, 360);
    var L = fix(q + 1.915 * sin(g) + 0.020 * sin(2 * g), 360), e = 23.439 - 0.00000036 * d;
    var ra = fix(atan2(cos(e) * sin(L), cos(L)) / 15, 24);
    return { decl: asin(sin(e) * sin(L)), eqt: q / 15 - ra };
  }
  function mid(t) { return fix(12 - sunPos(jd + t).eqt, 24); }
  function ang(a, t, ccw) {
    var d = sunPos(jd + t).decl;
    var v = (-sin(a) - sin(d) * sin(lat)) / (cos(d) * cos(lat));
    if (v > 1 || v < -1) return NaN;
    return (1 / 15) * acos(v) * (ccw ? -1 : 1);
  }
  function asr(f, t) { var d = sunPos(jd + t).decl; return (1 / 15) * acos((sin(acot(f + tan(Math.abs(lat - d)))) - sin(d) * sin(lat)) / (cos(d) * cos(lat))); }
  var t = { f: 5, s: 6, d: 12, a: 13, m: 18, i: 18 };
  for (var k = 0; k < 2; k++) {
    var dh = mid(t.d / 24);
    t = { f: dh + ang(fajrA, t.f / 24, true), s: dh + ang(0.833, t.s / 24, true), d: dh, a: dh + asr(asrF, t.a / 24), m: dh + ang(0.833, t.m / 24, false), i: dh + ang(ishaA, t.i / 24, false) };
  }
  var res = { Fajr: t.f, Sunrise: t.s, Dhuhr: t.d, Asr: t.a, Maghrib: t.m, Isha: t.i };
  // High-latitude fallback (angle based): when twilight never reaches the angle
  var night = fix(res.Sunrise - res.Maghrib, 24);
  if (isNaN(res.Fajr)) res.Fajr = res.Sunrise - (fajrA / 60) * night;
  if (isNaN(res.Isha)) res.Isha = res.Maghrib + (ishaA / 60) * night;
  var fp = res.Sunrise - (fajrA / 60) * night, ip = res.Maghrib + (ishaA / 60) * night;
  if (fix(res.Sunrise - res.Fajr, 24) > (fajrA / 60) * night) res.Fajr = fp;
  if (fix(res.Isha - res.Maghrib, 24) > (ishaA / 60) * night) res.Isha = ip;
  var out = {};
  Object.keys(res).forEach(function (n) {
    var lt = res[n] + off - lon / 15;
    var mins = Math.round(fix(lt, 24) * 60 + (tune[n] || 0) + (cal[n] || 0));
    mins = ((mins % 1440) + 1440) % 1440;
    out[n] = String(Math.floor(mins / 60)).padStart(2, '0') + ':' + String(mins % 60).padStart(2, '0');
  });
  return out;
}
if (typeof window !== 'undefined') window.__wsbCalcFn = wsbLocalPrayerTimes;

export function calculateLocalPrayerTimes(date: Date, settings?: any): PrayerTimes {
  return wsbLocalPrayerTimes(date, {
    lat: settings?.latitude,
    lon: settings?.longitude,
    timeZone: settings?.timezone,
    asrFactor: settings?.asrMethod === 'Hanafi' ? 2 : 1,
  }) as PrayerTimes;
}
