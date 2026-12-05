// عايز صنايعي — تطبيق ويب static + Firebase (Firestore + Anonymous Auth)
// الصور تُضغط وتُخزَّن base64 داخل مستندات Firestore (بديل مجاني عن Cloud Storage — لا Blaze).
// صورة البطاقة + الإيصالات في مجموعة privateDocs (للإدارة فقط) — لا تظهر أبداً في البحث العام.

var firebaseConfig = {
  apiKey: "AIzaSyB6R8AnesEXPG6xsLT3SPMDa1oBn7A2k4c",
  authDomain: "ayez-sanayiey.firebaseapp.com",
  projectId: "ayez-sanayiey",
  storageBucket: "ayez-sanayiey.firebasestorage.app",
  messagingSenderId: "1098138727446",
  appId: "1:1098138727446:web:0b89df8c50dad487143137"
};
firebase.initializeApp(firebaseConfig);
var db = firebase.firestore();
var auth = firebase.auth();
var currentUser = null;
var LANG = localStorage.getItem('ayez_lang') || 'ar';

var I18N = {
  ar: {
    appName: "عايز صنايعي", tagline: "صنايعي موثوق قريب منك — في كل محافظات مصر",
    navHome: "الرئيسية", navRegCraft: "تسجيل صنايعي", navRegCust: "تسجيل عميل", navAdmin: "الإدارة",
    navFollow: "تابعنا", navWorks: "أعمال أخرى", navAbout: "عن التطبيق",
    loading: "جاري الاتصال بالخدمة…", searchTitle: "ابحث عن صنايعي", gov: "المحافظة", city: "المدينة / المنطقة",
    prof: "الصنعة", searchBtn: "🔍 ابحث", showAllBtn: "عرض الكل", adSlot: "مساحة إعلانية — AdMob (ستُفعَّل قريباً)",
    back: "← رجوع", regCraftTitle: "تسجيل صنايعي جديد", fName: "الاسم بالكامل *", fShop: "اسم المحل / الورشة",
    fProf: "الصنعة *", fWorkAddr: "عنوان الشغل *", fPhone1: "رقم التليفون 1 *", fPhone2: "رقم التليفون 2 (اختياري)",
    fNational: "رقم البطاقة (14 رقماً — للإدارة فقط) *", fLivePhoto: "صورة شخصية لايف (سيلفي) *",
    fIdPhoto: "صورة البطاقة (للإدارة فقط) *", fLoc: "موقع الشغل (اختياري)", gpsBtn: "حدّد موقعي الحالي",
    mapsBtn: "اختر من خرائط جوجل", submitReg: "إرسال التسجيل", regCustTitle: "تسجيل عميل (طالب خدمة)",
    fAddr: "العنوان بالتفصيل *", adminTitle: "لوحة الإدارة — مراجعة الطلبات",
    adminNote: "مراجعة البطاقات والإيصالات وقبول أو رفض الطلبات. هذه الصفحة للإدارة فقط.",
    yourDeviceId: "كود هذا الجهاز (للإدارة):", copy: "نسخ", followTitle: "تابعنا — توني ميديا",
    worksTitle: "أعمال أخرى — توني ميديا", aboutTitle: "عن تطبيق «عايز صنايعي»",
    aboutText: "تطبيق مجاني يجمع الصنايعية وطالبي الخدمة في كل محافظات مصر. الصنايعي يسجّل بياناته وبطاقته وصورته، والإدارة تراجعها قبل ما يظهر في البحث — عشان الأمان والثقة.",
    feeTitle: "رسوم التسجيل — 10 جنيه مرة واحدة", feeNote: "(العشرة جنيه رسوم رمزية عشان نقدر نكمل والخدمة تتقدم بشكل أفضل)",
    version: "الإصدار 1.0 — من توني ميديا (Toni Media)",
    allGov: "كل المحافظات", allCities: "كل المدن", allProf: "كل المهن",
    noResults: "لا يوجد صنايعية مطابقون حالياً — جرّب توسيع البحث.", resultsFound: "صنايعي",
    call: "📞 اتصال", whatsapp: "💬 واتساب", directions: "🗺️ الاتجاهات", rating: "التقييم",
    reviews: "التقييمات", addReview: "أضف تقييمك", yourName: "اسمك", comment: "تعليقك (اختياري)",
    sendReview: "إرسال التقييم", pendingMsg: "طلبك قيد المراجعة — سيظهر في البحث بعد موافقة الإدارة.",
    approvedMsg: "تم قبول طلبك ✅ — حسابك ظاهر الآن في البحث.", rejectedMsg: "تم رفض الطلب — راجع الإدارة.",
    payTitle: "رسوم التسجيل — 10 جنيه مرة واحدة", vodafone: "فودافون كاش", instapay: "انستا باي",
    copyNum: "نسخ الرقم", openInstaPay: "فتح رابط الدفع", receiptPhoto: "صورة التحويل (سكرين شوت) *",
    receiptReq: "رفع صورة التحويل إلزامي لتأكيد الدفع.", submitOk: "تم إرسال طلبك بنجاح ✅ — حالته «قيد المراجعة» لحين تأكيد الدفع ومراجعة الإدارة.",
    errGeneric: "حدث خطأ — حاول مرة أخرى.", photoTooBig: "الصورة كبيرة جداً بعد الضغط — جرّب صورة أصغر.",
    gpsOk: "تم تحديد موقعك ✅", gpsFail: "تعذّر تحديد الموقع — فعّل إذن الموقع أو أدخل الإحداثيات يدوياً.",
    mapsHint: "افتح خرائط جوجل، اضغط مطولاً على مكان الشغل لعرض إحداثياته، ثم انسخها هنا.",
    adminOnly: "هذه الصفحة للإدارة فقط — لو أنت الإدارة، انسخ كود جهازك أعلاه وأضِفه لقائمة المدراء.",
    pendingCraft: "طلبات صنايعية قيد المراجعة", pendingCust: "طلبات عملاء قيد المراجعة", none: "لا يوجد طلبات حالياً.",
    approve: "✅ قبول", reject: "❌ رفض", nationalId: "رقم البطاقة (آخر 4 أرقام):", idPhoto: "صورة البطاقة:",
    receipt: "صورة التحويل:", payMethod: "طريقة الدفع:", done: "تم ✅", copied: "تم النسخ ✅",
    myStatus: "حالة طلبك:", connFail: "تعذّر الاتصال بالخدمة — تأكد من الإنترنت وأعد تحميل الصفحة.",
    shop: "المحل:", address: "العنوان:", demo: "بيانات تجريبية",
    gateTitle: "سجّل الأول عشان تشوف الصنايعية",
    gateText: "بيانات الصنايعية (الأسماء والتليفونات والعناوين والصور) بتظهر بس للي مسجّلين معانا — سجّل كعميل أو كصنايعي وهتشوفهم على طول.",
    gateCust: "تسجيل عميل", gateCraft: "تسجيل صنايعي"
  },
  en: {
    appName: "Ayez Sanayiey", tagline: "A trusted craftsman near you — all over Egypt",
    navHome: "Home", navRegCraft: "Register craftsman", navRegCust: "Register customer", navAdmin: "Admin",
    navFollow: "Follow us", navWorks: "Other works", navAbout: "About",
    loading: "Connecting…", searchTitle: "Find a craftsman", gov: "Governorate", city: "City / Area",
    prof: "Trade", searchBtn: "🔍 Search", showAllBtn: "Show all", adSlot: "Ad space — AdMob (coming soon)",
    back: "← Back", regCraftTitle: "Register a new craftsman", fName: "Full name *", fShop: "Shop / workshop name",
    fProf: "Trade *", fWorkAddr: "Work address *", fPhone1: "Phone number 1 *", fPhone2: "Phone number 2 (optional)",
    fNational: "National ID (14 digits — admin only) *", fLivePhoto: "Live personal photo (selfie) *",
    fIdPhoto: "ID photo (admin only) *", fLoc: "Work location (optional)", gpsBtn: "Use my current location",
    mapsBtn: "Pick from Google Maps", submitReg: "Submit registration", regCustTitle: "Register as a customer",
    fAddr: "Full address *", adminTitle: "Admin panel — review requests",
    adminNote: "Review IDs and receipts, approve or reject requests. Admins only.",
    yourDeviceId: "This device code (for admin):", copy: "Copy", followTitle: "Follow us — Toni Media",
    worksTitle: "Other works — Toni Media", aboutTitle: "About «Ayez Sanayiey»",
    aboutText: "A free app connecting craftsmen and customers across Egypt. A craftsman registers his data, ID and photo, and the admin reviews them before he appears in search — for safety and trust.",
    feeTitle: "Registration fee — 10 EGP once", feeNote: "(The 10 EGP is a symbolic fee so we can keep going and improve the service)",
    version: "Version 1.0 — by Toni Media",
    allGov: "All governorates", allCities: "All cities", allProf: "All trades",
    noResults: "No matching craftsmen right now — try a wider search.", resultsFound: "craftsmen",
    call: "📞 Call", whatsapp: "💬 WhatsApp", directions: "🗺️ Directions", rating: "Rating",
    reviews: "Reviews", addReview: "Add your review", yourName: "Your name", comment: "Comment (optional)",
    sendReview: "Send review", pendingMsg: "Your request is under review — it will appear in search after admin approval.",
    approvedMsg: "Your request was approved ✅ — your account now appears in search.", rejectedMsg: "Request rejected — contact the admin.",
    payTitle: "Registration fee — 10 EGP once", vodafone: "Vodafone Cash", instapay: "InstaPay",
    copyNum: "Copy number", openInstaPay: "Open payment link", receiptPhoto: "Transfer screenshot *",
    receiptReq: "Uploading the transfer screenshot is required to confirm payment.", submitOk: "Your request was sent ✅ — status «under review» until payment is confirmed and the admin reviews it.",
    errGeneric: "Something went wrong — please try again.", photoTooBig: "Photo is too large even after compression — try a smaller photo.",
    gpsOk: "Location captured ✅", gpsFail: "Could not get location — enable location permission or enter coordinates manually.",
    mapsHint: "Open Google Maps, long-press your work location to see its coordinates, then paste them here.",
    adminOnly: "Admins only — if you are the admin, copy your device code above and add it to the admin list.",
    pendingCraft: "Craftsman requests pending review", pendingCust: "Customer requests pending review", none: "No requests right now.",
    approve: "✅ Approve", reject: "❌ Reject", nationalId: "National ID (last 4 digits):", idPhoto: "ID photo:",
    receipt: "Transfer screenshot:", payMethod: "Payment method:", done: "Done ✅", copied: "Copied ✅",
    myStatus: "Your request status:", connFail: "Could not connect — check your internet and reload the page.",
    shop: "Shop:", address: "Address:", demo: "Demo data",
    gateTitle: "Register first to see the craftsmen",
    gateText: "Craftsmen details (names, phones, addresses, photos) are only shown to registered members — register as a customer or a craftsman to see them right away.",
    gateCust: "Register as customer", gateCraft: "Register as craftsman"
  }
};
function t(k) { return (I18N[LANG] && I18N[LANG][k]) || I18N.ar[k] || k; }

function applyI18n() {
  document.documentElement.lang = LANG === 'ar' ? 'ar' : 'en';
  document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var k = el.getAttribute('data-i18n');
    if (I18N[LANG][k]) el.textContent = I18N[LANG][k];
  });
  document.getElementById('langBtn').textContent = LANG === 'ar' ? 'English' : 'العربية';
}
function toggleLang() {
  LANG = LANG === 'ar' ? 'en' : 'ar';
  localStorage.setItem('ayez_lang', LANG);
  applyI18n(); buildDropdowns(); buildFollowLists(); buildPaySections(); renderMyStatus();
}

function showPage(id) {
  document.querySelectorAll('section.page').forEach(function (s) { s.classList.remove('active'); });
  document.getElementById('page-' + id).classList.add('active');
  document.querySelectorAll('#mainNav button').forEach(function (b) {
    b.classList.toggle('active', b.getAttribute('data-page') === id);
  });
  if (id === 'admin') loadAdmin();
  window.scrollTo(0, 0);
}

// ---------- helpers ----------
function el(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function phoneToIntl(p) { p = String(p || '').replace(/[^0-9]/g, ''); if (p.charAt(0) === '0') p = '20' + p.slice(1); if (p.slice(0, 2) !== '20') p = '20' + p; return p; }
function starsHtml(avg) {
  var s = ''; var full = Math.round(avg || 0);
  for (var i = 1; i <= 5; i++) s += (i <= full ? '★' : '☆');
  return '<span class="stars">' + s + '</span> ' + (avg ? Number(avg).toFixed(1) : '—');
}
function copyText(txt, btn) {
  function done() { if (btn) { var o = btn.textContent; btn.textContent = t('copied'); setTimeout(function () { btn.textContent = o; }, 1500); } }
  if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(txt).then(done, function () { fallbackCopy(txt); done(); }); }
  else { fallbackCopy(txt); done(); }
}
function fallbackCopy(txt) {
  var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta);
  ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta);
}

// ---------- بوابة الوصول: بيانات الصنايعية للمسجّلين والأدمن فقط ----------
// قرار إسلام: زائر لم يسجّل لا يرى أي بطاقة صنايعي ولا أسماء ولا تليفونات ولا صور ولا حتى العدد.
// دي واجهة فقط — الفرض الحقيقي في firestore.rules (مجموعة members + دالة isMember).
var accessGranted = false;
function markRegistered() {
  accessGranted = true;
  try { localStorage.setItem('ayez_registered', '1'); } catch (e) {}
  var g = el('gateBox'); if (g) g.classList.add('hidden');
}
function ensureMemberDoc() {
  // مستند members/{uid} — هو اللي قواعد Firestore بتعتمد عليه للقراءة. تجاهل الخطأ لو موجود أصلاً.
  if (!currentUser) return;
  db.collection('members').doc(currentUser.uid).set({ createdAt: firebase.firestore.FieldValue.serverTimestamp() }).catch(function () {});
}
function checkAccess() {
  // أدمن؟ عنده مستند members؟ مالك مستند تسجيل (صنايعي/عميل)؟ — أي واحدة تكفي.
  if (!currentUser) return Promise.resolve(false);
  var uid = currentUser.uid;
  try {
    if (localStorage.getItem('ayez_registered') === '1') {
      accessGranted = true; ensureMemberDoc();
      return Promise.resolve(true);
    }
  } catch (e) {}
  function ownerCheck() {
    return db.collection('craftsmen').where('ownerUid', '==', uid).limit(1).get().then(function (s) {
      if (!s.empty) return true;
      return db.collection('customers').where('ownerUid', '==', uid).limit(1).get().then(function (s2) { return !s2.empty; });
    });
  }
  return db.collection('members').doc(uid).get().then(function (d) {
    if (d.exists) return true;
    return db.collection('config').doc('admins').get().then(function (a) {
      if (a.exists && a.data().uids && a.data().uids.indexOf(uid) !== -1) return true;
      return ownerCheck();
    }).catch(function () { return ownerCheck(); }); // قراءة config/admins مرفوضة لغير المدراء تحت القواعد الجديدة
  }).catch(function () { return false; }).then(function (ok) {
    if (ok) { accessGranted = true; ensureMemberDoc(); }
    return ok;
  });
}
function renderGate() {
  var g = el('gateBox'); if (g) g.classList.remove('hidden');
  el('results').innerHTML = '';
}

// ---------- photo compression (base64 in Firestore — free Storage alternative) ----------
// كل صورة تُضغط لـ JPEG وتُخزَّن base64. حد المستند 1MB — الهدف ≤ 150KB للصورة الشخصية و≤ 250KB للبطاقة/الإيصال.
function fileToDataURL(file, maxDim, quality) {
  return new Promise(function (resolve, reject) {
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        var w = img.width, h = img.height;
        var scale = Math.min(1, maxDim / Math.max(w, h));
        var cv = document.createElement('canvas');
        cv.width = Math.max(1, Math.round(w * scale)); cv.height = Math.max(1, Math.round(h * scale));
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        resolve(cv.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
function compressPhoto(file, maxDim, quality, maxChars) {
  return fileToDataURL(file, maxDim, quality).then(function (url) {
    if (url.length <= maxChars) return url;
    return fileToDataURL(file, Math.round(maxDim * 0.7), Math.max(0.5, quality - 0.15)).then(function (url2) {
      if (url2.length <= maxChars) return url2;
      throw new Error('too-big');
    });
  });
}

// ---------- dropdowns ----------
function fillSelect(sel, items, allLabel) {
  sel.innerHTML = '';
  var o0 = document.createElement('option'); o0.value = ''; o0.textContent = allLabel || '—'; sel.appendChild(o0);
  items.forEach(function (it) { var o = document.createElement('option'); o.value = it; o.textContent = it; sel.appendChild(o); });
}
function govCities(govName) {
  var g = GOVERNORATES.find(function (x) { return x.name === govName; });
  return g ? g.cities : [];
}
function buildDropdowns() {
  var govNames = GOVERNORATES.map(function (g) { return g.name; });
  var profs = PROFESSIONS.slice();
  fillSelect(el('fGov'), govNames, t('allGov'));
  fillSelect(el('fCity'), [], t('allCities'));
  fillSelect(el('fProf'), profs, t('allProf'));
  fillSelect(el('cGov'), govNames); fillSelect(el('cCity'), []);
  fillSelect(el('cProf'), profs);
  fillSelect(el('uGov'), govNames); fillSelect(el('uCity'), []);
}
function onGovChange() { fillSelect(el('fCity'), govCities(el('fGov').value), t('allCities')); }
function onCGovChange() { fillSelect(el('cCity'), govCities(el('cGov').value)); }
function onUGovChange() { fillSelect(el('uCity'), govCities(el('uGov').value)); }

// ---------- follow / other works ----------
var FOLLOW_LINKS = [
  { label: 'YouTube — قصص غامضة', url: 'https://www.youtube.com/@QesasGhamda' },
  { label: 'YouTube — تلاوات مصرية', url: 'https://www.youtube.com/@TilawatMasriya' },
  { label: 'YouTube — زغزغة', url: 'https://www.youtube.com/@Zaghzaga' },
  { label: 'Facebook — قصص غامضة', url: 'https://www.facebook.com/profile.php?id=61597245954898' },
  { label: 'Facebook — زغزغة', url: 'https://www.facebook.com/profile.php?id=61597332022448' },
  { label: 'Facebook — تلاوات مصرية', url: 'https://www.facebook.com/profile.php?id=100063905321872' },
  { label: '🌐 موقع قصص غامضة', url: 'https://esslamtoni1.github.io/Qesas-ghamda/' },
  { label: '🌐 موقع تلاوات مصرية', url: 'https://esslamtoni1.github.io/Tilawat-masriya/' }
];
var WORKS_LINKS = [
  { label: '📖 موسوعة الطبخ', url: 'https://drive.google.com/file/d/1AndX7928UeD10et0gUbk0KonJvOSEzDs/view?usp=drivesdk' },
  { label: '🔧 موسوعة صيانة الهاتف', url: 'https://drive.google.com/file/d/1Ml4TOhD1BJyWRgkHsCj4S1aJ8cTgpbiW/view?usp=drivesdk' },
  { label: '⚖️ الموسوعة القانونية', url: 'https://drive.google.com/file/d/1SgpgM-5fV0XpwuhIoaHq8iKT0_3eAWED/view?usp=drivesdk' }
];
function buildFollowLists() {
  el('followList').innerHTML = FOLLOW_LINKS.map(function (l) {
    return '<a href="' + l.url + '" target="_blank" rel="noopener">' + esc(l.label) + ' ↗</a>';
  }).join('');
  el('worksList').innerHTML = WORKS_LINKS.map(function (l) {
    return '<a href="' + l.url + '" target="_blank" rel="noopener">' + esc(l.label) + ' ↗</a>';
  }).join('');
}

// ---------- payment section (shared by both forms) ----------
function paySectionHTML(prefix) {
  return '<div class="paybox">' +
    '<b>' + esc(t('payTitle')) + '</b><br>' +
    '<span class="muted">' + esc(t('feeNote')) + '</span>' +
    '<div style="margin-top:10px"><label><input type="radio" name="' + prefix + 'PayMethod" value="vodafone" checked> ' + esc(t('vodafone')) + ' — <span class="num">01003959762</span></label> ' +
    '<button type="button" class="btn small secondary" onclick="copyText(\'01003959762\', this)">' + esc(t('copyNum')) + '</button></div>' +
    '<div style="margin-top:6px"><label><input type="radio" name="' + prefix + 'PayMethod" value="instapay"> ' + esc(t('instapay')) + ' — <span class="num">e.toni2@instapay</span></label> ' +
    '<button type="button" class="btn small secondary" onclick="copyText(\'e.toni2@instapay\', this)">' + esc(t('copyNum')) + '</button> ' +
    '<a class="btn small" href="https://ipn.eg/S/e.toni2/instapay/1Sy2B8" target="_blank" rel="noopener">' + esc(t('openInstaPay')) + '</a></div>' +
    '<label>' + esc(t('receiptPhoto')) + '</label>' +
    '<input type="file" id="' + prefix + 'Receipt" accept="image/*" required>' +
    '<img id="' + prefix + 'ReceiptPreview" class="preview hidden">' +
    '<p class="muted">' + esc(t('receiptReq')) + '</p></div>';
}
function buildPaySections() {
  el('payCraft').innerHTML = paySectionHTML('c');
  el('payCust').innerHTML = paySectionHTML('u');
  bindPreview('cReceipt'); bindPreview('uReceipt');
  bindPreview('cLivePhoto'); bindPreview('cIdPhoto');
}
function bindPreview(inputId) {
  var inp = el(inputId); if (!inp) return;
  inp.addEventListener('change', function () {
    var pv = el(inputId + 'Preview'); if (!pv) return;
    if (inp.files && inp.files[0]) {
      var r = new FileReader();
      r.onload = function () { pv.src = r.result; pv.classList.remove('hidden'); };
      r.readAsDataURL(inp.files[0]);
    } else { pv.classList.add('hidden'); }
  });
}

// ---------- search ----------
function craftCardHTML(c) {
  var photo = c.photo ? '<img src="' + c.photo + '" alt="">' : esc((c.name || '?').trim().charAt(0));
  var demoBadge = c.isDemo ? '<span class="badge">' + esc(t('demo')) + '</span>' : '';
  return '<div class="card craft-card" onclick="openProfile(\'' + c.id + '\')">' +
    '<div class="avatar">' + photo + '</div>' +
    '<div class="info"><div class="name">' + esc(c.name) + demoBadge + '</div>' +
    '<div>' + esc(c.profession) + ' — ' + esc(c.governorate) + '، ' + esc(c.city) + '</div>' +
    (c.shopName ? '<div class="muted">' + esc(t('shop')) + ' ' + esc(c.shopName) + '</div>' : '') +
    '<div>' + starsHtml(c.ratingAvg) + ' (' + (c.ratingCount || 0) + ')</div></div></div>';
}
function doSearch() {
  var gov = el('fGov').value, city = el('fCity').value, prof = el('fProf').value;
  searchCraftsmen(gov, city, prof);
}
function showAll() { el('fGov').value = ''; el('fCity').value = ''; el('fProf').value = ''; searchCraftsmen('', '', ''); }
function searchCraftsmen(gov, city, prof) {
  if (!accessGranted) { renderGate(); return; }
  var box = el('results');
  box.innerHTML = '<p class="muted">' + esc(t('loading')) + '</p>';
  // استعلام واحد فقط (status) — باقي الفلاتر تتم على الجهاز لتجنّب فهارس مركّبة.
  db.collection('craftsmen').where('status', '==', 'approved').limit(100).get()
    .then(function (snap) {
      var list = [];
      snap.forEach(function (d) { var c = d.data(); c.id = d.id; list.push(c); });
      if (gov) list = list.filter(function (c) { return c.governorate === gov; });
      if (city) list = list.filter(function (c) { return c.city === city; });
      if (prof) list = list.filter(function (c) { return c.profession === prof; });
      list.sort(function (a, b) { return (b.ratingAvg || 0) - (a.ratingAvg || 0); });
      if (!list.length) { box.innerHTML = '<div class="card"><p>' + esc(t('noResults')) + '</p></div>'; return; }
      box.innerHTML = '<p class="muted">' + list.length + ' ' + esc(t('resultsFound')) + '</p>' + list.map(craftCardHTML).join('');
    })
    .catch(function (e) { box.innerHTML = '<div class="err">' + esc(t('errGeneric')) + '</div>'; });
}

// ---------- profile + reviews ----------
var currentProfileId = null, currentProfile = null, chosenStars = 5;
function openProfile(id) {
  if (!accessGranted) { renderGate(); showPage('home'); return; }
  db.collection('craftsmen').doc(id).get().then(function (d) {
    if (!d.exists) return;
    currentProfileId = id; currentProfile = d.data(); currentProfile.id = id;
    renderProfile();
    showPage('profile');
  });
}
function renderProfile() {
  var c = currentProfile;
  var photo = c.photo ? '<img src="' + c.photo + '" alt="" style="width:96px;height:96px;border-radius:50%;object-fit:cover">' :
    '<div class="avatar" style="width:96px;height:96px;font-size:2.2rem">' + esc((c.name || '?').trim().charAt(0)) + '</div>';
  var dirBtn = (c.lat && c.lng) ? '<a class="btn small secondary" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=' + c.lat + ',' + c.lng + '">' + esc(t('directions')) + '</a>' : '';
  el('profileBox').innerHTML =
    '<div class="card"><div style="display:flex;gap:14px;align-items:center">' + photo +
    '<div><div class="name" style="font-weight:bold;font-size:1.2rem;color:#0f2a4a">' + esc(c.name) +
    (c.isDemo ? ' <span class="badge">' + esc(t('demo')) + '</span>' : '') + '</div>' +
    '<div>' + esc(c.profession) + ' — ' + esc(c.governorate) + '، ' + esc(c.city) + '</div>' +
    '<div>' + starsHtml(c.ratingAvg) + ' (' + (c.ratingCount || 0) + ')</div></div></div>' +
    (c.shopName ? '<p><b>' + esc(t('shop')) + '</b> ' + esc(c.shopName) + '</p>' : '') +
    '<p><b>' + esc(t('address')) + '</b> ' + esc(c.workAddress) + '</p>' +
    '<p><b>' + esc(t('fPhone1')) + '</b> <span dir="ltr">' + esc(c.phone1) + '</span>' +
    (c.phone2 ? ' — <span dir="ltr">' + esc(c.phone2) + '</span>' : '') + '</p>' +
    '<a class="btn green small" href="tel:+' + phoneToIntl(c.phone1) + '">' + esc(t('call')) + '</a> ' +
    '<a class="btn small" target="_blank" rel="noopener" href="https://wa.me/' + phoneToIntl(c.phone1) + '">' + esc(t('whatsapp')) + '</a> ' + dirBtn +
    '</div>' +
    '<div class="card"><h2>' + esc(t('reviews')) + '</h2><div id="reviewsList"><p class="muted">' + esc(t('loading')) + '</p></div>' +
    '<h3>' + esc(t('addReview')) + '</h3>' +
    '<div class="star-input" id="starInput">' + [1, 2, 3, 4, 5].map(function (n) {
      return '<span data-n="' + n + '" onclick="pickStars(' + n + ')">★</span>';
    }).join('') + '</div>' +
    '<label>' + esc(t('yourName')) + '</label><input type="text" id="revName">' +
    '<label>' + esc(t('comment')) + '</label><textarea id="revComment"></textarea>' +
    '<button class="btn" onclick="submitReview()">' + esc(t('sendReview')) + '</button></div>';
  pickStars(5);
  loadReviews();
}
function pickStars(n) {
  chosenStars = n;
  var spans = document.querySelectorAll('#starInput span');
  spans.forEach(function (s) { s.classList.toggle('on', Number(s.getAttribute('data-n')) <= n); });
}
function loadReviews() {
  db.collection('craftsmen').doc(currentProfileId).collection('reviews').get()
    .then(function (snap) {
      var html = '';
      snap.forEach(function (d) {
        var r = d.data();
        html += '<div style="border-top:1px solid #eee;padding:8px 0"><b>' + esc(r.authorName || '—') + '</b> ' + starsHtml(r.stars) +
          (r.comment ? '<div>' + esc(r.comment) + '</div>' : '') + '</div>';
      });
      el('reviewsList').innerHTML = html || '<p class="muted">' + esc(t('none')) + '</p>';
    })
    .catch(function () { el('reviewsList').innerHTML = '<p class="muted">' + esc(t('none')) + '</p>'; });
}
function submitReview() {
  var name = el('revName').value.trim() || '—';
  var comment = el('revComment').value.trim();
  var ref = db.collection('craftsmen').doc(currentProfileId);
  ref.collection('reviews').add({
    stars: chosenStars, authorName: name, comment: comment,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  }).then(function () {
    var oldCount = currentProfile.ratingCount || 0, oldAvg = currentProfile.ratingAvg || 0;
    var newCount = oldCount + 1, newAvg = (oldAvg * oldCount + chosenStars) / newCount;
    return ref.update({ ratingAvg: Math.round(newAvg * 10) / 10, ratingCount: newCount });
  }).then(function () {
    currentProfile.ratingAvg = Math.round(((currentProfile.ratingAvg || 0) * (currentProfile.ratingCount || 0) + chosenStars) / ((currentProfile.ratingCount || 0) + 1) * 10) / 10;
    currentProfile.ratingCount = (currentProfile.ratingCount || 0) + 1;
    el('revName').value = ''; el('revComment').value = ''; pickStars(5);
    renderProfile();
  }).catch(function () { alert(t('errGeneric')); });
}

// ---------- location ----------
function grabGPS() {
  el('gpsStatus').textContent = t('loading');
  if (!navigator.geolocation) { el('gpsStatus').textContent = t('gpsFail'); return; }
  navigator.geolocation.getCurrentPosition(function (pos) {
    el('cLat').value = pos.coords.latitude.toFixed(6);
    el('cLng').value = pos.coords.longitude.toFixed(6);
    el('gpsStatus').textContent = t('gpsOk');
  }, function () { el('gpsStatus').textContent = t('gpsFail'); }, { timeout: 15000 });
}
function openMapsHelper() {
  alert(t('mapsHint'));
  window.open('https://www.google.com/maps', '_blank');
}

// ---------- registration ----------
function getPayMethod(prefix) {
  var r = document.querySelector('input[name="' + prefix + 'PayMethod"]:checked');
  return r ? r.value : 'vodafone';
}
function submitCraftsman(ev) {
  ev.preventDefault();
  var msg = el('regCraftMsg'); msg.innerHTML = '';
  var liveFile = el('cLivePhoto').files[0], idFile = el('cIdPhoto').files[0], recFile = el('cReceipt').files[0];
  if (!liveFile || !idFile || !recFile) { msg.innerHTML = '<div class="err">' + esc(t('receiptReq')) + '</div>'; return false; }
  var btn = ev.target.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = t('loading');
  var national = el('cNational').value.trim();
  Promise.all([
    compressPhoto(liveFile, 640, 0.72, 500000),
    compressPhoto(idFile, 1000, 0.72, 700000),
    compressPhoto(recFile, 1000, 0.72, 700000)
  ]).then(function (photos) {
    var data = {
      name: el('cName').value.trim(), shopName: el('cShop').value.trim(),
      profession: el('cProf').value, governorate: el('cGov').value, city: el('cCity').value,
      workAddress: el('cAddr').value.trim(), phone1: el('cPhone1').value.trim(), phone2: el('cPhone2').value.trim() || null,
      photo: photos[0], lat: parseFloat(el('cLat').value) || null, lng: parseFloat(el('cLng').value) || null,
      ratingAvg: 0, ratingCount: 0, status: 'pending', ownerUid: currentUser.uid, isDemo: false,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    return db.collection('craftsmen').add(data).then(function (ref) {
      return db.collection('privateDocs').doc(ref.id).set({
        type: 'craftsman', ownerUid: currentUser.uid, nationalId: national,
        idPhoto: photos[1], receiptPhoto: photos[2], receiptMethod: getPayMethod('c'),
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      }).then(function () { return ref.id; });
    });
  }).then(function (id) {
    localStorage.setItem('ayez_my_craft', id);
    markRegistered(); ensureMemberDoc(); // مسجّل فوراً — يشوف النتائج من غير انتظار موافقة الأدمن
    msg.innerHTML = '<div class="okmsg">' + esc(t('submitOk')) + '<br>' + esc(t('nationalId')) + ' ••••' + esc(national.slice(-4)) + '</div>';
    ev.target.reset(); el('cLivePhotoPreview').classList.add('hidden'); el('cIdPhotoPreview').classList.add('hidden');
    renderMyStatus();
  }).catch(function (e) {
    msg.innerHTML = '<div class="err">' + esc(e && e.message === 'too-big' ? t('photoTooBig') : t('errGeneric')) + '</div>';
  }).finally(function () { btn.disabled = false; btn.textContent = t('submitReg'); });
  return false;
}
function submitCustomer(ev) {
  ev.preventDefault();
  var msg = el('regCustMsg'); msg.innerHTML = '';
  var recFile = el('uReceipt').files[0];
  if (!recFile) { msg.innerHTML = '<div class="err">' + esc(t('receiptReq')) + '</div>'; return false; }
  var btn = ev.target.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = t('loading');
  compressPhoto(recFile, 1000, 0.72, 700000).then(function (receipt) {
    var data = {
      name: el('uName').value.trim(), governorate: el('uGov').value, city: el('uCity').value,
      address: el('uAddr').value.trim(), phone1: el('uPhone1').value.trim(), phone2: el('uPhone2').value.trim() || null,
      paymentMethod: getPayMethod('u'), status: 'pending', ownerUid: currentUser.uid,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    return db.collection('customers').add(data).then(function (ref) {
      return db.collection('privateDocs').doc(ref.id).set({
        type: 'customer', ownerUid: currentUser.uid, receiptPhoto: receipt,
        receiptMethod: getPayMethod('u'),
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      }).then(function () { return ref.id; });
    });
  }).then(function (id) {
    localStorage.setItem('ayez_my_cust', id);
    markRegistered(); ensureMemberDoc(); // مسجّل فوراً — يشوف النتائج من غير انتظار موافقة الأدمن
    msg.innerHTML = '<div class="okmsg">' + esc(t('submitOk')) + '</div>';
    ev.target.reset();
    renderMyStatus();
  }).catch(function (e) {
    msg.innerHTML = '<div class="err">' + esc(e && e.message === 'too-big' ? t('photoTooBig') : t('errGeneric')) + '</div>';
  }).finally(function () { btn.disabled = false; btn.textContent = t('submitReg'); });
  return false;
}
function renderMyStatus() {
  var id = localStorage.getItem('ayez_my_craft');
  if (!id || !currentUser) return;
  db.collection('craftsmen').doc(id).get().then(function (d) {
    if (!d.exists) return;
    var st = d.data().status;
    var box = el('regCraftMsg');
    var txt = st === 'approved' ? t('approvedMsg') : (st === 'rejected' ? t('rejectedMsg') : t('pendingMsg'));
    box.innerHTML = '<div class="okmsg">' + esc(t('myStatus')) + ' ' + esc(txt) + '</div>';
  }).catch(function () {});
}

// ---------- admin ----------
function copyUid() { if (currentUser) copyText(currentUser.uid); }
function loadAdmin() {
  var box = el('adminQueues');
  if (currentUser) el('deviceUid').textContent = currentUser.uid;
  box.innerHTML = '<p class="muted">' + esc(t('loading')) + '</p>';
  var pc = db.collection('craftsmen').where('status', '==', 'pending').limit(50).get();
  var pu = db.collection('customers').where('status', '==', 'pending').limit(50).get();
  Promise.all([pc, pu]).then(function (res) {
    var html = '<h3>' + esc(t('pendingCraft')) + '</h3>';
    var any = false;
    res[0].forEach(function (d) { any = true; html += adminCraftHTML(d); });
    if (!any) html += '<p class="muted">' + esc(t('none')) + '</p>';
    html += '<h3>' + esc(t('pendingCust')) + '</h3>';
    any = false;
    res[1].forEach(function (d) { any = true; html += adminCustHTML(d); });
    if (!any) html += '<p class="muted">' + esc(t('none')) + '</p>';
    box.innerHTML = html;
  }).catch(function () {
    box.innerHTML = '<div class="err">' + esc(t('adminOnly')) + '</div>';
  });
}
function adminCraftHTML(d) {
  var c = d.data();
  return '<div class="card"><b>' + esc(c.name) + '</b> — ' + esc(c.profession) + ' — ' + esc(c.governorate) + '، ' + esc(c.city) +
    '<br><span class="muted">' + esc(c.workAddress) + ' — <span dir="ltr">' + esc(c.phone1) + '</span></span>' +
    '<br><button class="btn small secondary" onclick="loadPrivate(\'' + d.id + '\', this)">' + esc(t('idPhoto')) + ' + ' + esc(t('receipt')) + '</button>' +
    '<div id="priv-' + d.id + '"></div>' +
    '<br><button class="btn small green" onclick="reviewCraft(\'' + d.id + '\', \'approved\')">' + esc(t('approve')) + '</button> ' +
    '<button class="btn small red" onclick="reviewCraft(\'' + d.id + '\', \'rejected\')">' + esc(t('reject')) + '</button></div>';
}
function adminCustHTML(d) {
  var c = d.data();
  return '<div class="card"><b>' + esc(c.name) + '</b> — ' + esc(c.governorate) + '، ' + esc(c.city) +
    '<br><span class="muted">' + esc(c.address) + ' — <span dir="ltr">' + esc(c.phone1) + '</span></span>' +
    '<br><button class="btn small secondary" onclick="loadPrivate(\'' + d.id + '\', this)">' + esc(t('receipt')) + '</button>' +
    '<div id="priv-' + d.id + '"></div>' +
    '<br><button class="btn small green" onclick="reviewCust(\'' + d.id + '\', \'approved\')">' + esc(t('approve')) + '</button> ' +
    '<button class="btn small red" onclick="reviewCust(\'' + d.id + '\', \'rejected\')">' + esc(t('reject')) + '</button></div>';
}
function loadPrivate(id, btn) {
  btn.disabled = true;
  db.collection('privateDocs').doc(id).get().then(function (d) {
    var box = el('priv-' + id);
    if (!d.exists) { box.innerHTML = '<p class="muted">—</p>'; return; }
    var p = d.data();
    var html = '';
    if (p.nationalId) html += '<p>' + esc(t('nationalId')) + ' ••••••••••' + esc(String(p.nationalId).slice(-4)) + '</p>';
    if (p.receiptMethod) html += '<p>' + esc(t('payMethod')) + ' ' + esc(p.receiptMethod) + '</p>';
    if (p.idPhoto) html += '<p>' + esc(t('idPhoto')) + '<br><img src="' + p.idPhoto + '" class="preview"></p>';
    if (p.receiptPhoto) html += '<p>' + esc(t('receipt')) + '<br><img src="' + p.receiptPhoto + '" class="preview"></p>';
    box.innerHTML = html;
  }).catch(function () { el('priv-' + id).innerHTML = '<div class="err">' + esc(t('errGeneric')) + '</div>'; });
}
function reviewCraft(id, status) {
  db.collection('craftsmen').doc(id).update({ status: status }).then(loadAdmin);
}
function reviewCust(id, status) {
  db.collection('customers').doc(id).update({ status: status }).then(loadAdmin);
}

// ---------- init ----------
auth.onAuthStateChanged(function (user) {
  if (user) {
    currentUser = user;
    el('loading').classList.add('hidden');
    el('deviceUid').textContent = user.uid;
    renderMyStatus();
    checkAccess().then(function (ok) {
      if (ok) searchCraftsmen('', '', '');
      else renderGate();
    });
  }
});
auth.signInAnonymously().catch(function () {
  el('loading').classList.add('hidden');
  var e = el('connErr'); e.textContent = t('connFail'); e.classList.remove('hidden');
});
applyI18n(); buildDropdowns(); buildFollowLists(); buildPaySections();
