// @ts-nocheck
/* Religious days (Kandil, Ramadan, Eid ...): shown on the countdown slide and in the announcement ticker. */
(function () {
  if (typeof window === 'undefined' || window.__wsbSpecialCard) return;
  var EV = [{"id": "three-months-start", "type": "three-months", "m": 7, "d": 1, "short": {"tr": "Üç Ayların Başlangıcı", "ar": "بداية الأشهر الحرم", "de": "Beginn 3 Monate", "en": "Three Holy Months"}, "g": {"heading": {"tr": "Mübarek Üç Aylarınız Kutlu Olsun", "ar": "مبارك عليكم حلول الأشهر الحرم المباركة", "de": "Gesegnete Drei Heilige Monate", "en": "Blessed Three Sacred Months"}, "message": {"tr": "Recep, Şaban ve Ramazan-ı Şerif’in manevi iklimine adım attığımız bu kutlu gün tüm İslam alemine ve hanelerimize bereket getirsin.", "ar": "«اللَّهُمَّ بَارِكْ لَنَا فِي رَجَبٍ وَشَعْبَانَ وَبَلِّغْنَا رَمَضَانَ» - تقبل الله طاعاتكم وصالح أعمالكم.", "de": "Willkommen in der gesegneten Zeit der geistigen Erneuerung und Vorbereitung auf den Ramadan.", "en": "May the season of mercy, forgiveness, and spiritual elevation bring peace to our hearts."}, "badge": {"tr": "✦ ÜÇ AYLAR BAŞLANGICI ✦", "ar": "✦ الأشهر الحرم المباركة ✦", "de": "✦ DREI HEILIGE MONATE ✦", "en": "✦ THREE HOLY MONTHS ✦"}}}, {"id": "miraj", "type": "kandil", "m": 7, "d": 27, "short": {"tr": "Mîrâc Kandili", "ar": "الإسراء والمعراج", "de": "Miradsch-Nacht", "en": "Laylat al-Miraj"}, "g": {"heading": {"tr": "Mîrâc Kandiliniz Mübarek Olsun", "ar": "مبارك عليكم ليلة الإسراء والمعراج", "de": "Gesegnete Miradsch-Nacht", "en": "Blessed Laylat al-Miraj"}, "message": {"tr": "Müminin miracı olan namazın ve ilahi lütufların feyziyle dolu mübarek Mîrâc Kandilinizi tebrik ederiz.", "ar": "ليلة معجزة الإسراء والمعراج المباركة وهدية الصلوات الخمس؛ نسأل الله القبول والعفو والعافية.", "de": "Die heilige Nacht der Himmelfahrt und des Geschenks des Gebets; möge Allah unsere Bitten erhören.", "en": "Commemorating the miraculous journey and the gift of Salah; may Allah illuminate our hearts."}, "badge": {"tr": "✦ MÎRÂC KANDİLİ ✦", "ar": "✦ ليلة الإسراء والمعراج ✦", "de": "✦ MIRADSCH-NACHT ✦", "en": "✦ NIGHT OF ASCENSION ✦"}}}, {"id": "barat", "type": "kandil", "m": 8, "d": 15, "short": {"tr": "Berâat Kandili", "ar": "ليلة البراءة", "de": "Bara’a-Nacht", "en": "Laylat al-Bara’at"}, "g": {"heading": {"tr": "Berâat Kandiliniz Mübarek Olsun", "ar": "مبارك عليكم ليلة النصف من شعبان المباركة", "de": "Gesegnete Nacht der Vergebung", "en": "Blessed Laylat al-Bara’at"}, "message": {"tr": "Ramazan-ı Şerif’in müjdecisi Berâat gecesinde affa, mağfirete ve ilahi rahmete nail olmanızı dileriz.", "ar": "ليلة تنزل الرحمات ومغفرة الذنوب واستجابة الدعوات؛ تقبل الله منا ومنكم صالح الأعمال.", "de": "Eine Nacht des Verzeihens, der Erlösung von Sünden und der Vorbereitung auf den heiligen Ramadan.", "en": "A night of divine pardon, emancipation, and spiritual purification before Ramadan."}, "badge": {"tr": "✦ BERÂAT KANDİLİ ✦", "ar": "✦ ليلة البراءة ✦", "de": "✦ LAILAT AL-BARA’A ✦", "en": "✦ NIGHT OF FORGIVENESS ✦"}}}, {"id": "ramadan-start", "type": "ramadan", "m": 9, "d": 1, "short": {"tr": "Ramazan Başlangıcı", "ar": "بداية شهر رمضان", "de": "Beginn Ramadan", "en": "Start of Ramadan"}, "g": {"heading": {"tr": "Hoş Geldin Ya Şehr-i Ramazan", "ar": "أهلاً بشهر القرآن والرحمة والمغفرة", "de": "Willkommen gesegneter Ramadan", "en": "Welcome Holy Month of Ramadan"}, "message": {"tr": "On bir ayın sultanı mübarek Ramazan-ı Şerif hanelerimize bereket, kalplerimize huzur ve arınma getirsin.", "ar": "مبارك عليكم شهر رمضان المبارك، نسأل الله أن يتقبل صيامكم وقيامكم وصالح دعواتكم.", "de": "Möge dieser heilige Monat des Fastens und des Friedens Segen und Eintracht für alle Familien bringen.", "en": "May the blessed month of fasting, reflection, and charity bring light, peace, and acceptance."}, "badge": {"tr": "✦ RAMAZAN-I ŞERİF ✦", "ar": "✦ رمضان كريم ✦", "de": "✦ RAMADAN MUBARAK ✦", "en": "✦ RAMADAN MUBARAK ✦"}}}, {"id": "laylat-al-qadr", "type": "kandil", "m": 9, "d": 27, "short": {"tr": "Kadir Gecesi", "ar": "ليلة القدر", "de": "Lailat al-Qadr", "en": "Laylat al-Qadr"}, "g": {"heading": {"tr": "Kadir Geceniz Mübarek Olsun", "ar": "مبارك عليكم ليلة القدر المباركة", "de": "Gesegnete Nacht der Bestimmung", "en": "Blessed Laylat al-Qadr"}, "message": {"tr": "«Kadir Gecesi bin aydan hayırlıdır.» Bu mübarek gecede günahlarımızın affını ve dualarımızın kabulünü dileriz.", "ar": "«لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ» - نسأل الله العفو والعافية والعتق من النار.", "de": "Eine Nacht von unermesslichem Wert, besser als tausend Monate; möge Allah unsere Bitten erhören.", "en": "Better than a thousand months; may Allah forgive our sins and envelop us in His boundless mercy."}, "badge": {"tr": "✦ KADİR GECESİ ✦", "ar": "✦ ليلة القدر خير من ألف شهر ✦", "de": "✦ LAILAT AL-QADR ✦", "en": "✦ NIGHT OF DECREE ✦"}}}, {"id": "ramadan-eid", "type": "eid", "m": 10, "d": 1, "short": {"tr": "Ramazan Bayramı", "ar": "عيد الفطر", "de": "Eid al-Fitr", "en": "Eid al-Fitr"}, "g": {"heading": {"tr": "Ramazan Bayramınız Mübarek Olsun", "ar": "عيد فطر مبارك وتقبل الله طاعاتكم", "de": "Gesegnetes Eid al-Fitr", "en": "Eid al-Fitr Mubarak"}, "message": {"tr": "Oruçlarımızın ve dualarımızın mükâfatı olan mübarek Ramazan Bayramınızı tebrik eder, sevdiklerinizle huzur dolu günler dileriz.", "ar": "«تقبل الله منا ومنكم الصيام وصالح الأعمال» - أعاده الله علينا وعليكم باليمن والبركات.", "de": "Gesegnetes Fest des Fastenbrechens; Freude, Friede und Eintracht für alle Familien.", "en": "May Allah accept our fasting, charity, and worship; wishing you a joyful and peaceful Eid."}, "badge": {"tr": "✦ RAMAZAN BAYRAMI ✦", "ar": "✦ عيد الفطر المبارك ✦", "de": "✦ EID MUBARAK ✦", "en": "✦ EID AL-FITR ✦"}}}, {"id": "arafah", "type": "general", "m": 12, "d": 9, "short": {"tr": "Arefe Günü", "ar": "يوم عرفة", "de": "Tag von Arafah", "en": "Day of Arafah"}, "g": {"heading": {"tr": "Mübarek Arefe Gününüz Kutlu Olsun", "ar": "يوم عرفة المبارك، خير يوم طلعت عليه الشمس", "de": "Gesegneter Tag von Arafah", "en": "Blessed Day of Arafah"}, "message": {"tr": "Duaların geri çevrilmediği Arefe gününde oruçlarımızın, tövbelerimizin ve yakarışlarımızın kabulünü dileriz.", "ar": "خير الدعاء دعاء يوم عرفة، أكثروا من التهليل والتكبير والدعاء لأنفسكم ولأمة الإسلام.", "de": "Der segensreichste Tag des Jahres für Fürbitte, Vergebung und Aufrichtigkeit vor Allah.", "en": "The most virtuous day for supplication and repentance; may our prayers be answered."}, "badge": {"tr": "✦ AREFE GÜNÜ ✦", "ar": "✦ يوم عرفة المبارك ✦", "de": "✦ TAG VON ARAFAH ✦", "en": "✦ DAY OF ARAFAH ✦"}}}, {"id": "eid-al-adha", "type": "eid", "m": 12, "d": 10, "short": {"tr": "Kurban Bayramı", "ar": "عيد الأضحى", "de": "Eid al-Adha", "en": "Eid al-Adha"}, "g": {"heading": {"tr": "Kurban Bayramınız Mübarek Olsun", "ar": "عيد أضحى مبارك وكل عام وأنتم بخير", "de": "Gesegnetes Opferfest", "en": "Eid al-Adha Mubarak"}, "message": {"tr": "Kurban ibadetimizin takva ve kardeşliğe vesile olmasını diler, bayramınızı en kalbi duygularla kutlarız.", "ar": "«لَنْ يَنَالَ اللَّهَ لُحُومُهَا وَلَا دِمَاؤُهَا وَلَٰكِنْ يَنَالُهُ التَّقْوَىٰ مِنْكُمْ» - تقبل الله أضاحيكم.", "de": "Möge Allah unsere Opfer, Gebete und Wohltaten in Gnade annehmen.", "en": "May our sacrifices and devotions be accepted; wishing peace and abundance to all."}, "badge": {"tr": "✦ KURBAN BAYRAMI ✦", "ar": "✦ عيد الأضحى المبارك ✦", "de": "✦ EID AL-ADHA ✦", "en": "✦ EID AL-ADHA ✦"}}}, {"id": "hijri-new-year", "type": "general", "m": 1, "d": 1, "short": {"tr": "Hicrî Yılbaşı", "ar": "رأس السنة الهجرية", "de": "Hicri Neujahr", "en": "Hijri New Year"}, "g": {"heading": {"tr": "Hicrî Yeni Yılınız Mübarek Olsun", "ar": "كل عام وأنتم بخير بمناسبة العام الهجري الجديد", "de": "Gesegnetes neues Hijri-Jahr", "en": "Blessed New Hijri Year"}, "message": {"tr": "Yeni Hicrî senenin tüm İslam alemine ve insanlığa barış, huzur ve selamet getirmesini niyaz ederiz.", "ar": "نسأل الله تعالى أن يجعله عام خير ويُمن وسلام وأمان على سائر بلاد المسلمين.", "de": "Möge dieses neue islamische Jahr Frieden, Eintracht und Wohlstand für die gesamte Menschheit bringen.", "en": "May this new Hijri year bring peace, security, and tranquility to all humanity."}, "badge": {"tr": "✦ HİCRÎ YILBAŞI ✦", "ar": "✦ رأس السنة الهجرية ✦", "de": "✦ HIJRI NEUJAHR ✦", "en": "✦ HIJRI NEW YEAR ✦"}}}, {"id": "ashura", "type": "general", "m": 1, "d": 10, "short": {"tr": "Aşûre Günü", "ar": "يوم عاشوراء", "de": "Aschura-Tag", "en": "Day of Ashura"}, "g": {"heading": {"tr": "Mübarek Aşûre Gününüz Kutlu Olsun", "ar": "يوم عاشوراء مبارك ومتقبل", "de": "Gesegneter Aschura-Tag", "en": "Blessed Day of Ashura"}, "message": {"tr": "Peygamberlerimizin kurtuluş ve şükür günü olan Aşûre’nin birlik, kardeşlik ve bereket vesilesi olmasını dileriz.", "ar": "يوم نصر الله فيه نبيه موسى عليه السلام، ويستحب صيامه وشكر الله تعالى على نعمه العظيمة.", "de": "Ein Tag der Dankbarkeit, des Fastens und der geschwisterlichen Eintracht.", "en": "A day of fasting, thanksgiving, and unity in commemoration of divine deliverance."}, "badge": {"tr": "✦ AŞÛRE GÜNÜ ✦", "ar": "✦ يوم عاشوراء ✦", "de": "✦ ASCHURA-TAG ✦", "en": "✦ DAY OF ASHURA ✦"}}}, {"id": "mawlid", "type": "kandil", "m": 3, "d": 12, "short": {"tr": "Mevlid Kandili", "ar": "المولد النبوي", "de": "Mawlid an-Nabi", "en": "Mawlid Kandili"}, "g": {"heading": {"tr": "Mevlid Kandiliniz Mübarek Olsun", "ar": "مبارك عليكم ذكرى المولد النبوي الشريف", "de": "Gesegnetes Mawlid-Fest", "en": "Blessed Mawlid an-Nabi"}, "message": {"tr": "Âlemlere rahmet olarak gönderilen Peygamber Efendimiz Hz. Muhammed’in (s.a.v.) teşrifi hanelerimize nur ve huzur getirsin.", "ar": "«وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ» - الصلاة والسلام على الهادي البشير والسراج المنير سيدنا محمد ﷺ.", "de": "Möge das Licht und die Barmherzigkeit des Propheten Muhammad ﷺ unsere Herzen und Häuser erleuchten.", "en": "May peace and blessings be upon the Mercy to the Worlds, our Prophet Muhammad ﷺ."}, "badge": {"tr": "✦ MEVLİD KANDİLİ ✦", "ar": "✦ المولد النبوي الشريف ✦", "de": "✦ MAWLID AN-NABI ✦", "en": "✦ PROPHET’S BIRTHDAY ✦"}}}, {"id": "regaib", "type": "kandil", "m": 0, "d": 0, "short": {"tr": "Regaib Kandili", "ar": "ليلة الرغائب", "de": "Ragaib-Nacht", "en": "Laylat al-Raghaib"}, "g": {"heading": {"tr": "Regaib Kandiliniz Mübarek Olsun", "ar": "مبارك عليكم ليلة الرغائب الشريفة", "de": "Gesegnete Ragaib-Nacht", "en": "Blessed Laylat al-Raghaib"}, "message": {"tr": "Üç ayların ilk müjdecisi olan Regaib gecesinde açılan ellerin, edilen duaların ve kılınan namazların kabulünü niyaz ederiz.", "ar": "ليلة الرغائب والرجاء بمغفرة الرحمن في مستهل رجب؛ تقبل الله منا ومنكم صالح الطاعات.", "de": "Die erste heilige Nacht der Drei Monate; möge Allah unsere Sünden vergeben und Gebete annehmen.", "en": "The first blessed beacon of the Three Sacred Months; may our supplications and fasts be accepted."}, "badge": {"tr": "✦ KANDİLİNİZ MÜBAREK OLSUN ✦", "ar": "✦ ليلة مباركة كريمة ✦", "de": "✦ HEILIGE KANDIL-NACHT ✦", "en": "✦ BLESSED KANDIL NIGHT ✦"}}}];
  var LBL = {
    tr: { next: 'SIRADAKİ ÖZEL GÜN', tonight: 'Bu gece', tomorrow: 'Yarın', today: 'Bugün', days: function (n) { return n + ' gün kaldı'; }, title: 'Özel Gün' },
    ar: { next: 'المناسبة القادمة', tonight: 'هذه الليلة', tomorrow: 'غداً', today: 'اليوم', days: function (n) { return 'بقي ' + n + ' يوماً'; }, title: 'مناسبة' },
    de: { next: 'NÄCHSTER BESONDERER TAG', tonight: 'Heute Nacht', tomorrow: 'Morgen', today: 'Heute', days: function (n) { return 'noch ' + n + ' Tage'; }, title: 'Besonderer Tag' },
    en: { next: 'NEXT SPECIAL DAY', tonight: 'Tonight', tomorrow: 'Tomorrow', today: 'Today', days: function (n) { return n + ' days left'; }, title: 'Special Day' }
  };
  var fmt = null;
  try { fmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric' }); } catch (e) { fmt = null; }
  function hijriOf(d0, manual) {
    var a = manual || 0;
    try { if (window.__wsbAdjFor) a = window.__wsbAdjFor(d0, manual || 0); } catch (e) {}
    var c = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + a, 12), r = { d: 0, m: 0 };
    if (!fmt) return r;
    fmt.formatToParts(c).forEach(function (p) { if (p.type === 'day') r.d = parseInt(p.value, 10); if (p.type === 'month') r.m = parseInt(p.value, 10); });
    return r;
  }
  function day(base, add) { return new Date(base.getFullYear(), base.getMonth(), base.getDate() + add, 12); }
  function isRegaibNight(d0, manual) { // Thursday evening before the first Friday of Rajab
    var t = day(d0, 1);
    if (t.getDay() !== 5) return false;
    var h = hijriOf(t, manual);
    return h.m === 7 && h.d <= 7;
  }
  function compute(now, manual) {
    var d0 = day(now, 0), hn = hijriOf(d0, manual), ht = hijriOf(day(d0, 1), manual), out = { active: [], next: null };
    EV.forEach(function (e) {
      if (e.id === 'regaib') {
        if (isRegaibNight(d0, manual)) out.active.push({ e: e, mode: 'tonight' });
        else if (d0.getDay() === 5) { var h5 = hijriOf(d0, manual); if (h5.m === 7 && h5.d <= 7) out.active.push({ e: e, mode: 'today' }); }
        return;
      }
      if (e.m === hn.m && e.d === hn.d) out.active.push({ e: e, mode: 'today' });
      else if (e.m === ht.m && e.d === ht.d) out.active.push({ e: e, mode: e.type === 'kandil' ? 'tonight' : 'tomorrow' });
    });
    var PR = { kandil: 0, eid: 1, ramadan: 2, 'three-months': 3, general: 4 };
    out.active.sort(function (a, b) { var d = (PR[a.e.type] || 0) - (PR[b.e.type] || 0); return d !== 0 ? d : (a.mode === 'today' ? 0 : 1) - (b.mode === 'today' ? 0 : 1); });
    var best = null;
    for (var i = 1; i <= 420 && !best; i++) {
      var dd = day(d0, i), hh = hijriOf(dd, manual);
      for (var k = 0; k < EV.length; k++) {
        var e = EV[k], days = null;
        if (e.id === 'regaib') { if (isRegaibNight(day(d0, i), manual)) days = i; }
        else if (e.m === hh.m && e.d === hh.d) days = e.type === 'kandil' ? i - 1 : i; // kandil: the night before
        if (days !== null && days >= 1) { best = { e: e, days: days }; break; }
      }
    }
    out.next = best;
    return out;
  }
  var cache = null;
  function info(manual) {
    var n = new Date(), key = n.getFullYear() + '-' + n.getMonth() + '-' + n.getDate() + '-' + n.getHours() + '-' + manual;
    if (!cache || cache.key !== key) { var v = null; try { v = compute(n, manual); } catch (e) { v = null; } cache = { key: key, v: v }; }
    return cache.v;
  }
  function L(lang) { return LBL[lang] || LBL.tr; }
  function activeText(a, lang) {
    var l = L(lang), g = a.e.g, short = a.e.short[lang] || a.e.short.tr;
    if (a.mode === 'today') return { badge: g.badge[lang] || g.badge.tr, heading: g.heading[lang] || g.heading.tr, message: g.message[lang] || g.message.tr };
    var when = a.mode === 'tonight' ? l.tonight : l.tomorrow;
    return { badge: g.badge[lang] || g.badge.tr, heading: when + ': ' + short, message: g.message[lang] || g.message.tr };
  }
  function manualAdj() {
    try { var s = JSON.parse(localStorage.getItem('wsb_mosque_settings_v2') || 'null'); return (s && s.hijriDateAdjustment) || 0; } catch (e) { return 0; }
  }
  // ---- ticker: dynamic announcements (never saved: ids start with wsb-special-)
  window.__wsbSpecialAnn = function (list) {
    try {
      var base = (list || []).filter(function (a) { return !(a && typeof a.id === 'string' && a.id.indexOf('wsb-special-') === 0); });
      var inf = info(manualAdj()); if (!inf) return base;
      var add = [], langs = ['tr', 'ar', 'de', 'en'];
      inf.active.slice(0, 2).forEach(function (a, idx) {
        var title = {}, content = {};
        langs.forEach(function (lg) { var t = activeText(a, lg); title[lg] = t.badge.replace(/✦/g, '').trim(); content[lg] = t.heading + ' · ' + t.message; });
        add.push({ id: 'wsb-special-active-' + idx, title: title, content: content, startDate: '2000-01-01', endDate: '2999-12-31', priority: 'urgent', displayType: 'ticker', active: true, durationSeconds: 10 });
      });
      if (inf.next && inf.next.days <= 60) {
        var t2 = {}, c2 = {};
        langs.forEach(function (lg) { t2[lg] = L(lg).title; c2[lg] = (inf.next.e.short[lg] || inf.next.e.short.tr) + ' · ' + L(lg).days(inf.next.days); });
        add.push({ id: 'wsb-special-next', title: t2, content: c2, startDate: '2000-01-01', endDate: '2999-12-31', priority: 'normal', displayType: 'ticker', active: true, durationSeconds: 10 });
      }
      return add.concat(base);
    } catch (e) { return list; }
  };
  // ---- countdown slide card (h = element factory from the app)
  window.__wsbSpecialCard = function (h, lang, adj) {
    try {
      var inf = info(adj || 0); if (!inf) return null;
      var l = L(lang), rtl = lang === 'ar' ? 'rtl' : 'ltr';
      if (inf.active.length) {
        var t = activeText(inf.active[0], lang);
        return h('div', { dir: rtl, style: { position: 'relative', zIndex: 10, width: '88%', maxWidth: 1400, boxSizing: 'border-box', marginBottom: 26, padding: '22px 40px', borderRadius: 26, textAlign: 'center', background: 'rgba(229,169,60,0.14)', border: '2px solid rgba(229,169,60,0.75)', boxShadow: '0 0 44px rgba(229,169,60,0.28)' }, children: [
          h('div', { style: { fontSize: 22, fontWeight: 800, letterSpacing: '0.22em', color: '#FFDF78' }, children: t.badge }, 'b'),
          h('div', { style: { fontSize: 46, fontWeight: 800, color: '#FFFFFF', marginTop: 8, lineHeight: 1.15 }, children: t.heading }, 'h'),
          h('div', { style: { fontSize: 24, color: 'rgba(204,251,241,0.92)', marginTop: 10, lineHeight: 1.4 }, children: t.message }, 'm')
        ] });
      }
      if (inf.next) {
        // upcoming special day: just the name and the days left (no label)
        var name = inf.next.e.short[lang] || inf.next.e.short.tr;
        return h('div', { dir: rtl, style: { position: 'relative', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, boxSizing: 'border-box', marginBottom: 26, padding: '14px 40px', borderRadius: 18, background: 'rgba(4,26,30,0.85)', border: '1px solid rgba(229,169,60,0.45)', fontSize: 28 }, children: [
          h('span', { style: { fontWeight: 700, color: '#FFFFFF' }, children: name }, 'n'),
          h('span', { style: { fontWeight: 800, color: '#FFDF78' }, children: l.days(inf.next.days) }, 'd')
        ] });
      }
    } catch (e) {}
    return null;
  };
  window.__wsbSpecialDebug = function (adj, now) { return compute(now || new Date(), adj || 0); };
})();

export {};
