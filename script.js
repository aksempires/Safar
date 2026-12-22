/* SAFAR – Car Rentals & Taxi | Complete Dynamic App Engine (v4) */
(function () {
  'use strict';

  var CMS_STORAGE_KEY = 'safar_cms_data_v2';
  var DEFAULT_CMS = {"updatedAt": 0, "brand": {"name": "SAFAR", "subtitle": "SAFAR • Car Rentals & Taxi", "logo": "", "outstationTitle": "Outstation Cabs", "outstationTagline": "VINDHYA'S PREMIER INTERCITY CABS", "localTitle": "Local Hourly Rentals", "localTagline": "VINDHYA'S PREMIER LOCAL CABS", "airportTitle": "Airport Cabs", "airportTagline": "VINDHYA'S PREMIER AIRPORT CABS", "rating": "4.9", "happyTrips": "2,500+", "expertHello": "Say hello to,", "expertTitle": "YOUR TRAVEL EXPERT", "expertSub": "Get expert advice for smarter travel plans!", "expertCta": "Call Expert | 24×7"}, "contact": {"whatsapp": "919630115035", "phoneDisplay": "+91 9630115035", "upiId": "Q149182012@ybl", "upiName": "AKS LIFESTYLE & SERVICES", "office": "Govindgarh, Rewa (M.P.)", "driverAllowance": 500, "gstPercent": 5, "prepayDiscount": 220, "extraHourOutstation": 150, "extraHourLocal": 200, "nightAllowance": 300}, "fleet": [{"id": "swift", "name": "Swift", "category": "Hatchback", "isPremium": false, "fuel": "CNG / Diesel", "seats": 4, "bags": 1, "rtRate": 15, "owRate": 18.5, "minFare": 599, "carrier": 149, "rating": "4.6", "tag": "Lowest Price", "exact": "or similar", "image": "./swift.jpg"}, {"id": "verna", "name": "Hyundai Verna", "category": "Sedan", "isPremium": false, "fuel": "Petrol / Diesel", "seats": 4, "bags": 2, "rtRate": 16, "owRate": 20.0, "minFare": 699, "carrier": 149, "rating": "4.8", "tag": "Comfort Sedan", "exact": "exact model", "image": "./verna.jpg"}, {"id": "ertiga", "name": "Maruti Ertiga", "category": "SUV", "isPremium": false, "fuel": "CNG / Diesel", "seats": 6, "bags": 2, "rtRate": 18, "owRate": 27.5, "minFare": 899, "carrier": 199, "rating": "4.8", "tag": "Recommended", "exact": "or similar", "image": "./ertiga.jpg"}, {"id": "bolero", "name": "Mahindra Bolero", "category": "SUV", "isPremium": false, "fuel": "Diesel", "seats": 7, "bags": 2, "rtRate": 18, "owRate": 28.5, "minFare": 899, "carrier": 199, "rating": "4.7", "tag": "Popular", "exact": "exact model", "image": "./bolero.png"}, {"id": "scorpio_classic", "name": "Scorpio Classic", "category": "SUV", "isPremium": false, "fuel": "Diesel", "seats": 7, "bags": 2, "rtRate": 20, "owRate": 31.0, "minFare": 999, "carrier": 199, "rating": "4.8", "tag": "Recommended", "exact": "exact model", "image": "./scorpio-classic.webp"}, {"id": "scorpio_n", "name": "Scorpio N", "category": "SUV", "isPremium": true, "fuel": "Diesel", "seats": 7, "bags": 3, "rtRate": 22, "owRate": 35.0, "minFare": 1199, "carrier": 249, "rating": "4.9", "tag": "Premium", "exact": "exact model", "image": "./scorpio-n.jpg"}, {"id": "innova", "name": "Innova Crysta (6+1)", "category": "SUV", "isPremium": true, "fuel": "Diesel", "seats": 6, "bags": 3, "rtRate": 25, "owRate": 40.0, "minFare": 1399, "carrier": 249, "rating": "4.9", "tag": "Recommended", "exact": "exact model", "image": "./innova.jpg"}], "banners": [{"type": "celebrate", "kicker": "CELEBRATING", "title": "6 YEARS OF SAFAR", "subtitle": "AKS Lifestyle & Services • AKS Empire", "years": "6", "code": "", "btnText": ""}, {"type": "offer", "kicker": "OFFERS", "title": "10% OFF", "subtitle": "on all cab bookings* • Code SAFAR10", "code": "SAFAR10", "btnText": "Apply SAFAR10"}, {"type": "first", "kicker": "FIRST RIDE OFFER", "title": "FLAT ₹100 OFF", "subtitle": "Instant savings on your first Safar cab booking", "code": "AKS100", "btnText": "CODE: AKS100"}, {"type": "trusted", "kicker": "TRUSTED", "title": "Verified Drivers", "subtitle": "Route Experts • On-Time Pickup", "code": "", "btnText": ""}], "promos": [{"code": "SAFAR10", "type": "percent", "value": 10, "maxDiscount": 500, "minFare": 1500, "label": "10% OFF (max ₹500)"}, {"code": "AKS100", "type": "flat", "value": 100, "maxDiscount": 100, "minFare": 500, "label": "Flat ₹100 OFF"}], "packages": [{"tag": "DARSHAN", "tagColor": "amber", "title": "Maihar Devi", "from": "Rewa, Madhya Pradesh", "to": "Maihar, Madhya Pradesh", "owKm": 89, "rtKm": 179, "tripMode": "roundtrip", "price": 2685, "bgImages": ["", "", "", ""]}, {"tag": "DARSHAN", "tagColor": "amber", "title": "Chitrakoot Dham", "from": "Rewa, Madhya Pradesh", "to": "Chitrakoot, Madhya Pradesh", "owKm": 129, "rtKm": 259, "tripMode": "roundtrip", "price": 3885, "bgImages": ["", "", "", ""]}, {"tag": "SANGAM", "tagColor": "sky", "title": "Prayagraj Sangam", "from": "Rewa, Madhya Pradesh", "to": "Prayagraj, Uttar Pradesh", "owKm": 149, "rtKm": 299, "tripMode": "roundtrip", "price": 4485, "bgImages": ["", "", "", ""]}, {"tag": "KASHI", "tagColor": "orange", "title": "Kashi Vishwanath", "from": "Rewa, Madhya Pradesh", "to": "Varanasi, Uttar Pradesh", "owKm": 229, "rtKm": 449, "tripMode": "roundtrip", "price": 6735, "bgImages": ["", "", "", ""]}, {"tag": "RAM MANDIR", "tagColor": "rose", "title": "Ayodhya Dham", "from": "Rewa, Madhya Pradesh", "to": "Ayodhya, Uttar Pradesh", "owKm": 299, "rtKm": 599, "tripMode": "roundtrip", "price": 8985, "bgImages": ["", "", "", ""]}], "wedding": {"badge": "💍 WEDDING & VIP FLEET", "title": "Scorpio N • Innova Crysta • Verna", "subtitle": "Decorated cars & bulk Baraat bookings in Rewa & Vindhya", "btnText": "Book Event", "waMessage": "*SAFAR – Wedding & VIP Fleet Inquiry*\n_(AKS Lifestyle & Services | AKS Empire)_\n---------------------------\nNamaste! Mujhe Wedding / Event ke liye VIP car (Scorpio N / Innova Crysta / Verna) book karni hai. Kripya rates aur availability batayein.", "bgImages": ["", "", "", ""]}, "reviews": [{"name": "Rahul Tiwari", "route": "Rewa → Prayagraj", "stars": 5, "quote": "Clean Scorpio Classic, polite driver, aur bilkul time par pickup mila."}, {"name": "Anjali Singh", "route": "Govindgarh → Maihar", "stars": 5, "quote": "Family Darshan trip ke liye Ertiga book ki thi, rates kaafi transparent hain."}, {"name": "Vikash Patel", "route": "Varanasi Airport Drop", "stars": 5, "quote": "Subah 4 baje bhi cab time se pehle gate par khadi thi. Best service in Rewa!"}, {"name": "Prashant Mishra", "route": "Chitrakoot Dham", "stars": 5, "quote": "Innova Crysta bilkul clean thi aur driver ka behavior bahut achha tha."}], "units": [{"name": "AKS ENTERPRISES", "link": "https://aksempires.github.io/Solvia/"}, {"name": "AKS TECHNOLOGY", "link": "https://aksempires.github.io/Kreon/"}, {"name": "AKS FINANCIAL SERVICES", "link": "https://aksempires.github.io/Artham/"}, {"name": "AKS HOME CONNECT", "link": "https://aksempires.github.io/Roomzy/"}], "routes": [{"from": "Govindgarh, Madhya Pradesh", "to": "Rewa, Madhya Pradesh", "ow": 19, "rt": 39}, {"from": "Rewa, Madhya Pradesh", "to": "Satna, Madhya Pradesh", "ow": 59, "rt": 119}, {"from": "Rewa, Madhya Pradesh", "to": "Sidhi, Madhya Pradesh", "ow": 89, "rt": 179}, {"from": "Rewa, Madhya Pradesh", "to": "Maihar, Madhya Pradesh", "ow": 89, "rt": 179}, {"from": "Rewa, Madhya Pradesh", "to": "Chitrakoot, Madhya Pradesh", "ow": 129, "rt": 259}, {"from": "Rewa, Madhya Pradesh", "to": "Prayagraj, Uttar Pradesh", "ow": 149, "rt": 299}, {"from": "Rewa, Madhya Pradesh", "to": "Katni, Madhya Pradesh", "ow": 149, "rt": 299}, {"from": "Rewa, Madhya Pradesh", "to": "Mirzapur, Uttar Pradesh", "ow": 159, "rt": 319}, {"from": "Rewa, Madhya Pradesh", "to": "Shahdol, Madhya Pradesh", "ow": 169, "rt": 339}, {"from": "Rewa, Madhya Pradesh", "to": "Khajuraho, Madhya Pradesh", "ow": 189, "rt": 379}, {"from": "Rewa, Madhya Pradesh", "to": "Singrauli (Waidhan), Madhya Pradesh", "ow": 199, "rt": 399}, {"from": "Rewa, Madhya Pradesh", "to": "Varanasi, Uttar Pradesh", "ow": 229, "rt": 449}, {"from": "Rewa, Madhya Pradesh", "to": "Jabalpur, Madhya Pradesh", "ow": 239, "rt": 479}, {"from": "Rewa, Madhya Pradesh", "to": "Ayodhya, Uttar Pradesh", "ow": 299, "rt": 599}, {"from": "Rewa, Madhya Pradesh", "to": "Kanpur, Uttar Pradesh", "ow": 339, "rt": 679}, {"from": "Rewa, Madhya Pradesh", "to": "Lucknow, Uttar Pradesh", "ow": 339, "rt": 679}, {"from": "Rewa, Madhya Pradesh", "to": "Gwalior, Madhya Pradesh", "ow": 459, "rt": 919}, {"from": "Rewa, Madhya Pradesh", "to": "Raipur, Chhattisgarh", "ow": 479, "rt": 959}, {"from": "Rewa, Madhya Pradesh", "to": "Nagpur, Maharashtra", "ow": 509, "rt": 1019}, {"from": "Rewa, Madhya Pradesh", "to": "Bhopal, Madhya Pradesh", "ow": 519, "rt": 1039}, {"from": "Rewa, Madhya Pradesh", "to": "Ujjain, Madhya Pradesh", "ow": 699, "rt": 1399}, {"from": "Rewa, Madhya Pradesh", "to": "Indore, Madhya Pradesh", "ow": 709, "rt": 1419}, {"from": "Rewa, Madhya Pradesh", "to": "New Delhi, Delhi", "ow": 789, "rt": 1579}, {"from": "Rewa, Madhya Pradesh", "to": "Kolkata, West Bengal", "ow": 879, "rt": 1759}, {"from": "Rewa, Madhya Pradesh", "to": "Hyderabad, Telangana", "ow": 1009, "rt": 2019}, {"from": "Rewa, Madhya Pradesh", "to": "Ahmedabad, Gujarat", "ow": 1079, "rt": 2159}, {"from": "Rewa, Madhya Pradesh", "to": "Pune, Maharashtra", "ow": 1239, "rt": 2479}, {"from": "Rewa, Madhya Pradesh", "to": "Mumbai, Maharashtra", "ow": 1279, "rt": 2559}, {"from": "Rewa, Madhya Pradesh", "to": "Chennai, Tamil Nadu", "ow": 1559, "rt": 3119}, {"from": "Rewa, Madhya Pradesh", "to": "Bengaluru, Karnataka", "ow": 1579, "rt": 3159}, {"from": "Prayagraj, Uttar Pradesh", "to": "Varanasi, Uttar Pradesh", "ow": 129, "rt": 259}, {"from": "Prayagraj, Uttar Pradesh", "to": "Ayodhya, Uttar Pradesh", "ow": 169, "rt": 339}, {"from": "Prayagraj, Uttar Pradesh", "to": "Lucknow, Uttar Pradesh", "ow": 199, "rt": 399}, {"from": "Satna, Madhya Pradesh", "to": "Maihar, Madhya Pradesh", "ow": 39, "rt": 79}, {"from": "Satna, Madhya Pradesh", "to": "Chitrakoot, Madhya Pradesh", "ow": 79, "rt": 159}], "localPackages": [{"id": "2hr_20km", "label": "2 hrs | 20 kms", "hours": 2, "kms": 20, "baseAddon": 550}, {"id": "4hr_40km", "label": "4 hrs | 40 kms", "hours": 4, "kms": 40, "baseAddon": 950}, {"id": "6hr_60km", "label": "6 hrs | 60 kms", "hours": 6, "kms": 60, "baseAddon": 1250}, {"id": "8hr_80km", "label": "8 hrs | 80 kms", "hours": 8, "kms": 80, "baseAddon": 1450}, {"id": "10hr_100km", "label": "10 hrs | 100 kms", "hours": 10, "kms": 100, "baseAddon": 1650}, {"id": "12hr_120km", "label": "12 hrs | 120 kms", "hours": 12, "kms": 120, "baseAddon": 1850}], "airports": [{"id": "rew", "name": "Rewa Airport (REW)", "defaultDist": 19, "distances": {"rewa": 19, "govindgarh": 29, "satna": 59, "sidhi": 99, "maihar": 99, "chitrakoot": 139, "prayagraj": 149, "katni": 159, "shahdol": 179, "singrauli": 209, "varanasi": 239, "jabalpur": 249}}, {"id": "ixd", "name": "Prayagraj Airport (IXD)", "defaultDist": 149, "distances": {"prayagraj": 19, "rewa": 149, "govindgarh": 169, "satna": 189, "maihar": 229, "chitrakoot": 129, "sidhi": 219, "mirzapur": 99, "varanasi": 139, "ayodhya": 179, "lucknow": 209}}, {"id": "vns", "name": "Varanasi Airport (VNS)", "defaultDist": 229, "distances": {"varanasi": 29, "mirzapur": 79, "prayagraj": 139, "rewa": 229, "govindgarh": 249, "satna": 279, "sidhi": 229, "singrauli": 239, "ayodhya": 219}}, {"id": "jlr", "name": "Jabalpur Airport (JLR)", "defaultDist": 239, "distances": {"jabalpur": 19, "katni": 99, "maihar": 159, "satna": 199, "rewa": 239, "govindgarh": 259, "shahdol": 189, "bhopal": 329}}, {"id": "bho", "name": "Bhopal Airport (BHO)", "defaultDist": 519, "distances": {"bhopal": 19, "ujjain": 189, "indore": 199, "jabalpur": 329, "rewa": 519, "govindgarh": 539, "satna": 469}}]};

  var SAFAR_LOGO_SVG = '<svg viewBox="0 0 64 64" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Safar Logo">'
    + '<path d="M18 56 C46 54 52 38 32 32 C12 26 16 14 40 12" stroke="#0b2545" stroke-width="11" stroke-linecap="round"/>'
    + '<path d="M18 56 C46 54 52 38 32 32 C12 26 16 14 40 12" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="4 4" stroke-linecap="round"/>'
    + '<path d="M26 30 L31 25 H41 L46 30 H48 V34 H24 V30 Z" fill="#0b2545" stroke="#ffffff" stroke-width="1.2"/>'
    + '<circle cx="29" cy="34" r="2.3" fill="#ffffff" stroke="#0b2545" stroke-width="1.2"/>'
    + '<circle cx="43" cy="34" r="2.3" fill="#ffffff" stroke="#0b2545" stroke-width="1.2"/>'
    + '<path d="M47 4 C42.6 4 39 7.6 39 12 C39 17.5 47 25 47 25 C47 25 55 17.5 55 12 C55 7.6 51.4 4 47 4 Z" fill="#0b2545"/>'
    + '<circle cx="47" cy="12" r="3" fill="#ffffff"/>'
    + '</svg>';

  var memoryStore = {};
  function safeStorageGet(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (raw !== null) return JSON.parse(raw);
    } catch (e) {}
    return Object.prototype.hasOwnProperty.call(memoryStore, key) ? memoryStore[key] : fallback;
  }
  function safeStorageSet(key, value) {
    memoryStore[key] = value;
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function safeUrl(u) {
    var s = String(u || '').trim();
    if (!s) return '#';
    if (/^(https?:\/\/|mailto:|tel:|upi:|phonepe:|tez:|paytmmp:|#|\/|\.|assets\/|data:image\/)/i.test(s)) return s;
    return '#';
  }
  function hasFirebase() {
    var cfg = window.SAFAR_FIREBASE_CONFIG;
    return !!(cfg && cfg.apiKey && cfg.projectId && typeof firebase !== 'undefined');
  }
  function mergeCms(inc) {
    var base = JSON.parse(JSON.stringify(DEFAULT_CMS));
    if (!inc || typeof inc !== 'object') return base;
    Object.keys(base).forEach(function (k) {
      if (inc[k] !== undefined) {
        if (Array.isArray(base[k])) base[k] = Array.isArray(inc[k]) ? inc[k] : base[k];
        else if (base[k] && typeof base[k] === 'object') base[k] = Object.assign({}, base[k], inc[k]);
        else base[k] = inc[k];
      }
    });
    return base;
  }

  var cms = JSON.parse(JSON.stringify(DEFAULT_CMS));

  var I18N = {
    en: {
      toggleBtn: 'हिं',
      exploreBtn: 'EXPLORE CABS',
      nav: { oneway: 'ONE WAY', roundtrip: 'ROUND TRIP', local: 'LOCAL', airport: 'AIRPORT' },
      packagesTitle: '🛕 Darshan & Tour Packages',
      packagesSub: 'Tap to Quick Book',
      reviewsSub: 'Happy Trips',
    },
    hi: {
      toggleBtn: 'EN',
      exploreBtn: 'कैब देखें (EXPLORE CABS)',
      nav: { oneway: 'वन वे', roundtrip: 'राउंड ट्रिप', local: 'लोकल', airport: 'एयरपोर्ट' },
      packagesTitle: '🛕 दर्शन एवं टूर पैकेज',
      packagesSub: 'तुरंत बुक करें',
      reviewsSub: 'सफल यात्राएं',
    }
  };

  function getDefaultDate(daysOffset) {
    var d = new Date();
    d.setDate(d.getDate() + daysOffset);
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  var initialUser = safeStorageGet('safar_user', { name: 'Safar Traveler', phone: '' });
  if (initialUser && initialUser.phone === '9630115035') initialUser.phone = '';

  var state = {
    view: 'home',
    activeTab: 'oneway',
    airportMode: 'pickup',
    fromCity: 'Rewa, Madhya Pradesh',
    toCity: 'Prayagraj, Uttar Pradesh',
    stops: [],
    distanceKm: 149,
    customKmOverride: null,
    localCity: 'Rewa, Madhya Pradesh',
    localPackageId: '8hr_80km',
    airportName: 'Rewa Airport (REW)',
    airportAddress: 'Govindgarh, Rewa, MP',
    airportDistanceKm: 29,
    startDate: getDefaultDate(1),
    startTime: '09:00',
    returnDate: getDefaultDate(2),
    returnTime: '21:00',
    filterCategory: 'All',
    carrierSelected: {},
    selectedCarId: null,
    paymentOption: 'partial',
    promoCode: '',
    lang: safeStorageGet('safar_lang', 'en'),
    lastBooking: null,
    lastUpiUri: '',
    lastPayNowAmount: 0,
    lastWaBaseMsg: '',
    user: initialUser,
    bookings: safeStorageGet('safar_bookings', []),
  };

  var activeHorizontalSliders = [];
  var activeBgIntervals = [];

  /* =========================================================================
     IMAGE FALLBACKS & CAR VISUALS
     ========================================================================= */
  window.__safarImgError = function (img) {
    var file = img.getAttribute('data-file') || '';
    var step = Number(img.getAttribute('data-step') || '0');
    var clean = file.replace(/^\.\//, '').replace(/^assets\//, '');
    var fallbacks = [
      './assets/' + clean,
      './' + clean,
      'https://aksempires.github.io/Safar/' + clean,
      'https://aksempires.github.io/' + clean,
      'https://raw.githubusercontent.com/aksempires/Safar/main/' + clean,
      'https://raw.githubusercontent.com/aksempires/Safar/main/Images/' + clean,
      'https://raw.githubusercontent.com/aksempires/aksempires.github.io/main/' + clean
    ];
    if (clean && step < fallbacks.length) {
      img.setAttribute('data-step', String(step + 1));
      img.src = fallbacks[step];
    } else {
      img.onerror = null;
      img.parentElement.innerHTML = '<svg viewBox="0 0 120 60" class="w-full h-full"><path d="M12 42 L20 22 Q26 14 44 14 L78 14 Q90 14 98 24 L110 29 Q114 32 114 39 L114 44 L12 44 Z" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/><circle cx="32" cy="44" r="8" fill="#1e293b"/><circle cx="92" cy="44" r="8" fill="#1e293b"/></svg>';
    }
  };

  function getCarVisualHTML(car) {
    var src = (car.image || '').trim();
    if (!src) {
      return '<div class="w-20 h-14 mx-auto rounded-xl overflow-hidden border border-slate-200/80 shadow-sm bg-white p-1 flex items-center justify-center">'
        + '<svg viewBox="0 0 120 60" class="w-full h-full"><path d="M12 42 L20 22 Q26 14 44 14 L78 14 Q90 14 98 24 L110 29 Q114 32 114 39 L114 44 L12 44 Z" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/><circle cx="32" cy="44" r="8" fill="#1e293b"/><circle cx="92" cy="44" r="8" fill="#1e293b"/></svg>'
        + '</div>';
    }
    var isDataOrHttp = /^(data:image\/|https?:\/\/)/i.test(src);
    var fileAttr = isDataOrHttp ? '' : esc(src);
    return '<div class="w-20 h-14 mx-auto rounded-xl overflow-hidden border border-slate-200/80 shadow-sm bg-white p-1 flex items-center justify-center">'
      + '<img src="' + esc(safeUrl(src)) + '" data-file="' + fileAttr + '" data-step="0" alt="' + esc(car.name) + '" class="w-full h-full object-contain" onerror="window.__safarImgError(this)" />'
      + '</div>';
  }

  window.__safarLogoErr = function (img) {
    if (img && img.parentElement) img.parentElement.innerHTML = SAFAR_LOGO_SVG;
  };

  function renderBrandLogoHTML() {
    var logo = (cms.brand && cms.brand.logo || '').trim();
    if (logo) {
      return '<img src="' + esc(safeUrl(logo)) + '" alt="Safar Logo" class="w-full h-full object-contain" onerror="window.__safarLogoErr(this)" />';
    }
    return SAFAR_LOGO_SVG;
  }

  /* =========================================================================
     TOAST & CLIPBOARD
     ========================================================================= */
  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.add('hidden'); }, 2600);
  }

  function copyTextSafe(text, successMsg) {
    var ta = document.createElement('textarea');
    ta.value = String(text);
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, 99999);
    try { document.execCommand('copy'); showToast(successMsg || ('Copied: ' + text)); }
    catch (e) { showToast(String(text)); }
    document.body.removeChild(ta);
  }

  /* =========================================================================
     DISTANCE ENGINE (FIXED ROUND-TRIP AUTO-UPDATE!)
     ========================================================================= */
  function normalizeCity(str) {
    return String(str || '').toLowerCase().split(',')[0].split('(')[0].trim();
  }

  function toNineEnding(km) {
    var n = Math.max(9, Math.round(Number(km) || 19));
    return Math.floor((n - 1) / 10) * 10 + 9;
  }

  function lookupRoutePair(fromStr, toStr) {
    var a = normalizeCity(fromStr);
    var b = normalizeCity(toStr);
    if (!a || !b || a === b) return null;

    var routes = cms.routes || [];
    for (var i = 0; i < routes.length; i++) {
      var rf = normalizeCity(routes[i].from);
      var rt = normalizeCity(routes[i].to);
      if ((rf === a && rt === b) || (rf === b && rt === a)) {
        return { ow: Number(routes[i].ow) || 149, rt: Number(routes[i].rt) || toNineEnding((Number(routes[i].ow) || 149) * 2) };
      }
      /* Aliases: allahabad <-> prayagraj, delhi <-> new delhi, bangalore <-> bengaluru, waidhan <-> singrauli */
      var aliasA = a === 'allahabad' ? 'prayagraj' : (a === 'delhi' ? 'new delhi' : (a === 'bangalore' ? 'bengaluru' : (a === 'waidhan' ? 'singrauli' : a)));
      var aliasB = b === 'allahabad' ? 'prayagraj' : (b === 'delhi' ? 'new delhi' : (b === 'bangalore' ? 'bengaluru' : (b === 'waidhan' ? 'singrauli' : b)));
      if ((rf === aliasA && rt === aliasB) || (rf === aliasB && rt === aliasA)) {
        return { ow: Number(routes[i].ow) || 149, rt: Number(routes[i].rt) || toNineEnding((Number(routes[i].ow) || 149) * 2) };
      }
    }

    /* Govindgarh auto-offset from Rewa */
    if (a === 'govindgarh' || b === 'govindgarh') {
      var other = a === 'govindgarh' ? b : a;
      var rewaPair = lookupRoutePair('rewa', other);
      if (rewaPair) {
        return { ow: toNineEnding(rewaPair.ow + 20), rt: toNineEnding(rewaPair.rt + 40) };
      }
    }
    return null;
  }

  function getRoundTripDays() {
    var startDt = new Date(state.startDate + 'T' + (state.startTime || '09:00'));
    var endDt = new Date(state.returnDate + 'T' + (state.returnTime || '21:00'));
    var diffHrs = (endDt - startDt) / (1000 * 60 * 60);
    if (isNaN(diffHrs) || diffHrs <= 0) return { days: 1, hours: 6 };
    var days = Math.max(1, Math.ceil(diffHrs / 24));
    return { days: days, hours: Math.max(6, diffHrs) };
  }

  function computeAutoOutstationKm(isRT) {
    var pair = lookupRoutePair(state.fromCity, state.toCity);
    var activeStops = state.stops.filter(function (s) { return s && s.trim(); }).length;
    var stopExtra = activeStops * (isRT ? 30 : 20);

    if (pair) {
      var baseKm = isRT ? pair.rt : pair.ow;
      if (isRT) {
        var rtInfo = getRoundTripDays();
        /* Keep exact route RT km for 1-day/standard trip; scale cleanly if multi-day */
        var minMultiDayKm = rtInfo.days > 1 ? toNineEnding(Math.max(baseKm, rtInfo.days * 250)) : baseKm;
        return toNineEnding(minMultiDayKm + stopExtra);
      }
      return toNineEnding(baseKm + stopExtra);
    }
    /* Fallback for unknown cities */
    var fallback = isRT ? 299 : 149;
    return toNineEnding(fallback + stopExtra);
  }

  function getEffectiveOutstationKm() {
    var isRT = state.activeTab === 'roundtrip';
    if (state.customKmOverride && Number(state.customKmOverride) >= 10) {
      return Math.round(Number(state.customKmOverride));
    }
    return computeAutoOutstationKm(isRT);
  }

  function syncOutstationDistanceUI() {
    if (state.activeTab !== 'oneway' && state.activeTab !== 'roundtrip') return;
    var km = getEffectiveOutstationKm();
    state.distanceKm = km;
    var kmInput = document.getElementById('input-est-km');
    if (kmInput && document.activeElement !== kmInput) {
      kmInput.value = km;
    }
  }

  function calculateAirportDistance(airportName, addressText) {
    var list = cms.airports || [];
    var airport = list[0];
    for (var i = 0; i < list.length; i++) {
      if (list[i].name === airportName) { airport = list[i]; break; }
    }
    if (!airport) return 29;
    var addr = String(addressText || '').toLowerCase();
    var dists = airport.distances || {};
    if (addr.indexOf('govindgarh') !== -1 && dists.govindgarh) return toNineEnding(dists.govindgarh);
    var keys = Object.keys(dists);
    for (var j = 0; j < keys.length; j++) {
      if (keys[j] !== 'govindgarh' && addr.indexOf(keys[j]) !== -1) {
        return toNineEnding(dists[keys[j]]);
      }
    }
    return toNineEnding(airport.defaultDist || 29);
  }

  function formatDisplayDate(dateStr, timeStr) {
    if (!dateStr) return '';
    var parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    var timeFormatted = timeStr || '09:00';
    if (timeStr && timeStr.indexOf(':') !== -1) {
      var tp = timeStr.split(':');
      var hh = parseInt(tp[0], 10);
      var mm = tp[1] || '00';
      var ampm = hh >= 12 ? 'PM' : 'AM';
      hh = hh % 12 || 12;
      timeFormatted = (hh < 10 ? '0' + hh : hh) + ':' + mm + ' ' + ampm;
    }
    return parts[2] + '-' + parts[1] + '-' + parts[0] + ' | ' + timeFormatted;
  }

  /* =========================================================================
     EXACT PRICING ENGINE (Matches Screenshots ₹2,757 / ₹2,980 / ₹4,098 / etc.)
     ========================================================================= */
  function calculateFare(car) {
    var c = cms.contact || {};
    var allowPerUnit = Number(c.driverAllowance) || 500;
    var gstPct = Number(c.gstPercent) || 5;
    var includedKms = 0;
    var baseFare = 0;
    var tripHours = 6;
    var isOneWayLike = state.activeTab === 'oneway' || state.activeTab === 'airport';

    if (state.activeTab === 'roundtrip') {
      var rtInfo = getRoundTripDays();
      tripHours = rtInfo.hours;
      includedKms = getEffectiveOutstationKm();
      baseFare = Math.max(Number(car.minFare) || 599, Math.round(includedKms * Number(car.rtRate)));
    } else if (state.activeTab === 'oneway') {
      includedKms = getEffectiveOutstationKm();
      baseFare = Math.max(Number(car.minFare) || 599, Math.round(includedKms * Number(car.owRate)));
      tripHours = Math.max(6, Math.ceil(includedKms / 45));
    } else if (state.activeTab === 'airport') {
      state.airportDistanceKm = calculateAirportDistance(state.airportName, state.airportAddress);
      includedKms = toNineEnding(Math.max(19, Number(state.airportDistanceKm) || 19));
      baseFare = Math.max(Number(car.minFare) || 599, Math.round(includedKms * Number(car.owRate)));
      tripHours = Math.max(6, Math.ceil(includedKms / 45));
    } else {
      var lpkgs = cms.localPackages || [];
      var pkg = lpkgs[3] || lpkgs[0] || { hours: 8, kms: 80, baseAddon: 1450 };
      for (var i = 0; i < lpkgs.length; i++) {
        if (lpkgs[i].id === state.localPackageId) { pkg = lpkgs[i]; break; }
      }
      includedKms = Number(pkg.kms) || 80;
      baseFare = Math.round(includedKms * Number(car.rtRate) + (Number(pkg.baseAddon) || 1450));
      tripHours = Number(pkg.hours) || 8;
    }

    var driverAllowance = state.activeTab === 'roundtrip'
      ? Math.max(1, Math.ceil(tripHours / 12)) * allowPerUnit
      : Math.max(1, Math.ceil(tripHours / 24)) * allowPerUnit;
    var gst = Math.round((baseFare + driverAllowance) * (gstPct / 100));
    var taxesAndCharges = driverAllowance + gst;
    var originalStrikeFare = Math.round(baseFare / 0.88);
    var offPercent = Math.round(((originalStrikeFare - baseFare) / originalStrikeFare) * 100);

    return {
      includedKms: includedKms,
      baseFare: baseFare,
      originalStrikeFare: originalStrikeFare,
      offPercent: offPercent,
      driverAllowance: driverAllowance,
      gst: gst,
      gstPct: gstPct,
      taxesAndCharges: taxesAndCharges,
      isOneWayLike: isOneWayLike,
    };
  }

  function getPromoDiscount(baseFare) {
    var code = String(state.promoCode || '').trim().toUpperCase();
    if (!code) return { amount: 0, label: '' };
    var promos = cms.promos || [];
    for (var i = 0; i < promos.length; i++) {
      var p = promos[i];
      if ((p.code || '').toUpperCase() === code) {
        var minF = Number(p.minFare) || 0;
        if (baseFare < minF) {
          return { amount: 0, label: p.code + ' (Min ₹' + minF + ' base fare)' };
        }
        var amt = p.type === 'percent'
          ? Math.min(Number(p.maxDiscount) || 500, Math.round(baseFare * (Number(p.value) / 100)))
          : Math.min(baseFare, Number(p.value) || 0);
        return { amount: amt, label: 'Promo Discount (' + p.code + ')' };
      }
    }
    return { amount: 0, label: '' };
  }

  function computeCheckoutTotals(car) {
    var c = cms.contact || {};
    var prepayDisc = Number(c.prepayDiscount) || 220;
    var fare = calculateFare(car);
    var hasCarrier = !!state.carrierSelected[car.id];
    var carrierFee = hasCarrier ? (Number(car.carrier) || 149) : 0;
    var promo = getPromoDiscount(fare.baseFare);
    var instantDiscount = (state.paymentOption === 'partial' || state.paymentOption === 'full') ? prepayDisc : 0;
    var totalSavings = instantDiscount + promo.amount;
    var grandTotal = Math.max(0, fare.baseFare + fare.taxesAndCharges + carrierFee - totalSavings);
    var partialAmount = Math.round(grandTotal * 0.25);
    var remainingAmount = grandTotal - partialAmount;

    var prepayTotal = Math.max(0, fare.baseFare + fare.taxesAndCharges + carrierFee - prepayDisc - promo.amount);
    var prepay25 = Math.round(prepayTotal * 0.25);

    return {
      fare: fare, hasCarrier: hasCarrier, carrierFee: carrierFee, promo: promo,
      instantDiscount: instantDiscount, prepayDisc: prepayDisc, totalSavings: totalSavings,
      grandTotal: grandTotal, partialAmount: partialAmount, remainingAmount: remainingAmount,
      prepayTotal: prepayTotal, prepay25: prepay25
    };
  }

  function getTripSummaryMeta() {
    var activeStops = state.stops.filter(function (s) { return s && s.trim(); });
    var via = activeStops.length ? (' (via ' + activeStops.join(', ') + ')') : '';
    if (state.activeTab === 'oneway') {
      return { typeLabel: 'One Way', route: state.fromCity + ' - ' + state.toCity + via, datetime: formatDisplayDate(state.startDate, state.startTime) };
    }
    if (state.activeTab === 'roundtrip') {
      return { typeLabel: 'Round Trip', route: state.fromCity + ' - ' + state.toCity + via, datetime: formatDisplayDate(state.startDate, state.startTime) + ' • Return: ' + formatDisplayDate(state.returnDate, state.returnTime) };
    }
    if (state.activeTab === 'local') {
      var lpkgs = cms.localPackages || [];
      var pkg = lpkgs[3] || lpkgs[0] || { label: '8 hrs | 80 kms' };
      for (var i = 0; i < lpkgs.length; i++) if (lpkgs[i].id === state.localPackageId) { pkg = lpkgs[i]; break; }
      return { typeLabel: 'Local (' + pkg.label + ')', route: state.localCity, datetime: formatDisplayDate(state.startDate, state.startTime) };
    }
    var isPickup = state.airportMode === 'pickup';
    return {
      typeLabel: isPickup ? 'Airport Pickup' : 'Airport Drop',
      route: isPickup ? (state.airportName + ' → ' + state.airportAddress) : (state.airportAddress + ' → ' + state.airportName),
      datetime: formatDisplayDate(state.startDate, state.startTime)
    };
  }

  /* =========================================================================
     PERFECT SMOOTH AUTO-SLIDERS + 4-IMAGE CARD BACKGROUND CROSSFADE
     ========================================================================= */
  function stopAllSliders() {
    activeHorizontalSliders.forEach(function (s) { if (s.raf) cancelAnimationFrame(s.raf); });
    activeHorizontalSliders = [];
    activeBgIntervals.forEach(function (iv) { clearInterval(iv); });
    activeBgIntervals = [];
  }

  function initHorizontalAutoSlider(sliderId, speed) {
    var box = document.getElementById(sliderId);
    if (!box) return;
    var track = box.firstElementChild;
    if (!track || track.children.length < 2) return;

    /* Clone once for seamless infinite glide */
    var origHtml = track.innerHTML;
    track.innerHTML = origHtml + origHtml;

    var st = { paused: false, timer: null, raf: null, pos: 0 };
    var spd = speed || 0.52;

    function pause() { st.paused = true; clearTimeout(st.timer); }
    function resumeLater() {
      clearTimeout(st.timer);
      st.timer = setTimeout(function () { st.pos = box.scrollLeft; st.paused = false; }, 2200);
    }

    box.addEventListener('touchstart', pause, { passive: true });
    box.addEventListener('touchend', resumeLater, { passive: true });
    box.addEventListener('pointerdown', pause);
    box.addEventListener('pointerup', resumeLater);
    box.addEventListener('mouseenter', pause);
    box.addEventListener('mouseleave', resumeLater);

    function tick() {
      if (!st.paused && state.view === 'home') {
        var half = track.scrollWidth / 2;
        if (half > 0) {
          st.pos += spd;
          if (st.pos >= half) st.pos = 0;
          box.scrollLeft = st.pos;
        }
      }
      st.raf = requestAnimationFrame(tick);
    }
    st.raf = requestAnimationFrame(tick);
    activeHorizontalSliders.push(st);
  }

  function startAllCardBgAutoSliders() {
    var groups = document.querySelectorAll('[data-bg-slider]');
    groups.forEach(function (wrap, gIdx) {
      var imgs = wrap.querySelectorAll('.bg-slide-img');
      if (imgs.length < 2) return;
      var card = wrap.parentElement;
      var dots = card ? card.querySelectorAll('.bg-slide-dot') : [];
      var cur = 0;

      var iv = setInterval(function () {
        if (state.view !== 'home') return;
        imgs[cur].classList.remove('is-active');
        if (dots[cur]) dots[cur].classList.remove('is-active');
        cur = (cur + 1) % imgs.length;
        imgs[cur].classList.add('is-active');
        if (dots[cur]) dots[cur].classList.add('is-active');
      }, 3000 + (gIdx % 3) * 450);
      activeBgIntervals.push(iv);
    });
  }

  function buildBgSliderMarkup(bgImages, isWedding) {
    var valid = (Array.isArray(bgImages) ? bgImages : []).map(function (x) { return String(x || '').trim(); }).filter(Boolean).slice(0, 4);
    if (!valid.length) return { hasBg: false, bgHtml: '', dotsHtml: '' };

    var imgsHtml = valid.map(function (src, idx) {
      return '<img class="bg-slide-img' + (idx === 0 ? ' is-active' : '') + '" src="' + esc(safeUrl(src)) + '" alt="" loading="lazy" />';
    }).join('');
    var scrimClass = isWedding ? 'bg-slide-scrim-wedding' : 'bg-slide-scrim';
    var dotsHtml = valid.length > 1
      ? valid.map(function (_, idx) { return '<span class="bg-slide-dot' + (idx === 0 ? ' is-active' : '') + '"></span>'; }).join('')
      : '';

    return {
      hasBg: true,
      bgHtml: '<div class="bg-slide-wrap" data-bg-slider="1">' + imgsHtml + '<div class="' + scrimClass + '"></div></div>',
      dotsHtml: dotsHtml
    };
  }

  /* =========================================================================
     DYNAMIC HOME SECTIONS RENDERING (PROMOS, TOURS, WEDDING, REVIEWS, UNITS)
     ========================================================================= */
  function renderCityDatalist() {
    var cityMap = {};
    (cms.routes || []).forEach(function (r) {
      if (r.from) cityMap[r.from] = true;
      if (r.to) cityMap[r.to] = true;
    });
    document.getElementById('city-suggestions').innerHTML = Object.keys(cityMap).map(function (c) {
      return '<option value="' + esc(c) + '"></option>';
    }).join('');
  }

  function renderHomeDynamicSections() {
    stopAllSliders();
    var b = cms.brand || {};
    var ct = cms.contact || {};
    var cleanTel = String(ct.phoneDisplay || '+91 9630115035').replace(/[^\d+]/g, '');

    document.getElementById('header-logo-wrap').innerHTML = renderBrandLogoHTML();
    document.getElementById('home-header-sub').textContent = b.subtitle || 'SAFAR • Car Rentals & Taxi';
    document.getElementById('expert-hello').textContent = b.expertHello || 'Say hello to,';
    document.getElementById('expert-title').textContent = b.expertTitle || 'YOUR TRAVEL EXPERT';
    document.getElementById('expert-sub').textContent = b.expertSub || 'Get expert advice for smarter travel plans!';
    document.getElementById('expert-cta').textContent = b.expertCta || 'Call Expert | 24×7';
    document.getElementById('expert-call-link').href = 'tel:' + cleanTel;
    document.getElementById('results-call-link').href = 'tel:' + cleanTel;
    document.getElementById('account-support-call').href = 'tel:' + cleanTel;

    document.getElementById('sec-reviews-title').textContent = '⭐ ' + (b.rating || '4.9') + '★ Rated in Vindhya';
    document.getElementById('sec-reviews-sub').textContent = (b.happyTrips || '2,500+') + ' ' + (I18N[state.lang].reviewsSub || 'Happy Trips');

    renderCityDatalist();

    /* 1. Promo Carousel */
    var pTrack = document.getElementById('promo-track');
    pTrack.innerHTML = (cms.banners || []).map(function (bn) {
      if (bn.type === 'celebrate') {
        return '<div class="promo-slide-card rounded-2xl bg-gradient-to-r from-[#0077a3] via-[#009ec2] to-[#005b8f] p-3.5 text-white border-2 border-amber-300 shadow-lg relative overflow-hidden">'
          + '<div class="flex items-center gap-3 relative z-10">'
          + '<div class="bg-white rounded-2xl px-2.5 py-2 text-center shadow-md shrink-0 border border-amber-200 w-24">'
          + '<div class="flex items-center justify-center gap-1">'
          + '<div class="w-8 h-8 shrink-0">' + renderBrandLogoHTML() + '</div>'
          + '<div class="text-left"><div class="text-cta-orange font-black text-xl leading-none">' + esc(bn.years || '6') + '</div><div class="text-[8px] font-extrabold text-slate-700 uppercase leading-none">YEARS</div></div>'
          + '</div>'
          + '<div class="text-[#0b2545] font-black text-[11px] tracking-wider leading-none mt-1">' + esc(b.name || 'SAFAR') + '</div>'
          + '<div class="text-[7px] font-bold text-amber-600 uppercase tracking-tight">CAR RENTALS &amp; TAXI</div>'
          + '</div>'
          + '<div class="min-w-0">'
          + '<p class="text-[10px] font-bold uppercase tracking-widest text-amber-200">' + esc(bn.kicker || 'CELEBRATING') + '</p>'
          + '<h3 class="text-base font-black leading-tight text-amber-300">' + esc(bn.title) + '</h3>'
          + '<p class="text-[10px] font-semibold text-white/95 mt-0.5 leading-snug">' + esc(bn.subtitle) + '</p>'
          + '</div></div></div>';
      }
      if (bn.type === 'offer') {
        return '<div class="promo-slide-card rounded-2xl bg-gradient-to-br from-[#0f4c75] via-[#1b6ca8] to-[#3282b8] p-3.5 text-white shadow-lg relative overflow-hidden flex flex-col justify-between">'
          + '<div class="flex items-start justify-between gap-2 relative z-10">'
          + '<div><span class="inline-block bg-amber-400 text-slate-900 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-md">' + esc(bn.kicker || 'OFFERS') + '</span>'
          + '<h3 class="text-2xl font-black leading-none tracking-tight mt-1.5">' + esc(bn.title) + '</h3>'
          + '<p class="text-[11px] text-sky-100 mt-1">' + esc(bn.subtitle) + '</p></div>'
          + '</div>'
          + '<div class="flex items-center justify-between mt-2.5 pt-2 border-t border-white/15 relative z-10">'
          + (bn.code ? '<button type="button" data-apply-promo="' + esc(bn.code) + '" class="bg-white text-ocean-primary text-[10px] font-extrabold px-2.5 py-1 rounded-lg shadow-sm active:scale-95 transition">' + esc(bn.btnText || ('Apply ' + bn.code)) + '</button>' : '<span></span>')
          + '<button type="button" data-open-terms="1" class="text-[10px] font-semibold text-amber-200 underline underline-offset-2">*T&amp;C Apply</button>'
          + '</div></div>';
      }
      if (bn.type === 'first') {
        return '<div data-apply-promo="' + esc(bn.code || 'AKS100') + '" role="button" tabindex="0" class="promo-slide-card cursor-pointer rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-cta-orange p-3.5 text-white shadow-lg relative overflow-hidden flex flex-col justify-between">'
          + '<div><span class="inline-block bg-white/25 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-md">' + esc(bn.kicker || 'FIRST RIDE OFFER') + '</span>'
          + '<h3 class="text-lg font-black leading-tight mt-1.5">' + esc(bn.title) + '</h3>'
          + '<p class="text-[11px] text-amber-50 mt-0.5">' + esc(bn.subtitle) + '</p></div>'
          + '<div class="mt-2.5 flex items-center justify-between relative z-10">'
          + '<span class="text-[11px] font-bold bg-white/20 border border-white/40 px-2.5 py-1 rounded-lg tracking-wider">' + esc(bn.btnText || ('CODE: ' + bn.code)) + '</span>'
          + '<span class="text-[10px] font-bold underline">Tap to Apply</span>'
          + '</div></div>';
      }
      /* Trusted Drivers Card */
      return '<div class="promo-slide-card rounded-2xl bg-gradient-to-r from-white via-sky-50 to-sky-100 p-3 text-slate-800 shadow-lg border border-sky-200 relative overflow-hidden flex items-center justify-between gap-2">'
        + '<div class="space-y-1.5 z-10">'
        + '<div class="bg-white/95 shadow-sm rounded-full pl-1.5 pr-3 py-1 flex items-center gap-1.5 border border-sky-100"><span class="w-5 h-5 rounded-full bg-ocean-light text-white flex items-center justify-center text-[10px] font-bold">✓</span><span class="text-[10px] font-bold text-slate-800">' + esc(bn.title || 'Verified Drivers') + '</span></div>'
        + '<div class="bg-white/95 shadow-sm rounded-full pl-1.5 pr-3 py-1 flex items-center gap-1.5 border border-sky-100"><span class="w-5 h-5 rounded-full bg-ocean-light text-white flex items-center justify-center text-[10px] font-bold">★</span><span class="text-[10px] font-bold text-slate-800">Route Experts</span></div>'
        + '<div class="bg-white/95 shadow-sm rounded-full pl-1.5 pr-3 py-1 flex items-center gap-1.5 border border-sky-100"><span class="w-5 h-5 rounded-full bg-ocean-light text-white flex items-center justify-center text-[10px] font-bold">⏱</span><span class="text-[10px] font-bold text-slate-800">On-Time Pickup</span></div>'
        + '</div>'
        + '<div class="w-24 h-24 shrink-0 rounded-xl bg-gradient-to-b from-sky-200/70 to-slate-200/80 border border-white flex items-center justify-center relative overflow-hidden">'
        + '<span class="text-3xl">🚘</span>'
        + '<span class="absolute top-1 right-1 bg-emerald-600 text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded-md">' + esc(bn.kicker || 'TRUSTED') + '</span>'
        + '</div></div>';
    }).join('');

    /* 2. Darshan & Tour Packages (With 4 Auto-Sliding Background Images per Card!) */
    var pkgTrack = document.getElementById('packages-track');
    var tagColorMap = {
      amber: 'bg-amber-100 text-amber-800',
      sky: 'bg-sky-100 text-ocean-primary',
      orange: 'bg-orange-100 text-orange-800',
      rose: 'bg-rose-100 text-rose-800',
      emerald: 'bg-emerald-100 text-emerald-800'
    };
    pkgTrack.innerHTML = (cms.packages || []).map(function (pkg, idx) {
      var bgObj = buildBgSliderMarkup(pkg.bgImages, false);
      var hasBg = bgObj.hasBg;
      var cardBgClass = hasBg ? 'bg-slate-900 border border-white/25 text-white' : 'bg-white border border-sky-100 text-slate-900';
      var tagCls = hasBg ? 'bg-amber-400 text-slate-900' : (tagColorMap[pkg.tagColor] || 'bg-amber-100 text-amber-800');
      var kmCls = hasBg ? 'text-sky-100' : 'text-slate-500';
      var priceCls = hasBg ? 'text-amber-300' : 'text-ocean-primary';
      var displayKm = (pkg.tripMode === 'oneway' ? pkg.owKm : pkg.rtKm) || pkg.rtKm || 179;
      var modeTxt = pkg.tripMode === 'oneway' ? 'One Way' : 'Round Trip';

      return '<button type="button" data-pkg-idx="' + idx + '" class="tour-slide-card ' + cardBgClass + '">'
        + bgObj.bgHtml
        + '<div class="relative z-10 flex items-center justify-between gap-1 w-full">'
        + '<span class="inline-block ' + tagCls + ' text-[9px] font-extrabold px-2 py-0.5 rounded-md">' + esc(pkg.tag || 'TOUR') + '</span>'
        + (bgObj.dotsHtml ? '<div class="bg-slide-dots">' + bgObj.dotsHtml + '</div>' : '')
        + '</div>'
        + '<div class="relative z-10 mt-2">'
        + '<div class="text-xs font-extrabold leading-snug">' + esc(pkg.title) + '</div>'
        + '<div class="text-[10px] ' + kmCls + ' mt-0.5">' + esc(displayKm) + ' km ' + modeTxt + '</div>'
        + '<div class="text-[11px] font-extrabold ' + priceCls + ' mt-1.5">From ₹' + Number(pkg.price || 0).toLocaleString('en-IN') + '</div>'
        + '</div>'
        + '</button>';
    }).join('');

    /* 3. Wedding & VIP Card (With 4 Auto-Sliding Background Images!) */
    var w = cms.wedding || {};
    document.getElementById('wedding-badge').textContent = w.badge || '💍 WEDDING & VIP FLEET';
    document.getElementById('wedding-card-title').textContent = w.title || 'Scorpio N • Innova Crysta • Verna';
    document.getElementById('wedding-card-sub').textContent = w.subtitle || 'Decorated cars & bulk Baraat bookings in Rewa & Vindhya';
    document.getElementById('btn-wedding-inquiry').textContent = w.btnText || 'Book Event';
    var wBg = buildBgSliderMarkup(w.bgImages, true);
    var wBgHost = document.getElementById('wedding-bg-slider');
    if (wBg.hasBg) {
      wBgHost.outerHTML = wBg.bgHtml.replace('class="bg-slide-wrap"', 'id="wedding-bg-slider" class="bg-slide-wrap"');
      document.getElementById('wedding-bg-dots').innerHTML = wBg.dotsHtml;
    } else {
      wBgHost.innerHTML = '';
      wBgHost.removeAttribute('data-bg-slider');
      document.getElementById('wedding-bg-dots').innerHTML = '';
    }

    /* 4. Customer Reviews Carousel */
    var revTrack = document.getElementById('reviews-track');
    revTrack.innerHTML = (cms.reviews || []).map(function (rv) {
      var st = '';
      for (var i = 0; i < (Number(rv.stars) || 5); i++) st += '★';
      return '<div class="review-slide-card bg-white/95 rounded-2xl p-3 shadow-md border border-white shrink-0">'
        + '<div class="flex items-center justify-between gap-2">'
        + '<span class="text-xs font-extrabold text-slate-900 truncate">' + esc(rv.name) + '</span>'
        + '<span class="text-[10px] font-bold text-amber-500 shrink-0">' + st + '</span>'
        + '</div>'
        + '<p class="text-[10px] text-ocean-primary font-semibold mt-0.5">' + esc(rv.route) + '</p>'
        + '<p class="text-[11px] text-slate-600 mt-1 leading-snug">"' + esc(rv.quote) + '"</p>'
        + '</div>';
    }).join('');

    /* 5. Our Units */
    document.getElementById('units-grid').innerHTML = (cms.units || []).map(function (u) {
      return '<a href="' + esc(safeUrl(u.link)) + '" target="_blank" rel="noopener noreferrer" '
        + 'class="bg-white/95 hover:bg-white active:scale-95 rounded-2xl p-3.5 shadow-md border border-sky-100 flex items-center justify-center text-center min-h-[58px] transition">'
        + '<span class="text-xs font-extrabold text-slate-900 tracking-tight leading-snug">' + esc(u.name) + '</span>'
        + '</a>';
    }).join('');

    /* 6. Account Road Trips */
    var rtBox = document.getElementById('acc-section-roadtrips');
    if (rtBox) {
      rtBox.innerHTML = (cms.routes || []).slice(0, 8).map(function (r) {
        return '<button type="button" data-roadtrip="' + esc(r.from) + '|' + esc(r.to) + '|' + esc(r.ow) + '" class="w-full text-left bg-white p-2.5 rounded-xl border border-slate-200 hover:border-ocean-light transition">'
          + '<div class="text-xs font-bold text-slate-800">' + esc(r.from.split(',')[0]) + ' → ' + esc(r.to.split(',')[0]) + '</div>'
          + '<div class="text-[11px] text-slate-500">' + esc(r.ow) + ' km (RT: ' + esc(r.rt) + ' km)</div>'
          + '</button>';
      }).join('');
    }

    /* Activate Perfect Single-Line Auto-Sliders + 4-Photo Background Crossfades */
    initHorizontalAutoSlider('promo-slider', 0.55);
    initHorizontalAutoSlider('packages-slider', 0.48);
    initHorizontalAutoSlider('reviews-slider', 0.44);
    startAllCardBgAutoSliders();
  }

  /* =========================================================================
     VIEW ROUTING, LANGUAGE & HOME FORM
     ========================================================================= */
  function setView(viewName) {
    state.view = viewName;
    ['home', 'results', 'checkout', 'account'].forEach(function (v) {
      var el = document.getElementById('view-' + v);
      if (el) el.classList.toggle('hidden', v !== viewName);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderBottomTabs() {
    ['oneway', 'roundtrip', 'local', 'airport'].forEach(function (t) {
      var btn = document.getElementById('tab-' + t);
      if (!btn) return;
      btn.className = t === state.activeTab
        ? 'flex flex-col items-center justify-center py-1.5 px-1 rounded-xl border border-ocean-light bg-ocean-soft text-ocean-primary transition'
        : 'flex flex-col items-center justify-center py-1.5 px-1 rounded-xl border border-transparent text-slate-500 hover:bg-slate-50 transition';
    });

    var b = cms.brand || {};
    var titleEl = document.getElementById('home-header-title');
    var tagEl = document.getElementById('form-card-tagline');
    if (state.activeTab === 'local') {
      titleEl.textContent = state.lang === 'hi' ? 'लोकल घंटे पैकेज' : (b.localTitle || 'Local Hourly Rentals');
      tagEl.textContent = state.lang === 'hi' ? 'विंध्य की प्रीमियर लोकल कैब सेवा' : (b.localTagline || "VINDHYA'S PREMIER LOCAL CABS");
    } else if (state.activeTab === 'airport') {
      titleEl.textContent = state.lang === 'hi' ? 'एयरपोर्ट कैब' : (b.airportTitle || 'Airport Cabs');
      tagEl.textContent = state.lang === 'hi' ? 'विंध्य की प्रीमियर एयरपोर्ट कैब सेवा' : (b.airportTagline || "VINDHYA'S PREMIER AIRPORT CABS");
    } else {
      titleEl.textContent = state.lang === 'hi' ? 'आउटस्टेशन कैब' : (b.outstationTitle || 'Outstation Cabs');
      tagEl.textContent = state.lang === 'hi' ? 'विंध्य की प्रीमियर इंटरसिटी कैब सेवा' : (b.outstationTagline || "VINDHYA'S PREMIER INTERCITY CABS");
    }
  }

  function applyLanguage() {
    var dict = I18N[state.lang] || I18N.en;
    document.getElementById('btn-lang-toggle').textContent = dict.toggleBtn;
    document.getElementById('btn-explore-cabs').textContent = dict.exploreBtn;
    document.getElementById('nav-lbl-oneway').textContent = dict.nav.oneway;
    document.getElementById('nav-lbl-roundtrip').textContent = dict.nav.roundtrip;
    document.getElementById('nav-lbl-local').textContent = dict.nav.local;
    document.getElementById('nav-lbl-airport').textContent = dict.nav.airport;
    document.getElementById('sec-packages-title').textContent = dict.packagesTitle;
    document.getElementById('sec-packages-sub').textContent = dict.packagesSub;
    document.getElementById('sec-reviews-sub').textContent = (cms.brand.happyTrips || '2,500+') + ' ' + dict.reviewsSub;
    renderBottomTabs();
  }

  function switchTab(tab) {
    state.activeTab = tab;
    state.customKmOverride = null; /* Auto-recalculate fresh KM when switching One-Way <-> Round-Trip */
    renderBottomTabs();
    renderHomeForm();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderHomeForm() {
    var container = document.getElementById('booking-form-fields');
    if (!container) return;

    if (state.activeTab === 'oneway' || state.activeTab === 'roundtrip') {
      var isRT = state.activeTab === 'roundtrip';
      var estKm = getEffectiveOutstationKm();
      state.distanceKm = estKm;

      var stopsHTML = state.stops.map(function (stopVal, idx) {
        return '<div class="bg-ocean-tint border border-sky-200 rounded-2xl px-3.5 py-2 flex items-center gap-2.5">'
          + '<span class="text-cta-orange font-bold text-sm">•</span>'
          + '<div class="flex-1 min-w-0">'
          + '<label class="block text-[9px] font-bold uppercase tracking-wider text-slate-500">Stop ' + (idx + 1) + '</label>'
          + '<input data-stop-index="' + idx + '" list="city-suggestions" value="' + esc(stopVal) + '" placeholder="Enter stopover city" class="w-full bg-transparent text-xs font-bold text-slate-900 focus:outline-none"/>'
          + '</div>'
          + '<button type="button" data-remove-stop="' + idx + '" aria-label="Remove Stop" class="text-xs font-bold text-rose-500 hover:bg-rose-50 rounded-lg px-2 py-1">✕</button>'
          + '</div>';
      }).join('');

      container.innerHTML =
        '<div class="grid grid-cols-2 bg-slate-50 p-1 rounded-xl border border-slate-200">'
        + '<button type="button" data-outstation-mode="oneway" class="py-2 rounded-lg text-center transition ' + (!isRT ? 'bg-ocean-light text-white shadow-sm' : 'text-slate-700') + '">'
        + '<div class="text-xs font-extrabold">ONE WAY</div><div class="text-[9px] font-medium opacity-90">Drop-off only</div></button>'
        + '<button type="button" data-outstation-mode="roundtrip" class="py-2 rounded-lg text-center transition ' + (isRT ? 'bg-ocean-light text-white shadow-sm' : 'text-slate-700') + '">'
        + '<div class="text-xs font-extrabold">ROUND TRIP</div><div class="text-[9px] font-medium opacity-90">Return with same cab</div></button>'
        + '</div>'

        + '<div class="relative space-y-2.5">'
        + '<div class="bg-ocean-tint border border-sky-100 rounded-2xl px-3.5 py-2.5 flex items-center gap-3">'
        + '<svg class="w-5 h-5 text-ocean-light shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>'
        + '<div class="flex-1 min-w-0 pr-7"><label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500">From</label>'
        + '<input id="input-from-city" list="city-suggestions" value="' + esc(state.fromCity) + '" placeholder="Enter pickup city" class="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none"/></div></div>'

        + '<button type="button" id="btn-swap-cities" aria-label="Swap Cities" class="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-ocean-light hover:bg-ocean-soft active:scale-90 transition">'
        + '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"/></svg></button>'

        + '<div class="bg-ocean-tint border border-sky-100 rounded-2xl px-3.5 py-2.5 flex items-center gap-3">'
        + '<svg class="w-5 h-5 text-ocean-light shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>'
        + '<div class="flex-1 min-w-0 pr-7"><label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500">To</label>'
        + '<input id="input-to-city" list="city-suggestions" value="' + esc(state.toCity) + '" placeholder="Enter destination city" class="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none"/></div></div>'
        + '</div>'

        + stopsHTML

        + '<div class="flex items-center justify-between gap-2 flex-wrap">'
        + '<div class="flex items-center gap-1.5">'
        + '<button type="button" id="btn-add-stop" class="border border-ocean-light text-ocean-light hover:bg-ocean-soft text-[11px] font-bold uppercase tracking-wide px-3 py-1.5 rounded-xl transition">+ ADD A STOP</button>'
        + '<span class="bg-gradient-to-r from-fuchsia-600 to-indigo-500 text-white text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full shadow-sm">NEW</span>'
        + '</div>'
        + '<div class="inline-flex items-center gap-1.5 bg-ocean-soft text-ocean-primary border border-sky-200 text-[11px] font-extrabold px-2.5 py-1 rounded-full">'
        + '<span>' + (isRT ? 'Round Trip:' : 'Est. Distance:') + '</span>'
        + '<input id="input-est-km" type="number" min="10" max="5000" value="' + estKm + '" class="dist-edit-input" aria-label="Distance in km" />'
        + '<span>km</span>'
        + '</div>'
        + '</div>'

        + '<div class="grid ' + (isRT ? 'grid-cols-2' : 'grid-cols-1') + ' gap-2.5">'
        + '<div class="bg-ocean-tint border border-sky-100 rounded-2xl px-3 py-2.5">'
        + '<label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Trip Start</label>'
        + '<input id="input-start-date" type="date" value="' + esc(state.startDate) + '" class="w-full bg-transparent text-xs font-bold text-slate-900 focus:outline-none"/>'
        + '<input id="input-start-time" type="time" value="' + esc(state.startTime) + '" class="w-full bg-transparent text-xs font-semibold text-slate-600 mt-0.5 focus:outline-none"/>'
        + '</div>'
        + (isRT
          ? '<div class="bg-ocean-tint border border-sky-100 rounded-2xl px-3 py-2.5">'
            + '<label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Trip End</label>'
            + '<input id="input-return-date" type="date" value="' + esc(state.returnDate) + '" class="w-full bg-transparent text-xs font-bold text-slate-900 focus:outline-none"/>'
            + '<input id="input-return-time" type="time" value="' + esc(state.returnTime) + '" class="w-full bg-transparent text-xs font-semibold text-slate-600 mt-0.5 focus:outline-none"/>'
            + '</div>'
          : '')
        + '</div>';
    } else if (state.activeTab === 'local') {
      var lpkgs = cms.localPackages || [];
      container.innerHTML =
        '<div class="bg-ocean-tint border border-sky-100 rounded-2xl px-3.5 py-2.5 flex items-center gap-3">'
        + '<svg class="w-5 h-5 text-ocean-light shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>'
        + '<div class="flex-1"><label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500">City</label>'
        + '<input id="input-local-city" list="city-suggestions" value="' + esc(state.localCity) + '" class="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none"/></div></div>'

        + '<div class="bg-ocean-tint border border-sky-100 rounded-2xl px-3.5 py-2.5 flex items-center gap-3">'
        + '<svg class="w-5 h-5 text-ocean-light shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>'
        + '<div class="flex-1"><label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500">Trip Start</label>'
        + '<div class="flex gap-2 mt-0.5"><input id="input-start-date" type="date" value="' + esc(state.startDate) + '" class="bg-transparent text-xs font-bold text-slate-900 focus:outline-none"/><input id="input-start-time" type="time" value="' + esc(state.startTime) + '" class="bg-transparent text-xs font-semibold text-slate-600 focus:outline-none"/></div></div></div>'

        + '<div class="bg-ocean-tint border border-sky-100 rounded-2xl px-3.5 py-2.5 flex items-center gap-3">'
        + '<svg class="w-5 h-5 text-ocean-light shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
        + '<div class="flex-1"><label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500">Select Package</label>'
        + '<select id="input-local-pkg" class="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none mt-0.5">'
        + lpkgs.map(function (p) { return '<option value="' + esc(p.id) + '" ' + (p.id === state.localPackageId ? 'selected' : '') + '>' + esc(p.label) + '</option>'; }).join('')
        + '</select></div></div>';
    } else {
      var isPickup = state.airportMode === 'pickup';
      var airports = cms.airports || [];
      state.airportDistanceKm = calculateAirportDistance(state.airportName, state.airportAddress);
      container.innerHTML =
        '<div class="grid grid-cols-2 bg-slate-100 p-1 rounded-xl border border-slate-200">'
        + '<button type="button" data-airport-mode="pickup" class="py-2 rounded-lg text-center transition ' + (isPickup ? 'bg-ocean-light text-white shadow-sm' : 'text-slate-600') + '"><div class="text-xs font-extrabold">PICKUP</div><div class="text-[9px] font-medium opacity-90">Pickup from Airport</div></button>'
        + '<button type="button" data-airport-mode="drop" class="py-2 rounded-lg text-center transition ' + (!isPickup ? 'bg-ocean-light text-white shadow-sm' : 'text-slate-600') + '"><div class="text-xs font-extrabold">DROP</div><div class="text-[9px] font-medium opacity-90">Drop to Airport</div></button>'
        + '</div>'

        + '<div class="bg-ocean-tint border border-sky-100 rounded-2xl px-3.5 py-2.5 flex items-center gap-3">'
        + '<svg class="w-5 h-5 text-ocean-light shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>'
        + '<div class="flex-1"><label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500">Airport</label>'
        + '<select id="input-airport-name" class="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none mt-0.5">'
        + airports.map(function (a) { return '<option value="' + esc(a.name) + '" ' + (a.name === state.airportName ? 'selected' : '') + '>' + esc(a.name) + '</option>'; }).join('')
        + '</select></div></div>'

        + '<div class="bg-ocean-tint border border-sky-100 rounded-2xl px-3.5 py-2.5 flex items-center gap-3">'
        + '<svg class="w-5 h-5 text-cta-orange shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>'
        + '<div class="flex-1"><label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500">' + (isPickup ? 'Drop Address' : 'Pickup Address') + '</label>'
        + '<input id="input-airport-addr" list="city-suggestions" value="' + esc(state.airportAddress) + '" placeholder="Enter your address / city" class="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none"/></div></div>'

        + '<div class="flex items-center justify-between bg-ocean-soft border border-sky-200 rounded-xl px-3 py-2 text-[11px] font-bold text-ocean-primary">'
        + '<span>Estimated Airport Distance</span><span id="airport-dist-pill">' + state.airportDistanceKm + ' km</span></div>'

        + '<div class="bg-ocean-tint border border-sky-100 rounded-2xl px-3.5 py-2.5">'
        + '<label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Trip Start</label>'
        + '<div class="flex gap-3"><input id="input-start-date" type="date" value="' + esc(state.startDate) + '" class="bg-transparent text-xs font-bold text-slate-900 focus:outline-none"/><input id="input-start-time" type="time" value="' + esc(state.startTime) + '" class="bg-transparent text-xs font-semibold text-slate-600 focus:outline-none"/></div></div>';
    }
  }

  /* =========================================================================
     VIEW 2: RESULTS (NO /km RATE SHOWN ON CAB CARDS!)
     ========================================================================= */
  function openResultsView() {
    if ((state.activeTab === 'oneway' || state.activeTab === 'roundtrip') && (!state.fromCity.trim() || !state.toCity.trim())) {
      showToast('Please enter both pickup and destination cities.');
      return;
    }
    if (state.activeTab === 'airport' && !state.airportAddress.trim()) {
      showToast('Please enter your pickup/drop address.');
      return;
    }
    if (state.activeTab === 'airport') {
      state.airportDistanceKm = calculateAirportDistance(state.airportName, state.airportAddress);
    } else if (state.activeTab === 'oneway' || state.activeTab === 'roundtrip') {
      state.distanceKm = getEffectiveOutstationKm();
    }

    state.filterCategory = 'All';
    setView('results');
    renderResultsHeader();
    renderFilterPills();
    renderFleetList();
  }

  function renderResultsHeader() {
    var meta = getTripSummaryMeta();
    document.getElementById('res-trip-type').textContent = meta.typeLabel;
    document.getElementById('res-route-title').textContent = meta.route;
    document.getElementById('res-datetime-sub').textContent = meta.datetime;
    document.getElementById('oneway-info-banner').classList.toggle('hidden', !(state.activeTab === 'oneway' || state.activeTab === 'airport'));
  }

  function renderFilterPills() {
    var cats = ['All', 'Hatchback', 'Sedan', 'SUV', 'Premium'];
    document.getElementById('filter-pills').innerHTML = cats.map(function (c) {
      var active = state.filterCategory === c;
      return '<button type="button" data-filter="' + c + '" class="px-4 py-1.5 rounded-full text-xs font-semibold border transition shrink-0 '
        + (active ? 'bg-ocean-light border-ocean-light text-white shadow-sm' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50')
        + '">' + c + '</button>';
    }).join('');
  }

  function renderFleetList() {
    var container = document.getElementById('fleet-list');
    var fleet = cms.fleet || [];
    var filtered = fleet.filter(function (c) {
      if (state.filterCategory === 'All') return true;
      if (state.filterCategory === 'Premium') return !!c.isPremium;
      return c.category === state.filterCategory;
    });

    var sorted = filtered.map(function (car) { return { car: car, fare: calculateFare(car) }; })
      .sort(function (a, b) { return a.fare.baseFare - b.fare.baseFare; });

    container.innerHTML = sorted.map(function (entry) {
      var car = entry.car;
      var fare = entry.fare;
      var hasCarrier = !!state.carrierSelected[car.id];
      var carrierAmt = Number(car.carrier) || 149;
      var displayFare = fare.baseFare + (hasCarrier ? carrierAmt : 0);
      var strikeFare = fare.originalStrikeFare + (hasCarrier ? carrierAmt : 0);

      var tagColor = car.tag === 'Lowest Price'
        ? 'bg-amber-300 text-slate-900'
        : (car.tag === 'Premium' ? 'bg-slate-900 text-amber-300' : 'bg-ocean-primary text-white');

      return '<div class="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">'
        + '<div class="px-3.5 pt-2.5 flex items-center justify-between gap-2">'
        + '<div class="flex items-center gap-1.5">'
        + '<span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full ' + tagColor + '">' + esc(car.tag || car.category) + '</span>'
        + (car.isPremium && car.tag !== 'Premium' ? '<span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-900 text-amber-300">Premium</span>' : '')
        + '</div>'
        + '<span class="text-[10px] font-extrabold bg-emerald-700 text-white px-2 py-0.5 rounded-md">' + fare.offPercent + '% OFF</span>'
        + '</div>'

        + '<div class="p-3.5">'
        + '<div class="flex items-start justify-between gap-2">'
        + '<div class="flex items-start gap-2.5 min-w-0">'
        + '<div class="w-20 shrink-0 text-center">' + getCarVisualHTML(car)
        + '<span class="inline-block mt-1.5 text-[9px] font-semibold text-ocean-primary bg-ocean-soft px-1.5 py-0.5 rounded leading-tight">' + esc(car.fuel) + '</span></div>'
        + '<div class="min-w-0">'
        + '<h3 class="text-[15px] font-extrabold text-slate-900 leading-snug">' + esc(car.name) + '</h3>'
        + '<div class="flex items-center gap-1.5 mt-0.5 flex-wrap">'
        + '<span class="text-[11px] text-slate-500">' + esc(car.exact || 'or similar') + '</span>'
        + '<span class="text-[10px] font-bold bg-sky-50 text-ocean-primary px-1.5 py-0.5 rounded">★ ' + esc(car.rating || '4.8') + '</span>'
        + '</div>'
        + '<p class="text-xs font-bold text-slate-800 mt-1.5">' + fare.includedKms + ' kms included</p>'
        + '</div></div>'

        + '<div class="text-right shrink-0">'
        + '<div class="text-[11px] font-semibold text-slate-400 line-through leading-none">₹' + strikeFare.toLocaleString('en-IN') + '</div>'
        + '<div class="text-lg font-extrabold text-ocean-light leading-tight mt-0.5">₹' + displayFare.toLocaleString('en-IN') + '</div>'
        + '<div class="text-[10px] font-medium text-slate-500 mt-0.5 whitespace-nowrap">+ ₹' + fare.taxesAndCharges.toLocaleString('en-IN') + ' (Taxes &amp; Charges)</div>'
        + '</div></div>'

        + '<div class="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">'
        + '<div class="flex items-center gap-3 text-[11px] font-semibold text-slate-600">'
        + '<span>👤 ' + esc(car.seats) + '</span><span>🧳 ' + esc(car.bags) + '</span><span>❄️ AC</span>'
        + '</div>'
        + '<button type="button" data-select-cab="' + esc(car.id) + '" class="shrink-0 bg-cta-orange hover:bg-cta-hover active:scale-95 text-white text-xs font-bold uppercase tracking-wide px-4 py-2.5 rounded-xl shadow-sm transition">SELECT CAB</button>'
        + '</div></div>'

        + '<label class="border-t border-slate-100 bg-slate-50/70 px-3.5 py-2 flex items-center justify-between cursor-pointer select-none">'
        + '<span class="text-[11px] font-semibold text-slate-700">✨ Cab with Luggage Carrier @ ₹' + carrierAmt + '</span>'
        + '<input type="checkbox" data-carrier-toggle="' + esc(car.id) + '" ' + (hasCarrier ? 'checked' : '') + ' class="w-4 h-4 accent-ocean-primary rounded cursor-pointer"/>'
        + '</label></div>';
    }).join('');
  }

  /* =========================================================================
     VIEW 3: CHECKOUT, FARE BREAKUP & PHONEPE UPI CONFIRMATION
     ========================================================================= */
  function findCar(id) {
    var fl = cms.fleet || [];
    for (var i = 0; i < fl.length; i++) if (fl[i].id === id) return fl[i];
    return fl[0];
  }

  function openCheckoutView(carId) {
    var car = findCar(carId);
    if (!car) return;
    state.selectedCarId = car.id;
    state.paymentOption = 'partial';
    setView('checkout');

    document.getElementById('cust-name').value = state.user.name === 'Safar Traveler' ? '' : (state.user.name || '');
    document.getElementById('cust-phone').value = state.user.phone || '';
    document.getElementById('promo-input').value = state.promoCode || '';

    if (state.activeTab === 'local') {
      document.getElementById('cust-pickup').value = state.localCity;
      document.getElementById('cust-drop').value = state.localCity;
    } else if (state.activeTab === 'airport') {
      var isPickup = state.airportMode === 'pickup';
      document.getElementById('cust-pickup').value = isPickup ? state.airportName : state.airportAddress;
      document.getElementById('cust-drop').value = isPickup ? state.airportAddress : state.airportName;
    } else {
      document.getElementById('cust-pickup').value = state.fromCity;
      document.getElementById('cust-drop').value = state.toCity;
    }

    updateCheckoutUI();
  }

  function updateCheckoutUI() {
    var car = findCar(state.selectedCarId);
    if (!car) return;
    var ct = cms.contact || {};
    var meta = getTripSummaryMeta();
    var t = computeCheckoutTotals(car);

    document.getElementById('chk-header-route').textContent = meta.route.replace(' - ', ' → ');
    document.getElementById('chk-header-sub').textContent = meta.datetime + ' • ' + meta.typeLabel;
    document.getElementById('chk-car-visual').innerHTML = getCarVisualHTML(car);
    document.getElementById('chk-car-name').textContent = car.name;
    document.getElementById('chk-car-sub').textContent = (car.exact || 'or similar') + ' • ' + car.category + (car.isPremium ? ' / Premium' : '');
    document.getElementById('chk-car-fuel').textContent = car.fuel;
    document.getElementById('chk-base-fare').textContent = '₹' + (t.fare.baseFare + t.carrierFee).toLocaleString('en-IN');
    document.getElementById('chk-taxes-line').textContent = '+ ₹' + t.fare.taxesAndCharges.toLocaleString('en-IN') + ' (Taxes & Charges)';
    document.getElementById('chk-seats').textContent = '👤 ' + car.seats;
    document.getElementById('chk-bags').textContent = '🧳 ' + car.bags;
    document.getElementById('chk-kms-pill').textContent = '🛣️ ' + t.fare.includedKms + ' kms';
    document.getElementById('chk-pickup-drop-lbl').textContent = state.activeTab === 'roundtrip' ? 'Pickup, return & drop' : '1 pickup, 1 drop';

    /* Quick Promo Chips in Checkout */
    var chipsWrap = document.getElementById('checkout-promo-chips');
    if (chipsWrap) {
      chipsWrap.innerHTML = (cms.promos || []).map(function (p) {
        var act = state.promoCode === (p.code || '').toUpperCase();
        return '<button type="button" data-chk-promo="' + esc(p.code) + '" class="text-[10px] font-extrabold px-2.5 py-1 rounded-lg border transition '
          + (act ? 'bg-ocean-primary text-white border-ocean-primary' : 'bg-ocean-soft text-ocean-primary border-sky-200') + '">'
          + esc(p.code) + ' • ' + esc(p.label || '') + '</button>';
      }).join('');
    }

    ['zero', 'partial', 'full'].forEach(function (opt) {
      var el = document.getElementById('pay-opt-' + opt);
      if (!el) return;
      el.className = opt === state.paymentOption
        ? 'col-span-3 rounded-xl border-2 border-ocean-light bg-ocean-soft/75 p-1.5 text-center flex flex-col justify-center relative transition'
        : 'col-span-3 rounded-xl border border-slate-200 bg-white p-1.5 text-center flex flex-col justify-center relative transition';
    });

    document.getElementById('pay-badge-partial').textContent = 'Save ₹' + t.prepayDisc;
    document.getElementById('pay-badge-full').textContent = 'Save ₹' + t.prepayDisc;
    document.getElementById('pay-val-partial').textContent = '₹' + t.prepay25.toLocaleString('en-IN');
    document.getElementById('pay-val-full').textContent = '₹' + t.prepayTotal.toLocaleString('en-IN');

    var savingsPill = document.getElementById('chk-savings-pill');
    if (t.totalSavings > 0) {
      savingsPill.classList.remove('hidden');
      document.getElementById('chk-savings-text').textContent = '🎉 You saved ₹' + t.totalSavings.toLocaleString('en-IN') + ' on this booking';
    } else {
      savingsPill.classList.add('hidden');
    }

    if (state.paymentOption === 'zero') {
      document.getElementById('chk-reserve-note').textContent = 'Book at ₹0 now, pay ₹' + t.grandTotal.toLocaleString('en-IN') + ' to the driver';
      document.getElementById('cta-pay-label').textContent = 'BOOK NOW';
      document.getElementById('cta-pay-amount').textContent = 'AT ₹0';
    } else if (state.paymentOption === 'partial') {
      document.getElementById('chk-reserve-note').textContent = 'Pay ₹' + t.partialAmount.toLocaleString('en-IN') + ' now to reserve, rest ₹' + t.remainingAmount.toLocaleString('en-IN') + ' to the driver';
      document.getElementById('cta-pay-label').textContent = 'PAY NOW';
      document.getElementById('cta-pay-amount').textContent = '₹' + t.partialAmount.toLocaleString('en-IN');
    } else {
      document.getElementById('chk-reserve-note').textContent = 'Pay full ₹' + t.grandTotal.toLocaleString('en-IN') + ' now — zero balance to driver';
      document.getElementById('cta-pay-label').textContent = 'PAY NOW';
      document.getElementById('cta-pay-amount').textContent = '₹' + t.grandTotal.toLocaleString('en-IN');
    }

    /* Fare Breakup Sheet */
    document.getElementById('fb-base-fare').textContent = '₹' + t.fare.baseFare.toLocaleString('en-IN');
    document.getElementById('fb-state-tax').textContent = t.fare.isOneWayLike ? 'Included' : 'Extra as actual';
    document.getElementById('fb-toll').textContent = t.fare.isOneWayLike ? 'Included' : 'Extra as actual';
    document.getElementById('fb-kms-label').textContent = t.fare.includedKms + ' kms';
    document.getElementById('fb-carrier-row').classList.toggle('hidden', !t.hasCarrier);
    document.getElementById('fb-carrier-val').textContent = '₹' + t.carrierFee;
    document.getElementById('fb-taxes-total').textContent = '₹' + t.fare.taxesAndCharges.toLocaleString('en-IN');
    document.getElementById('fb-driver-allow').textContent = '₹' + t.fare.driverAllowance.toLocaleString('en-IN');
    document.getElementById('fb-gst-label').textContent = 'GST (' + t.fare.gstPct + '%)';
    document.getElementById('fb-gst').textContent = '₹' + t.fare.gst.toLocaleString('en-IN');
    document.getElementById('fb-instant-row').classList.toggle('hidden', t.instantDiscount === 0);
    document.getElementById('fb-instant-val').textContent = '- ₹' + t.instantDiscount;
    document.getElementById('fb-promo-row').classList.toggle('hidden', t.promo.amount === 0);
    document.getElementById('fb-promo-label').textContent = t.promo.label;
    document.getElementById('fb-promo-val').textContent = '- ₹' + t.promo.amount;
    document.getElementById('fb-savings-section').classList.toggle('hidden', t.totalSavings === 0);
    document.getElementById('fb-grand-total').textContent = '₹' + t.grandTotal.toLocaleString('en-IN');
    document.getElementById('fb-extra-km').textContent = '₹' + car.rtRate + '/km';
    document.getElementById('fb-extra-hr').textContent = '₹' + (state.activeTab === 'local' ? (ct.extraHourLocal || 200) : (ct.extraHourOutstation || 150)) + '/hr';
    document.getElementById('fb-night-allow').textContent = '₹' + (ct.nightAllowance || 300) + '/night';
  }

  function refreshWhatsAppLink() {
    var ct = cms.contact || {};
    var waNum = String(ct.whatsapp || '919630115035').replace(/\D/g, '');
    var utrEl = document.getElementById('conf-utr-input');
    var utr = utrEl ? utrEl.value.trim() : '';
    var finalMsg = utr ? (state.lastWaBaseMsg + '\n*UPI UTR / Ref No.:* ' + utr) : state.lastWaBaseMsg;
    document.getElementById('btn-whatsapp-link').href = 'https://wa.me/' + waNum + '?text=' + encodeURIComponent(finalMsg);
  }

  function renderUpiQR(upiUri) {
    var box = document.getElementById('conf-upi-qr-box');
    if (!box) return;
    box.innerHTML = '';
    try {
      if (typeof window.QRCode === 'function') {
        new window.QRCode(box, { text: upiUri, width: 156, height: 156, colorDark: '#0f172a', colorLight: '#ffffff', correctLevel: window.QRCode.CorrectLevel.M });
        return;
      }
    } catch (e) {}
    var img = document.createElement('img');
    img.src = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=6&data=' + encodeURIComponent(upiUri);
    img.alt = 'UPI QR';
    img.className = 'w-full h-full object-contain';
    box.appendChild(img);
  }

  function downloadUpiQR() {
    var ct = cms.contact || {};
    var box = document.getElementById('conf-upi-qr-box');
    var qrCanvas = box ? box.querySelector('canvas') : null;
    var qrImg = box ? box.querySelector('img') : null;
    var out = document.createElement('canvas');
    out.width = 420; out.height = 540;
    var ctx = out.getContext('2d');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 420, 540);
    ctx.fillStyle = '#5f259f'; ctx.font = '900 28px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('PhonePe', 210, 52);
    ctx.fillStyle = '#f37021'; ctx.fillRect(45, 70, 330, 44);
    ctx.fillStyle = '#ffffff'; ctx.font = '800 17px Inter, sans-serif'; ctx.fillText(ct.upiName || 'AKS LIFESTYLE & SERVICES', 210, 98);
    if (qrCanvas) ctx.drawImage(qrCanvas, 85, 134, 250, 250);
    else if (qrImg && qrImg.complete) { try { ctx.drawImage(qrImg, 85, 134, 250, 250); } catch (e) {} }
    ctx.fillStyle = '#0f172a'; ctx.font = '900 24px Inter, sans-serif'; ctx.fillText('Pay ₹' + Number(state.lastPayNowAmount || 0).toLocaleString('en-IN'), 210, 428);
    ctx.fillStyle = '#334155'; ctx.font = '700 15px Inter, sans-serif'; ctx.fillText('UPI ID: ' + (ct.upiId || 'Q149182012@ybl'), 210, 460);
    ctx.fillStyle = '#64748b'; ctx.font = '600 13px Inter, sans-serif'; ctx.fillText('Safar – Car Rentals & Taxi', 210, 492);
    var link = document.createElement('a');
    link.download = 'Safar-UPI-QR-' + (state.lastPayNowAmount || 'Pay') + '.png';
    link.href = out.toDataURL('image/png');
    document.body.appendChild(link); link.click(); document.body.removeChild(link);
    showToast('QR saved! PhonePe/GPay mein Scan from Gallery karein.');
  }

  function downloadBookingSlip() {
    var b = state.lastBooking;
    if (!b) { showToast('No active booking found.'); return; }
    var ct = cms.contact || {};
    var canvas = document.createElement('canvas');
    canvas.width = 760; canvas.height = 960;
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#f1f5f9'; ctx.fillRect(0, 0, 760, 960);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(36, 36, 688, 888);
    var grad = ctx.createLinearGradient(36, 36, 724, 190);
    grad.addColorStop(0, '#003e63'); grad.addColorStop(1, '#0d8abc');
    ctx.fillStyle = grad; ctx.fillRect(36, 36, 688, 165);
    ctx.fillStyle = '#fde047'; ctx.font = 'bold 16px Inter, sans-serif'; ctx.fillText('OFFICIAL BOOKING SLIP • E-TICKET', 68, 82);
    ctx.fillStyle = '#ffffff'; ctx.font = '900 34px Inter, sans-serif'; ctx.fillText('SAFAR – Car Rentals & Taxi', 68, 126);
    ctx.fillStyle = '#e0f2fe'; ctx.font = '600 16px Inter, sans-serif'; ctx.fillText('AKS Lifestyle & Services • An AKS Empire Venture', 68, 160);
    ctx.fillStyle = '#ecfdf5'; ctx.fillRect(68, 224, 624, 58);
    ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2; ctx.strokeRect(68, 224, 624, 58);
    ctx.fillStyle = '#047857'; ctx.font = 'bold 20px Inter, sans-serif'; ctx.fillText('BOOKING ID: ' + b.id, 90, 260);
    ctx.fillStyle = '#059669'; ctx.font = 'bold 16px Inter, sans-serif'; ctx.fillText('STATUS: CONFIRMED ✓', 485, 260);

    var rows = [
      ['Passenger Name', b.customer],
      ['Mobile Number', '+91 ' + b.phone],
      ['Trip Type', b.tripType],
      ['Pickup', b.pickup],
      ['Drop', b.drop],
      ['Date & Time', b.datetime],
      ['Vehicle', b.car + ' (' + b.kms + ' kms incl.)'],
      ['Payment Option', b.payModeLabel]
    ];
    var y = 328;
    rows.forEach(function (pair) {
      ctx.fillStyle = '#64748b'; ctx.font = '600 16px Inter, sans-serif'; ctx.fillText(pair[0], 68, y);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 18px Inter, sans-serif'; ctx.fillText(String(pair[1] || '').slice(0, 40), 265, y);
      ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(68, y + 16); ctx.lineTo(692, y + 16); ctx.stroke();
      y += 50;
    });
    ctx.fillStyle = '#f0f8fd'; ctx.fillRect(68, y + 8, 624, 72);
    ctx.fillStyle = '#003e63'; ctx.font = 'bold 20px Inter, sans-serif'; ctx.fillText('TOTAL ESTIMATED FARE', 90, y + 52);
    ctx.fillStyle = '#f37021'; ctx.font = '900 30px Inter, sans-serif'; ctx.fillText('₹' + Number(b.total).toLocaleString('en-IN'), 520, y + 54);
    ctx.fillStyle = '#475569'; ctx.font = '600 14px Inter, sans-serif';
    ctx.fillText('• Cab & driver details will be shared 1 hour before pickup.', 68, 845);
    ctx.fillText('• 24×7 Support Helpline: ' + (ct.phoneDisplay || '+91 9630115035') + ' | ' + (ct.office || 'Govindgarh, Rewa (M.P.)'), 68, 872);

    var link = document.createElement('a');
    link.download = 'Safar-Ticket-' + b.id + '.png';
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link); link.click(); document.body.removeChild(link);
    showToast('Booking Slip downloaded!');
  }

  function handleConfirmBooking() {
    var name = (document.getElementById('cust-name').value || '').trim();
    var phone = (document.getElementById('cust-phone').value || '').replace(/\D/g, '');
    var email = (document.getElementById('cust-email').value || '').trim();
    var pickup = (document.getElementById('cust-pickup').value || '').trim();
    var drop = (document.getElementById('cust-drop').value || '').trim();
    var altEmail = (document.getElementById('cust-alt-email').value || '').trim();
    var gstNo = (document.getElementById('cust-gst').value || '').trim();
    var company = (document.getElementById('cust-company').value || '').trim();

    if (!name) { showToast('Please enter your Full Name.'); document.getElementById('cust-name').focus(); return; }
    if (phone.length !== 10) { showToast('Please enter a valid 10-digit Mobile Number.'); document.getElementById('cust-phone').focus(); return; }

    var car = findCar(state.selectedCarId);
    if (!car) return;
    var ct = cms.contact || {};
    var meta = getTripSummaryMeta();
    var t = computeCheckoutTotals(car);
    var bookingId = 'SFR' + Date.now().toString().slice(-6);

    var payModeLabel = state.paymentOption === 'zero'
      ? ('Book at ₹0 (Pay ₹' + t.grandTotal + ' to Driver)')
      : (state.paymentOption === 'partial'
        ? ('Pay 25% Now (₹' + t.partialAmount + ') | Balance ₹' + t.remainingAmount + ' to Driver')
        : ('Pay 100% Full (₹' + t.grandTotal + ')'));

    state.user = { name: name, phone: phone };
    safeStorageSet('safar_user', state.user);

    state.bookings.unshift({
      id: bookingId, car: car.name, tripType: meta.typeLabel,
      route: (pickup || state.fromCity) + ' → ' + (drop || state.toCity),
      datetime: meta.datetime, total: t.grandTotal
    });
    safeStorageSet('safar_bookings', state.bookings);

    state.lastWaBaseMsg = [
      '*SAFAR – Car Rentals & Taxi*',
      '_(AKS Lifestyle & Services | AKS Empire)_',
      '---------------------------',
      '*Booking ID:* ' + bookingId,
      '*Customer:* ' + name,
      '*Phone:* +91 ' + phone,
      email ? ('*Email:* ' + email) : null,
      altEmail ? ('*Alt Email:* ' + altEmail) : null,
      gstNo ? ('*GSTIN:* ' + gstNo + (company ? ' (' + company + ')' : '')) : null,
      '*Trip Type:* ' + meta.typeLabel,
      '*Pickup:* ' + (pickup || state.fromCity),
      '*Drop:* ' + (drop || state.toCity),
      '*Date & Time:* ' + meta.datetime,
      '*Vehicle:* ' + car.name + ' (' + t.fare.includedKms + ' kms incl.)',
      '*Base Fare:* ₹' + t.fare.baseFare,
      '*Taxes & Charges:* ₹' + t.fare.taxesAndCharges,
      t.hasCarrier ? ('*Luggage Carrier:* ₹' + t.carrierFee) : null,
      t.instantDiscount > 0 ? ('*Instant Discount:* -₹' + t.instantDiscount) : null,
      t.promo.amount > 0 ? ('*' + t.promo.label + ':* -₹' + t.promo.amount) : null,
      '*Total Fare:* ₹' + t.grandTotal,
      '*Payment Option:* ' + payModeLabel
    ].filter(Boolean).join('\n');

    state.lastBooking = {
      id: bookingId, customer: name, phone: phone, tripType: meta.typeLabel,
      pickup: pickup || state.fromCity, drop: drop || state.toCity,
      datetime: meta.datetime, car: car.name, kms: t.fare.includedKms, total: t.grandTotal, payModeLabel: payModeLabel
    };

    var utrInput = document.getElementById('conf-utr-input');
    if (utrInput) utrInput.value = '';

    var upiBox = document.getElementById('conf-upi-box');
    var balRow = document.getElementById('conf-balance-row');
    var upiId = (ct.upiId || 'Q149182012@ybl').trim();
    var upiName = (ct.upiName || 'AKS LIFESTYLE & SERVICES').trim();

    if ((state.paymentOption === 'partial' || state.paymentOption === 'full') && upiId) {
      var payNow = state.paymentOption === 'partial' ? t.partialAmount : t.grandTotal;
      var balance = state.paymentOption === 'partial' ? t.remainingAmount : 0;
      state.lastPayNowAmount = payNow;
      var qp = 'pa=' + encodeURIComponent(upiId) + '&pn=' + encodeURIComponent(upiName) + '&am=' + payNow + '&cu=INR&tn=' + encodeURIComponent('Safar ' + bookingId);
      var upiUri = 'upi://pay?' + qp;
      state.lastUpiUri = upiUri;

      document.getElementById('conf-merchant-name').textContent = upiName;
      document.getElementById('conf-upi-id-txt').textContent = upiId;
      document.getElementById('conf-upi-amount').textContent = '₹' + payNow.toLocaleString('en-IN');
      document.getElementById('btn-upi-pay-text').textContent = 'Open UPI App & Pay ₹' + payNow.toLocaleString('en-IN');
      renderUpiQR(upiUri);

      document.getElementById('btn-upi-pay').href = upiUri;
      document.getElementById('btn-upi-phonepe').href = 'phonepe://pay?' + qp;
      document.getElementById('btn-upi-gpay').href = 'tez://upi/pay?' + qp;
      document.getElementById('btn-upi-paytm').href = 'paytmmp://pay?' + qp;

      balRow.classList.toggle('hidden', balance <= 0);
      if (balance > 0) document.getElementById('conf-balance-amt').textContent = '₹' + balance.toLocaleString('en-IN');
      upiBox.classList.remove('hidden');
    } else {
      state.lastPayNowAmount = 0;
      state.lastUpiUri = '';
      upiBox.classList.add('hidden');
      balRow.classList.remove('hidden');
      document.getElementById('conf-balance-amt').textContent = '₹' + t.grandTotal.toLocaleString('en-IN');
    }

    document.getElementById('conf-booking-id').textContent = 'Booking ID: ' + bookingId;
    document.getElementById('conf-car').textContent = car.name;
    document.getElementById('conf-route').textContent = (pickup || state.fromCity) + ' → ' + (drop || state.toCity);
    document.getElementById('conf-datetime').textContent = meta.datetime;
    document.getElementById('conf-total').textContent = '₹' + t.grandTotal.toLocaleString('en-IN');
    refreshWhatsAppLink();
    document.getElementById('confirm-modal').classList.remove('hidden');
  }

  function renderAccountInfo() {
    document.getElementById('acc-display-name').textContent = state.user.name || 'Safar Traveler';
    document.getElementById('acc-display-phone').textContent = state.user.phone ? ('+91 ' + state.user.phone) : 'Your Mobile Number';
    document.getElementById('edit-user-name').value = state.user.name || '';
    document.getElementById('edit-user-phone').value = state.user.phone || '';

    var bContainer = document.getElementById('acc-section-bookings');
    if (!state.bookings.length) {
      bContainer.innerHTML = '<p class="text-xs text-slate-500 text-center py-2">No bookings yet. Explore cabs to book your first Safar ride!</p>';
    } else {
      bContainer.innerHTML = state.bookings.map(function (b) {
        return '<div class="bg-white border border-slate-200 rounded-xl p-2.5 text-xs">'
          + '<div class="flex justify-between font-bold text-slate-900"><span>' + esc(b.car) + ' • ' + esc(b.tripType) + '</span><span class="text-ocean-primary">₹' + Number(b.total).toLocaleString('en-IN') + '</span></div>'
          + '<p class="text-slate-600 mt-0.5">' + esc(b.route) + '</p>'
          + '<p class="text-[10px] text-slate-400 mt-0.5">' + esc(b.datetime) + ' • ID: ' + esc(b.id) + '</p></div>';
      }).join('');
    }
  }

  /* =========================================================================
     CMS LOADER (localStorage -> safar-data.json -> Firebase live cloud)
     ========================================================================= */
  function loadCmsData() {
    var localObj = null;
    try {
      var raw = localStorage.getItem(CMS_STORAGE_KEY);
      if (raw) { localObj = mergeCms(JSON.parse(raw)); cms = localObj; }
    } catch (e) {}

    applyLanguage();
    renderHomeForm();
    renderHomeDynamicSections();

    if (hasFirebase()) {
      try {
        if (!firebase.apps.length) firebase.initializeApp(window.SAFAR_FIREBASE_CONFIG);
        firebase.firestore().collection('siteContent').doc('safar').get().then(function (doc) {
          if (doc.exists) {
            cms = mergeCms(doc.data());
            try { localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(cms)); } catch (e) {}
            applyLanguage(); renderHomeForm(); renderHomeDynamicSections();
          }
        }).catch(function () {});
      } catch (e) {}
    } else if (typeof fetch === 'function') {
      fetch('safar-data.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j) return;
          var lts = localObj && localObj.updatedAt ? Number(localObj.updatedAt) : 0;
          var fts = j.updatedAt ? Number(j.updatedAt) : 0;
          if (!localObj || fts >= lts) {
            cms = mergeCms(j);
            applyLanguage(); renderHomeForm(); renderHomeDynamicSections();
          }
        }).catch(function () {});
    }
  }

  /* =========================================================================
     EVENT BINDINGS
     ========================================================================= */
  function bindEvents() {
    document.getElementById('btn-lang-toggle').addEventListener('click', function () {
      state.lang = state.lang === 'en' ? 'hi' : 'en';
      safeStorageSet('safar_lang', state.lang);
      applyLanguage();
      showToast(state.lang === 'hi' ? 'भाषा हिंदी में बदल गई है' : 'Language switched to English');
    });

    document.getElementById('bottom-nav').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-tab]');
      if (btn) switchTab(btn.dataset.tab);
    });

    var formFields = document.getElementById('booking-form-fields');
    formFields.addEventListener('click', function (e) {
      var outBtn = e.target.closest('[data-outstation-mode]');
      if (outBtn) { switchTab(outBtn.dataset.outstationMode); return; }

      var airBtn = e.target.closest('[data-airport-mode]');
      if (airBtn) { state.airportMode = airBtn.dataset.airportMode; renderHomeForm(); return; }

      if (e.target.closest('#btn-swap-cities')) {
        var tmp = state.fromCity; state.fromCity = state.toCity; state.toCity = tmp;
        state.customKmOverride = null;
        renderHomeForm();
        return;
      }
      if (e.target.closest('#btn-add-stop')) {
        if (state.stops.length < 3) { state.stops.push(''); state.customKmOverride = null; renderHomeForm(); }
        else showToast('Maximum 3 stops allowed.');
        return;
      }
      var remBtn = e.target.closest('[data-remove-stop]');
      if (remBtn) {
        state.stops.splice(Number(remBtn.dataset.removeStop), 1);
        state.customKmOverride = null;
        renderHomeForm();
      }
    });

    /* Handle BOTH input & change so Round-Trip KM ALWAYS auto-updates on datalist pick or typing! */
    function handleCityOrDateUpdate(e) {
      var id = e.target.id;
      var val = e.target.value;
      if (id === 'input-from-city' || id === 'input-to-city') {
        if (id === 'input-from-city') state.fromCity = val;
        else state.toCity = val;
        state.customKmOverride = null;
        syncOutstationDistanceUI();
      } else if (id === 'input-est-km') {
        var num = Number(val);
        if (num >= 10) { state.customKmOverride = num; state.distanceKm = num; }
      } else if (e.target.hasAttribute('data-stop-index')) {
        state.stops[Number(e.target.dataset.stopIndex)] = val;
        state.customKmOverride = null;
        syncOutstationDistanceUI();
      } else if (id === 'input-start-date') {
        state.startDate = val;
        if (state.activeTab === 'roundtrip') { state.customKmOverride = null; syncOutstationDistanceUI(); }
      } else if (id === 'input-start-time') {
        state.startTime = val;
        if (state.activeTab === 'roundtrip') { state.customKmOverride = null; syncOutstationDistanceUI(); }
      } else if (id === 'input-return-date') {
        state.returnDate = val;
        if (state.activeTab === 'roundtrip') { state.customKmOverride = null; syncOutstationDistanceUI(); }
      } else if (id === 'input-return-time') {
        state.returnTime = val;
        if (state.activeTab === 'roundtrip') { state.customKmOverride = null; syncOutstationDistanceUI(); }
      } else if (id === 'input-local-city') {
        state.localCity = val;
      } else if (id === 'input-local-pkg') {
        state.localPackageId = val;
      } else if (id === 'input-airport-name' || id === 'input-airport-addr') {
        if (id === 'input-airport-name') state.airportName = val;
        else state.airportAddress = val;
        state.airportDistanceKm = calculateAirportDistance(state.airportName, state.airportAddress);
        var pill = document.getElementById('airport-dist-pill');
        if (pill) pill.textContent = state.airportDistanceKm + ' km';
      }
    }
    formFields.addEventListener('input', handleCityOrDateUpdate);
    formFields.addEventListener('change', handleCityOrDateUpdate);

    document.getElementById('btn-explore-cabs').addEventListener('click', openResultsView);

    /* Home Delegated Clicks (works on original AND cloned auto-slider cards!) */
    document.getElementById('view-home').addEventListener('click', function (e) {
      var termsBtn = e.target.closest('[data-open-terms]');
      if (termsBtn) { document.getElementById('terms-modal').classList.remove('hidden'); return; }

      var promoEl = e.target.closest('[data-apply-promo]');
      if (promoEl) {
        var code = promoEl.dataset.applyPromo;
        state.promoCode = code;
        showToast('Code ' + code + ' applied for checkout!');
        return;
      }

      var pkgCard = e.target.closest('[data-pkg-idx]');
      if (pkgCard) {
        var pkg = (cms.packages || [])[Number(pkgCard.dataset.pkgIdx)];
        if (!pkg) return;
        state.activeTab = pkg.tripMode || 'roundtrip';
        state.fromCity = pkg.from || 'Rewa, Madhya Pradesh';
        state.toCity = pkg.to || pkg.title;
        state.customKmOverride = pkg.tripMode === 'oneway' ? (Number(pkg.owKm) || 89) : (Number(pkg.rtKm) || 179);
        renderBottomTabs();
        renderHomeForm();
        openResultsView();
        showToast('Tour Package: ' + pkg.title);
        return;
      }

      if (e.target.closest('#btn-wedding-inquiry')) {
        var waNum = String((cms.contact && cms.contact.whatsapp) || '919630115035').replace(/\D/g, '');
        var wedMsg = (cms.wedding && cms.wedding.waMessage) || 'Namaste! Mujhe Wedding / VIP car book karni hai.';
        window.open('https://wa.me/' + waNum + '?text=' + encodeURIComponent(wedMsg), '_blank', 'noopener');
      }
    });

    /* Terms Modal */
    var termsModal = document.getElementById('terms-modal');
    document.getElementById('btn-close-terms').addEventListener('click', function () { termsModal.classList.add('hidden'); });
    termsModal.addEventListener('click', function (e) { if (e.target === termsModal) termsModal.classList.add('hidden'); });
    document.getElementById('btn-apply-terms-promo').addEventListener('click', function () {
      state.promoCode = 'SAFAR10'; termsModal.classList.add('hidden'); showToast('Code SAFAR10 saved for checkout!');
    });

    /* Results View */
    document.getElementById('btn-results-back').addEventListener('click', function () { setView('home'); });
    document.getElementById('btn-modify-booking').addEventListener('click', function () { setView('home'); });
    document.getElementById('filter-pills').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-filter]');
      if (btn) { state.filterCategory = btn.dataset.filter; renderFilterPills(); renderFleetList(); }
    });

    var fleetList = document.getElementById('fleet-list');
    fleetList.addEventListener('click', function (e) {
      var selectBtn = e.target.closest('[data-select-cab]');
      if (selectBtn) openCheckoutView(selectBtn.dataset.selectCab);
    });
    fleetList.addEventListener('change', function (e) {
      var cb = e.target.closest('[data-carrier-toggle]');
      if (cb) { state.carrierSelected[cb.dataset.carrierToggle] = cb.checked; renderFleetList(); }
    });

    /* Checkout View */
    document.getElementById('btn-checkout-back').addEventListener('click', function () { setView('results'); });
    document.getElementById('btn-toggle-alt-email').addEventListener('click', function () { document.getElementById('wrap-alt-email').classList.toggle('hidden'); });
    document.getElementById('btn-toggle-gst').addEventListener('click', function () { document.getElementById('wrap-gst').classList.toggle('hidden'); });

    document.getElementById('btn-apply-promo').addEventListener('click', function () {
      var code = (document.getElementById('promo-input').value || '').trim().toUpperCase();
      var valid = (cms.promos || []).some(function (p) { return (p.code || '').toUpperCase() === code; });
      if (valid) { state.promoCode = code; updateCheckoutUI(); showToast('Promo ' + code + ' applied!'); }
      else { state.promoCode = ''; updateCheckoutUI(); showToast('Invalid promo code.'); }
    });

    document.getElementById('view-checkout').addEventListener('click', function (e) {
      var chip = e.target.closest('[data-chk-promo]');
      if (chip) {
        state.promoCode = chip.dataset.chkPromo.toUpperCase();
        document.getElementById('promo-input').value = state.promoCode;
        updateCheckoutUI();
        showToast('Promo ' + state.promoCode + ' applied!');
        return;
      }
      var payBtn = e.target.closest('[data-pay-opt]');
      if (payBtn) { state.paymentOption = payBtn.dataset.payOpt; updateCheckoutUI(); return; }
      if (e.target.closest('[data-open-breakup]')) { updateCheckoutUI(); document.getElementById('fare-breakup-modal').classList.remove('hidden'); }
    });

    var breakupModal = document.getElementById('fare-breakup-modal');
    document.getElementById('btn-close-breakup').addEventListener('click', function () { breakupModal.classList.add('hidden'); });
    breakupModal.addEventListener('click', function (e) { if (e.target === breakupModal) breakupModal.classList.add('hidden'); });

    document.getElementById('btn-confirm-booking').addEventListener('click', handleConfirmBooking);
    document.getElementById('btn-save-qr').addEventListener('click', downloadUpiQR);
    document.getElementById('btn-copy-upi').addEventListener('click', function () {
      var id = (cms.contact && cms.contact.upiId) || 'Q149182012@ybl';
      copyTextSafe(id, 'UPI ID copied: ' + id);
    });
    document.getElementById('btn-copy-amt').addEventListener('click', function () {
      copyTextSafe(String(state.lastPayNowAmount), 'Amount copied: ₹' + state.lastPayNowAmount);
    });
    document.getElementById('conf-utr-input').addEventListener('input', refreshWhatsAppLink);
    document.getElementById('btn-download-slip').addEventListener('click', downloadBookingSlip);
    document.getElementById('btn-close-confirm').addEventListener('click', function () {
      document.getElementById('confirm-modal').classList.add('hidden');
      setView('home');
    });

    /* Account View */
    document.getElementById('btn-open-account').addEventListener('click', function () { renderAccountInfo(); setView('account'); });
    document.getElementById('btn-account-back').addEventListener('click', function () { setView('home'); });
    document.getElementById('view-account').addEventListener('click', function (e) {
      var toggleBtn = e.target.closest('[data-acc-toggle]');
      if (toggleBtn) {
        var sec = document.getElementById('acc-section-' + toggleBtn.dataset.accToggle);
        if (sec) sec.classList.toggle('hidden');
        return;
      }
      var rtBtn = e.target.closest('[data-roadtrip]');
      if (rtBtn) {
        var parts = rtBtn.dataset.roadtrip.split('|');
        state.activeTab = 'oneway';
        state.fromCity = parts[0];
        state.toCity = parts[1];
        state.customKmOverride = null;
        renderBottomTabs();
        renderHomeForm();
        openResultsView();
      }
    });

    document.getElementById('btn-save-profile').addEventListener('click', function () {
      var name = document.getElementById('edit-user-name').value.trim() || 'Safar Traveler';
      var phone = document.getElementById('edit-user-phone').value.replace(/\D/g, '');
      state.user = { name: name, phone: phone };
      safeStorageSet('safar_user', state.user);
      renderAccountInfo();
      showToast('Account details updated!');
    });
  }

  function initApp() {
    bindEvents();
    loadCmsData();
    setView('home');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
  else initApp();
})();
