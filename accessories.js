/* ============================================================
   ASME GADGETS — Accessories Page JavaScript (js/accessories.js)
   Features:
     1. Accessories data (product catalogue)
     2. Render accessory cards
     3. Category tab filtering
     4. WhatsApp order link generator
   ============================================================ */

/* ==============================================================
   1. ACCESSORIES DATA
   Add or edit items here. Each item has:
     category — must match a tab's data-cat value
     stock     — 'in-stock' or 'limited'
   ============================================================== */
var accessories = [

  /* ---- Chargers & Cables ---- */
  { id:1,  category:'chargers', brand:'Apple',  image:'../images/Apple20W.png', emoji:'🔌', name:'Apple 20W USB-C Fast Charger',       desc:'Original Apple fast charger block. Charges iPhone 8 and above.', price:12000,  stock:'in-stock' },
  { id:2,  category:'chargers', brand:'Anker', image:'../images/Anker65W.png',  emoji:'⚡', name:'Anker 65W GaN Charger',              desc:'Charges 3 devices at once. Compatible with phones, tablets & laptops.', price:18500, stock:'in-stock' },
  { id:3,  category:'chargers', brand:'Samsung', image:'../images/Samsung45.png', emoji:'🔌', name:'Samsung 45W Super Fast Charger',     desc:'Official Samsung adapter. Compatible with S21, S22, S23, S24 series.', price:14000, stock:'in-stock' },
  { id:4,  category:'chargers', brand:'Anker', image:'../images/Ankerusb.png',  emoji:'🔋', name:'Anker USB-C to Lightning Cable 2m',  desc:'MFi certified. Durable braided cable for iPhone. 2 metres long.', price:7500,  stock:'in-stock' },
  { id:5,  category:'chargers', brand:'Baseus',  image:'../images/Baseus100W.png',image:'../images/Baseus100W.png', emoji:'⚡', name:'Baseus 100W USB-C Cable',            desc:'Fast charging cable for Samsung, Tecno, Infinix. 1.5m length.', price:5500,  stock:'limited'  },

  /* ---- Cases ---- */
  { id:6,  category:'cases', brand:'Spigen', image:'../images/spigencase.png', emoji:'📱', name:'Spigen Tough Armor iPhone 15 Pro',   desc:'Military-grade drop protection with kickstand. Precise cutouts.', price:9500,  stock:'in-stock' },
  { id:7,  category:'cases', brand:'ESR', image:'../images/ESrCase.png',    emoji:'📱', name:'ESR Clear Magsafe Case iPhone 14',   desc:'Ultra-clear, MagSafe compatible. Shows off your phone colour.', price:7000,  stock:'in-stock' },
  { id:8,  category:'cases', brand:'Pitaka', image:'../images/Pitakacase.png',  emoji:'📱', name:'Pitaka Aramid Fiber Samsung S24',    desc:'Paper-thin 0.85mm case. Strong as steel, light as a feather.', price:22000, stock:'limited'  },
  { id:9,  category:'cases', brand:'Generic', image:'../images/wallatcase.png', emoji:'📱', name:'Premium Leather Wallet Case',        desc:'Fits most Android phones. Card slots, magnetic closure. Multiple colours.', price:4500,  stock:'in-stock' },
  { id:10, category:'cases', brand:'Torras',  image:'../images/Torras.png', emoji:'📱', name:'Torras Slim Fit Case iPhone 15',     desc:'Frosted matte finish, anti-fingerprint. Slim profile, full protection.', price:6500,  stock:'in-stock' },

  /* ---- AirPods & Audio ---- */
  { id:11, category:'audio', brand:'Apple', image:'../images/Airpodpro2.png',  emoji:'🎧', name:'AirPods Pro 2nd Gen',               desc:'Active noise cancellation, Adaptive Audio, Personalized Spatial Audio.', price:185000, stock:'in-stock' },
  { id:12, category:'audio', brand:'Apple', image:'../images/Airpod3gen.png',  emoji:'🎧', name:'AirPods 3rd Gen',                   desc:'Spatial Audio, Adaptive EQ, sweat & water resistant. Lightning case.', price:120000, stock:'in-stock' },
  { id:13, category:'audio', brand:'Samsung', image:'../images/Galaxybud2.png', emoji:'🎧', name:'Galaxy Buds2 Pro',                  desc:'ANC, 360° Audio, Hi-Fi 24-bit sound. Works best with Samsung phones.', price:95000,  stock:'in-stock' },
  { id:14, category:'audio', brand:'Sony',  image:'../images/Sonywh.png',  emoji:'🎧', name:'Sony WH-1000XM5 Headphones',        desc:'Industry-leading noise cancellation, 30-hour battery, foldable design.', price:165000, stock:'limited'  },
  { id:15, category:'audio', brand:'JBL',  image:'../images/JBLFlip6.png',   emoji:'🔊', name:'JBL Flip 6 Bluetooth Speaker',      desc:'IP67 waterproof, 12-hour playtime, bold JBL Pro Sound. Party ready.', price:55000,  stock:'in-stock' },
  { id:16, category:'audio', brand:'Anker',  image:'../images/AnkerSoundcore.png',   emoji:'🎧', name:'Anker Soundcore Q45 Headphones',    desc:'LDAC Hi-Res Audio, 50-hour battery, hybrid ANC. Budget premium choice.', price:35000,  stock:'in-stock' },

  /* ---- Power Banks ---- */
  { id:17, category:'powerbanks', brand:'Anker',  image:'../images/Anker1000.png', emoji:'🔋', name:'Anker 10000mAh Slim Power Bank',  desc:'Fits in your pocket. Charges an iPhone twice. USB-A & USB-C output.', price:22000, stock:'in-stock' },
  { id:18, category:'powerbanks', brand:'Baseus',  image:'../images/Baseus2000.png', emoji:'🔋', name:'Baseus 20000mAh 65W Power Bank',  desc:'Charges laptops too! 65W PD output, LED display, fast recharge.', price:38000, stock:'in-stock' },
  { id:19, category:'powerbanks', brand:'Anker',  image:'../images/Ankermagsafe.png',  emoji:'🔋', name:'Anker MagSafe Power Bank 5000mAh',desc:'Snaps onto iPhone 12 and above magnetically. Slim & wireless.', price:32000, stock:'limited'  },
  { id:20, category:'powerbanks', brand:'Romoss', image:'../images/Romoss3000.png', emoji:'🔋', name:'Romoss 30000mAh Power Bank',      desc:'Charges 3 devices simultaneously. Huge capacity for travel & trips.', price:28000, stock:'in-stock' },

  /* ---- Screen Protectors ---- */
  { id:21, category:'screen', brand:'Belkin',  image:'../images/Belkinultra.png', emoji:'🛡️', name:'Belkin UltraGlass iPhone 15 Pro',  desc:'2x harder than standard glass. Blue light filter. Easy installation.', price:8500,  stock:'in-stock' },
  { id:22, category:'screen', brand:'Spigen', image:'../images/Spigentem.png',  emoji:'🛡️', name:'Spigen Tempered Glass Samsung S24',desc:'9H hardness. Full coverage, case-friendly. Includes installation frame.', price:5500,  stock:'in-stock' },
  { id:23, category:'screen', brand:'ZAGG',  image:'../images/ZAGG.png',    emoji:'🛡️', name:'ZAGG InvisibleShield Ultra Clear',  desc:'Self-healing technology. Absorbs impacts. Lifetime replacement guarantee.', price:12000, stock:'in-stock' },
  { id:24, category:'screen', brand:'Generic',  image:'../images/Privacy.png', emoji:'🛡️', name:'Privacy Screen Protector',          desc:'Blocks side views. 9H tempered glass. Available for iPhone & Samsung.', price:3500,  stock:'in-stock' },

  /* ---- Smart Watches ---- */
  { id:25, category:'watches', brand:'Apple', image:'../images/Applewatchseries9.png',   emoji:'⌚', name:'Apple Watch Series 9 (45mm)',       desc:'Double Tap gesture, Crash Detection, ECG, always-on display.', price:320000, stock:'in-stock' },
  { id:26, category:'watches', brand:'Samsung', image:'../images/Samsungwatch6.png', emoji:'⌚', name:'Samsung Galaxy Watch 6 Classic',    desc:'Rotating bezel, sleep coaching, body composition analysis. Stunning design.', price:195000, stock:'in-stock' },
  { id:27, category:'watches', brand:'Amazfit',  image:'../images/GTR4.png', emoji:'⌚', name:'Amazfit GTR 4 Smartwatch',          desc:'150+ sports modes, 14-day battery, built-in GPS & Alexa. Great value.', price:65000,  stock:'in-stock' },
  { id:28, category:'watches', brand:'Xiaomi',  image:'../images/Xiamosmart.png', emoji:'⌚', name:'Xiaomi Smart Band 8 Pro',           desc:'AMOLED display, GPS, SpO2, 14-day battery. Slim fitness tracker.', price:25000,  stock:'limited'  },

  /* ---- Speakers ---- */
  { id:29, category:'speakers', brand:'JBL',  image:'../images/Jblcharge5.png',    emoji:'🔊', name:'JBL Charge 5 Bluetooth Speaker',  desc:'30h playtime, IP67 waterproof, built-in powerbank, PartyBoost.', price:75000,  stock:'in-stock' },
  { id:30, category:'speakers', brand:'Bose',  image:'../images/Bosesoundlink.png',   emoji:'🔊', name:'Bose SoundLink Flex',              desc:'Positionable for any surface. Waterproof, floats in water. 12h battery.', price:95000,  stock:'limited'  },
  { id:31, category:'speakers', brand:'Anker',  image:'../images/AnkerSoundcore3.png',  emoji:'🔊', name:'Anker Soundcore 3 Speaker',        desc:'BassUp technology, IPX7 waterproof, 24h battery. Affordable powerhouse.', price:28000,  stock:'in-stock' },
  { id:32, category:'speakers', brand:'Marshall', image:'../images/Marshall.png', emoji:'🔊', name:'Marshall Emberton II',             desc:'Iconic Marshall design. 30h battery, IP67 waterproof, multi-directional sound.', price:85000, stock:'in-stock' },

];


/* ==============================================================
   2. HELPER: Format Naira price
   ============================================================== */
function formatPrice(amount) {
  return '₦' + amount.toLocaleString('en-NG');
}


/* ==============================================================
   3. RENDER ACCESSORIES
   Builds HTML for cards matching the active category
   ============================================================== */
function renderAccessories(activeCategory) {
  var grid = document.getElementById('accessories-grid');

  /* Filter: 'all' shows everything, otherwise match category */
  var filtered = accessories.filter(function (item) {
    return activeCategory === 'all' || item.category === activeCategory;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '<div class="acc-no-results" style="display:block;"><p>No accessories in this category yet. Check back soon!</p></div>';
    return;
  }

  var html = '';
  filtered.forEach(function (item) {

    /* Stock badge */
    var stockClass = item.stock === 'in-stock' ? 'in-stock' : 'limited';
    var stockLabel = item.stock === 'in-stock' ? '✓ In Stock' : '⚠ Limited';

    /* Category label (make it readable) */
    var catLabels = {
      chargers: 'Charger / Cable',
      cases: 'Phone Case',
      audio: 'Audio',
      powerbanks: 'Power Bank',
      screen: 'Screen Protector',
      watches: 'Smart Watch',
      speakers: 'Speaker'
    };
    var catLabel = catLabels[item.category] || item.category;

    /* Pre-filled WhatsApp order message */
    var waMsg = encodeURIComponent(
      'Hi ASME Gadgets! I\'d like to order:\n' +
      '📦 ' + item.name + '\n' +
      '💰 Price: ' + formatPrice(item.price) + '\n\n' +
      'Please confirm availability. Thank you!'
    );
    var waLink = 'https://wa.me/2349050106562?text=' + waMsg;

    html += '<article class="acc-card">';
    html +=   '<div class="acc-image">';
    html +=     '<img src="' + item.image + '" alt="' + item.name + '">';
    // html +=     '<span class="acc-emoji">' + item.emoji + '</span>';
    html +=     '<span class="acc-category-badge">' + catLabel + '</span>';
    html +=     '<span class="acc-stock ' + stockClass + '">' + stockLabel + '</span>';
    html +=   '</div>';
    html +=   '<div class="acc-info">';
    html +=     '<p class="acc-brand">' + item.brand + '</p>';
    html +=     '<h3 class="acc-name">' + item.name + '</h3>';
    html +=     '<p class="acc-desc">' + item.desc + '</p>';
    html +=     '<div class="acc-footer">';
    html +=       '<span class="acc-price">' + formatPrice(item.price) + '</span>';
    html +=       '<a href="' + waLink + '" class="btn-order" target="_blank" rel="noopener">&#128172; Order</a>';
    html +=     '</div>';
    html +=   '</div>';
    html += '</article>';
  });

  grid.innerHTML = html;
}


/* ==============================================================
   4. CATEGORY TAB CLICK HANDLING
   ============================================================== */
document.addEventListener('DOMContentLoaded', function () {

  /* Render all accessories on page load */
  renderAccessories('all');

  /* Get all tab buttons */
  var tabs = document.querySelectorAll('.cat-tab');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {

      /* Remove 'active' from all tabs, add to the clicked one */
      tabs.forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      /* Re-render with selected category */
      var category = tab.getAttribute('data-cat');
      renderAccessories(category);
    });
  });

});