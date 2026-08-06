/* ============================================================
   ASME GADGETS — Phones Page JavaScript  (js/phones.js)

   This file handles everything on the Phones page:
     1. Phone data (our product catalogue)
     2. Rendering phone cards to the page
     3. Search functionality
     4. Filter by condition, brand, price
     5. Sort by price / name
     6. Active filter tags (pills)
     7. Mobile filter panel toggle
     8. Phone detail modal
   ============================================================ */

/* ==============================================================
   1. PHONE DATA
   This is our product catalogue. Each phone is an object with
   all the info we need to display it and filter it.
   To add a new phone: copy one object and change the values.
   ============================================================== */
var phones = [

  /* ---- Apple iPhones ---- */
  {
    id: 1,
    brand: 'Apple',
    name: 'iPhone 15 Pro Max',
    condition: 'new',            // 'new' or 'used'
    price: 1150000,              // price in Naira (no commas here)
    storage: '256GB',
    color: 'Natural Titanium',
    screen: '6.7" Super Retina XDR',
    camera: '48MP Triple Camera',
    battery: '4422mAh',
    emoji: '../images/iphone15promax.png',                 // shown as product image placeholder
    desc: 'The most powerful iPhone ever. Titanium design, A17 Pro chip, and a pro camera system that shoots in 4K 120fps ProRes video.',
    specs: ['A17 Pro Chip', '256GB Storage', 'USB-C Connector', '4K ProRes Video', 'Face ID', 'iOS 18']
  },
  {
    id: 2,
    brand: 'Apple',
    name: 'iPhone 15 Pro',
    condition: 'new',
    price: 950000,
    storage: '128GB',
    color: 'Black Titanium',
    screen: '6.1" Super Retina XDR',
    camera: '48MP Triple Camera',
    battery: '3274mAh',
    emoji: '../images/iphone 15pro.png',  // optional: can use a real image instead of emoji
    desc: 'Lightweight titanium design with the powerful A17 Pro chip. Action Button for quick shortcuts and a customisable camera system.',
    specs: ['A17 Pro Chip', '128GB Storage', 'USB-C Connector', 'Action Button', 'Face ID', 'iOS 17']
  },
  {
    id: 3,
    brand: 'Apple',
    name: 'iPhone 14 Pro',
    condition: 'used',
    price: 580000,
    storage: '128GB',
    color: 'Deep Purple',
    screen: '6.1" ProMotion OLED',
    camera: '48MP Triple Camera',
    battery: '3200mAh',
    emoji: '../images/iphone 14pro.png',
    desc: 'UK-used in excellent condition. Dynamic Island display, 48MP main camera, Always-On display. Thoroughly tested by our team.',
    specs: ['A16 Bionic Chip', '128GB Storage', 'Dynamic Island', '48MP Camera', 'Face ID', 'UK Used — Grade A']
  },
  {
    id: 4,
    brand: 'Apple',
    name: 'iPhone 13',
    condition: 'used',
    price: 380000,
    storage: '128GB',
    color: 'Midnight',
    screen: '6.1" Super Retina XDR',
    camera: '12MP Dual Camera',
    battery: '3227mAh',
    emoji: '../images/iphone13.png',
    desc: 'UK-used iPhone 13 in great condition. Cinematic mode video, fast A15 Bionic chip, and all-day battery life.',
    specs: ['A15 Bionic Chip', '128GB Storage', 'Cinematic Mode', '12MP Dual Camera', 'Face ID', 'UK Used — Grade B']
  },

  /* ---- Samsung ---- */
  {
    id: 5,
    brand: 'Samsung',
    name: 'Galaxy S24 Ultra',
    condition: 'new',
    price: 980000,
    storage: '512GB',
    color: 'Titanium Black',
    screen: '6.8" Dynamic AMOLED 2X',
    camera: '200MP Quad Camera',
    battery: '5000mAh',
    emoji: '../images/s24.png',
    desc: 'The ultimate Samsung flagship. Built-in S Pen, 200MP camera, and Galaxy AI features. The most powerful Android phone available.',
    specs: ['Snapdragon 8 Gen 3', '512GB + 12GB RAM', 'Built-in S Pen', '200MP Camera', '5000mAh Battery', 'Galaxy AI']
  },
  {
    id: 6,
    brand: 'Samsung',
    name: 'Galaxy S24+',
    condition: 'new',
    price: 720000,
    storage: '256GB',
    color: 'Marble Gray',
    screen: '6.7" Dynamic AMOLED 2X',
    camera: '50MP Triple Camera',
    battery: '4900mAh',
    emoji: '../images/s24plus.png',
    desc: 'Big screen, big battery, and Galaxy AI at a step below Ultra pricing. 7 years of OS and security updates guaranteed.',
    specs: ['Snapdragon 8 Gen 3', '256GB + 12GB RAM', '50MP Triple Camera', '4900mAh Battery', '7-Year Updates', 'Galaxy AI']
  },
  {
    id: 7,
    brand: 'Samsung',
    name: 'Galaxy A55',
    condition: 'new',
    price: 280000,
    storage: '256GB',
    color: 'Awesome Iceblue',
    screen: '6.6" Super AMOLED',
    camera: '50MP Triple Camera',
    battery: '5000mAh',
    emoji: '../images/a55.png',
    desc: 'Samsung\'s best mid-range phone. Gorilla Glass Victus+ protection, 50MP camera, and 4 years of OS updates at an affordable price.',
    specs: ['Exynos 1480', '256GB + 8GB RAM', '50MP Camera', '5000mAh Battery', 'Gorilla Glass Victus+', '4-Year Updates']
  },
  {
    id: 8,
    brand: 'Samsung',
    name: 'Galaxy S23',
    condition: 'used',
    price: 450000,
    storage: '128GB',
    color: 'Phantom Black',
    screen: '6.1" Dynamic AMOLED 2X',
    camera: '50MP Triple Camera',
    battery: '3900mAh',
    emoji: '../images/s23.png',
    desc: 'UK-used Galaxy S23 in excellent condition. Compact, powerful flagship with Snapdragon 8 Gen 2 and stunning AMOLED display.',
    specs: ['Snapdragon 8 Gen 2', '128GB Storage', '50MP Camera', '8K Video', 'Gorilla Glass Victus 2', 'UK Used — Grade A']
  },

  /* ---- Tecno ---- */
  {
    id: 9,
    brand: 'Tecno',
    name: 'Phantom X2 Pro',
    condition: 'new',
    price: 220000,
    storage: '256GB',
    color: 'Moonlight Silver',
    screen: '6.8" AMOLED',
    camera: '50MP Periscope Camera',
    battery: '5160mAh',
    emoji: '../images/x2pro.png',
    desc: 'Tecno\'s most premium flagship phone with a periscope telephoto camera, AMOLED display, and a stylish glass-ceramic body.',
    specs: ['Dimensity 9000', '256GB + 12GB RAM', 'Periscope Camera', '5160mAh Battery', '45W Fast Charge', 'AMOLED Display']
  },
  {
    id: 10,
    brand: 'Tecno',
    name: 'Camon 30 Pro',
    condition: 'new',
    price: 130000,
    storage: '256GB',
    color: 'Basalt Black',
    screen: '6.78" AMOLED 144Hz',
    camera: '50MP AI Camera',
    battery: '5000mAh',
    emoji: '../images/camon30pro.png',
    desc: 'A camera-focused mid-ranger with a 144Hz AMOLED display, 50MP AI camera, and 33W fast charging at a very accessible price.',
    specs: ['Helio G99 Ultimate', '256GB + 8GB RAM', '50MP AI Camera', '144Hz Display', '5000mAh Battery', '33W Charging']
  },
  {
    id: 11,
    brand: 'Tecno',
    name: 'Spark 20 Pro',
    condition: 'new',
    price: 75000,
    storage: '128GB',
    color: 'Magic Skin White',
    screen: '6.78" IPS LCD',
    camera: '50MP Camera',
    battery: '5000mAh',
    emoji: '../images/spark20pro.png',
    desc: 'Affordable all-rounder perfect for students and first-time smartphone users. Long battery life and smooth everyday performance.',
    specs: ['Helio G85', '128GB + 8GB RAM', '50MP Camera', '5000mAh Battery', 'Side Fingerprint', 'Dual SIM 5G']
  },

  /* ---- Infinix ---- */
  {
    id: 12,
    brand: 'Infinix',
    name: 'Zero 30',
    condition: 'new',
    price: 115000,
    storage: '256GB',
    color: 'Rome Gold',
    screen: '6.78" AMOLED 144Hz',
    camera: '50MP + 108° Ultrawide',
    battery: '5000mAh',
    emoji: '../images/zero30.png',
    desc: 'Flagship-level specs without the flagship price. Curved AMOLED display with 144Hz, and a versatile triple camera system.',
    specs: ['Dimensity 8020', '256GB + 12GB RAM', '50MP + Ultrawide', '144Hz AMOLED', '68W Charging', 'Curved Display']
  },
  {
    id: 13,
    brand: 'Infinix',
    name: 'Hot 40 Pro',
    condition: 'new',
    price: 65000,
    storage: '128GB',
    color: 'Vintage Purple',
    screen: '6.78" IPS 90Hz',
    camera: '108MP Camera',
    battery: '5000mAh',
    emoji: '../images/hot40pro.png',
    desc: 'Great value for money. Massive 108MP camera, 90Hz smooth display, and a long-lasting 5000mAh battery for everyday use.',
    specs: ['Helio G99', '128GB + 8GB RAM', '108MP Camera', '90Hz Display', '5000mAh Battery', 'Side Fingerprint']
  },

  /* ---- Google ---- */
  {
    id: 14,
    brand: 'Google',
    name: 'Pixel 8 Pro',
    condition: 'new',
    price: 820000,
    storage: '128GB',
    color: 'Porcelain',
    screen: '6.7" LTPO OLED',
    camera: '50MP Triple Camera',
    battery: '5050mAh',
    emoji: '../images/pixel8pro.png',
    desc: 'The ultimate Android experience. Google Tensor G3 chip, 7 years of guaranteed OS updates, and the best computational photography available.',
    specs: ['Google Tensor G3', '128GB + 12GB RAM', '50MP Triple Camera', '7-Year Updates', 'Temperature Sensor', 'Google AI']
  },
  {
    id: 15,
    brand: 'Google',
    name: 'Pixel 7a',
    condition: 'used',
    price: 320000,
    storage: '128GB',
    color: 'Sea',
    screen: '6.1" OLED 90Hz',
    camera: '64MP Dual Camera',
    battery: '4385mAh',
    emoji: '../images/pixel7a.png',
    desc: 'UK-used Pixel 7a — Google\'s mid-range champion with an incredible camera and clean Android experience. Grade A condition.',
    specs: ['Google Tensor G2', '128GB + 8GB RAM', '64MP Camera', '90Hz OLED', '5-Year Updates', 'UK Used — Grade A']
  },

  /* ---- Xiaomi ---- */
  {
    id: 16,
    brand: 'Xiaomi',
    name: 'Xiaomi 14',
    condition: 'new',
    price: 650000,
    storage: '256GB',
    color: 'Black',
    screen: '6.36" AMOLED 120Hz',
    camera: '50MP Leica Triple Camera',
    battery: '4610mAh',
    emoji: '../images/xiaomi14.png',
    desc: 'Co-engineered with Leica, the Xiaomi 14 delivers professional-grade photography in a compact, premium glass body.',
    specs: ['Snapdragon 8 Gen 3', '256GB + 12GB RAM', 'Leica 50MP Camera', '90W HyperCharge', 'IP68 Rated', 'HyperOS']
  }

]; // end phones array


/* ==============================================================
   2. STATE
   These variables track what filters are currently active
   ============================================================== */
var state = {
  search: '',           // text typed in search box
  condition: 'all',     // 'all', 'new', or 'used'
  brands: [],           // array of selected brands e.g. ['Apple', 'Samsung']
  maxPrice: 2000000,    // maximum price from the slider
  sort: 'default'       // how to sort the results
};


/* ==============================================================
   3. HELPER: Format price as "₦1,150,000"
   ============================================================== */
function formatPrice(amount) {
  // toLocaleString adds the commas (1150000 → "1,150,000")
  return '₦' + amount.toLocaleString('en-NG');
}


/* ==============================================================
   4. FILTER AND SORT
   Returns only the phones that match the current state
   ============================================================== */
function getFilteredPhones() {
  // Start with ALL phones
  var result = phones.slice(); // .slice() makes a copy so we don't change the original

  /* -- Search filter: check if name, brand, or storage contains the typed text -- */
  if (state.search) {
    var query = state.search.toLowerCase();
    result = result.filter(function (phone) {
      return (
        phone.name.toLowerCase().includes(query) ||
        phone.brand.toLowerCase().includes(query) ||
        phone.storage.toLowerCase().includes(query)
      );
    });
  }

  /* -- Condition filter -- */
  if (state.condition !== 'all') {
    result = result.filter(function (phone) {
      return phone.condition === state.condition;
    });
  }

  /* -- Brand filter (only if at least one brand is checked) -- */
  if (state.brands.length > 0) {
    result = result.filter(function (phone) {
      return state.brands.includes(phone.brand);
    });
  }

  /* -- Price filter -- */
  result = result.filter(function (phone) {
    return phone.price <= state.maxPrice;
  });

  /* -- Sort -- */
  if (state.sort === 'price-low') {
    result.sort(function (a, b) { return a.price - b.price; });
  } else if (state.sort === 'price-high') {
    result.sort(function (a, b) { return b.price - a.price; });
  } else if (state.sort === 'name-az') {
    result.sort(function (a, b) { return a.name.localeCompare(b.name); });
  }
  // 'default' keeps the original order

  return result;
}


/* ==============================================================
   5. RENDER PHONE CARDS
   Builds the HTML for each card and inserts it into the grid
   ============================================================== */
function renderPhones() {
  var filtered = getFilteredPhones();
  var grid     = document.getElementById('phones-grid');
  var noResults = document.getElementById('no-results');
  var countEl  = document.getElementById('result-count');

  /* Update the "Showing X phones" count */
  countEl.textContent = 'Showing ' + filtered.length + ' phone' + (filtered.length !== 1 ? 's' : '');

  /* Show or hide the "no results" message */
  if (filtered.length === 0) {
    grid.style.display = 'none';
    noResults.style.display = 'block';
    return;
  } else {
    grid.style.display = 'grid';
    noResults.style.display = 'none';
  }

  /* Build HTML for each card */
  var html = '';
  filtered.forEach(function (phone) {

    /* Decide badge text and class */
    var badgeClass = phone.condition === 'new' ? 'card-badge' : 'card-badge used';
    var badgeText  = phone.condition === 'new' ? 'New' : 'UK Used';

    html += '<article class="phone-card" data-id="' + phone.id + '">';
    html +=   '<div class="card-image">';
    html +=     '<span class="' + badgeClass + '">' + badgeText + '</span>';
    /* Phone emoji as image placeholder */
   // Replace the old <div> line with this <img> line:
html += '<img src="' + phone.emoji + '" alt="' + phone.name + '" style="width:100%; height:auto;">';
    html +=   '</div>';
    html +=   '<div class="card-info">';
    html +=     '<p class="card-brand">' + phone.brand + '</p>';
    html +=     '<h3 class="card-name">' + phone.name + '</h3>';
    html +=     '<p class="card-spec">' + phone.storage + ' · ' + phone.color + '</p>';
    html +=     '<div class="card-footer">';
    html +=       '<div class="card-price">' + formatPrice(phone.price) + ' <span>' + (phone.condition === 'new' ? 'Brand New' : 'UK Used') + '</span></div>';
    /* "View Details" opens the modal */
    html +=       '<button class="btn-card view-details-btn" data-id="' + phone.id + '">Details</button>';
    html +=     '</div>';
    html +=   '</div>';
    html += '</article>';
  });

  grid.innerHTML = html;

  /* Attach click listeners to all "Details" buttons */
  grid.querySelectorAll('.view-details-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var phoneId = parseInt(btn.getAttribute('data-id'));
      openModal(phoneId);
    });
  });
}


/* ==============================================================
   6. UPDATE ACTIVE FILTER TAGS (pills below search bar)
   ============================================================== */
function renderActiveTags() {
  var container = document.getElementById('active-filters');
  var tags = '';

  /* Show a tag for each active brand */
  state.brands.forEach(function (brand) {
    tags += '<span class="filter-tag">';
    tags +=   brand;
    tags +=   '<button onclick="removeBrand(\'' + brand + '\')" aria-label="Remove ' + brand + ' filter">&#10005;</button>';
    tags += '</span>';
  });

  /* Show tag if not showing all conditions */
  if (state.condition !== 'all') {
    var label = state.condition === 'new' ? 'Brand New' : 'UK Used';
    tags += '<span class="filter-tag">';
    tags +=   label;
    tags +=   '<button onclick="resetCondition()" aria-label="Remove condition filter">&#10005;</button>';
    tags += '</span>';
  }

  /* Show price tag if slider isn't at maximum */
  if (state.maxPrice < 2000000) {
    tags += '<span class="filter-tag">';
    tags +=   'Under ' + formatPrice(state.maxPrice);
    tags +=   '<button onclick="resetPrice()" aria-label="Remove price filter">&#10005;</button>';
    tags += '</span>';
  }

  container.innerHTML = tags;
}

/* Helper: remove a specific brand from the brands array */
function removeBrand(brand) {
  state.brands = state.brands.filter(function (b) { return b !== brand; });
  /* Uncheck the checkbox in the sidebar */
  var checkbox = document.querySelector('input[name="brand"][value="' + brand + '"]');
  if (checkbox) { checkbox.checked = false; }
  renderActiveTags();
  renderPhones();
}

/* Helper: reset condition back to "all" */
function resetCondition() {
  state.condition = 'all';
  document.querySelector('input[name="condition"][value="all"]').checked = true;
  renderActiveTags();
  renderPhones();
}

/* Helper: reset price slider to maximum */
function resetPrice() {
  state.maxPrice = 2000000;
  var slider = document.getElementById('price-slider');
  if (slider) { slider.value = 2000000; }
  document.getElementById('price-max-display').textContent = '₦2,000,000';
  /* Deactivate all preset buttons */
  document.querySelectorAll('.price-preset').forEach(function (btn) {
    btn.classList.remove('active');
  });
  document.querySelector('.price-preset[data-max="2000000"]').classList.add('active');
  renderActiveTags();
  renderPhones();
}


/* ==============================================================
   7. OPEN / CLOSE MODAL
   ============================================================== */
function openModal(phoneId) {
  /* Find the phone object that matches this ID */
  var phone = phones.find(function (p) { return p.id === phoneId; });
  if (!phone) { return; }

  /* Fill in modal fields */
  document.getElementById('modal-emoji').innerHTML = '<img src="' + phone.emoji + '" alt="' + phone.name + '" style="width: 100%; height: auto;">';
  document.getElementById('modal-brand').textContent = phone.brand;
  document.getElementById('modal-name').textContent  = phone.name;
  document.getElementById('modal-price').textContent = formatPrice(phone.price);

  /* Badge */
  var badge = document.getElementById('modal-badge');
  badge.textContent  = phone.condition === 'new' ? 'New' : 'UK Used';
  badge.className    = phone.condition === 'new' ? 'card-badge' : 'card-badge used';

  /* Specs list */
  var specsHtml = '';
  phone.specs.forEach(function (spec) {
    specsHtml += '<li>' + spec + '</li>';
  });
  document.getElementById('modal-specs').innerHTML = specsHtml;

  /* Description */
  document.getElementById('modal-desc').textContent = phone.desc;

  /* WhatsApp link — pre-fills a message */
  var waMessage = encodeURIComponent(
    'Hi ASME Gadgets! I\'m interested in the ' + phone.name +
    ' (' + phone.storage + ', ' + phone.color + ') priced at ' +
    formatPrice(phone.price) + '. Is it available?'
  );
  document.getElementById('modal-whatsapp').href =
    'https://wa.me/2349050106562?text=' + waMessage;

  /* Show the modal */
  var overlay = document.getElementById('modal-overlay');
  overlay.style.display = 'flex';
  document.body.style.overflow = 'hidden'; /* prevent background scrolling */
}

function closeModal() {
  document.getElementById('modal-overlay').style.display = 'none';
  document.body.style.overflow = ''; /* restore scrolling */
}


/* ==============================================================
   8. EVENT LISTENERS — wire up all the interactive elements
   ============================================================== */
document.addEventListener('DOMContentLoaded', function () {

  /* Render the initial phone grid */
  renderPhones();
  renderActiveTags();

  /* -- Search box -- */
  var searchInput = document.getElementById('search-input');
  searchInput.addEventListener('input', function () {
    state.search = searchInput.value.trim();
    renderPhones();
  });

  /* -- Condition radio buttons -- */
  document.querySelectorAll('input[name="condition"]').forEach(function (radio) {
    radio.addEventListener('change', function () {
      state.condition = radio.value;
      renderActiveTags();
      renderPhones();
    });
  });

  /* -- Brand checkboxes -- */
  document.querySelectorAll('input[name="brand"]').forEach(function (checkbox) {
    checkbox.addEventListener('change', function () {
      if (checkbox.checked) {
        /* Add brand to the array */
        state.brands.push(checkbox.value);
      } else {
        /* Remove brand from the array */
        state.brands = state.brands.filter(function (b) { return b !== checkbox.value; });
      }
      renderActiveTags();
      renderPhones();
    });
  });

  /* -- Price slider -- */
  var slider = document.getElementById('price-slider');
  var priceDisplay = document.getElementById('price-max-display');

  slider.addEventListener('input', function () {
    state.maxPrice = parseInt(slider.value);
    /* Format with commas */
    priceDisplay.textContent = '₦' + parseInt(slider.value).toLocaleString('en-NG');
    /* Deactivate preset buttons since user dragged manually */
    document.querySelectorAll('.price-preset').forEach(function (btn) {
      btn.classList.remove('active');
    });
    renderActiveTags();
    renderPhones();
  });

  /* -- Price preset buttons -- */
  document.querySelectorAll('.price-preset').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var max = parseInt(btn.getAttribute('data-max'));
      state.maxPrice = max;
      slider.value   = max;
      priceDisplay.textContent = '₦' + max.toLocaleString('en-NG');
      /* Highlight the active preset */
      document.querySelectorAll('.price-preset').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      renderActiveTags();
      renderPhones();
    });
  });

  /* Highlight "Any Price" button by default */
  var anyPriceBtn = document.querySelector('.price-preset[data-max="2000000"]');
  if (anyPriceBtn) { anyPriceBtn.classList.add('active'); }

  /* -- Sort radios -- */
  document.querySelectorAll('input[name="sort"]').forEach(function (radio) {
    radio.addEventListener('change', function () {
      state.sort = radio.value;
      renderPhones();
    });
  });

  /* -- Clear All filters -- */
  document.getElementById('clear-filters').addEventListener('click', function () {
    state.search    = '';
    state.condition = 'all';
    state.brands    = [];
    state.maxPrice  = 2000000;
    state.sort      = 'default';

    /* Reset all form inputs */
    searchInput.value = '';
    document.querySelector('input[name="condition"][value="all"]').checked = true;
    document.querySelector('input[name="sort"][value="default"]').checked  = true;
    document.querySelectorAll('input[name="brand"]').forEach(function (cb) { cb.checked = false; });
    slider.value = 2000000;
    priceDisplay.textContent = '₦2,000,000';
    document.querySelectorAll('.price-preset').forEach(function (b) { b.classList.remove('active'); });
    if (anyPriceBtn) { anyPriceBtn.classList.add('active'); }

    renderActiveTags();
    renderPhones();
  });

  /* -- "Clear Filters" button in the no-results panel -- */
  var resetBtn = document.getElementById('reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      document.getElementById('clear-filters').click(); /* simulate clicking Clear All */
    });
  }

  /* -- Mobile filter toggle -- */
  var filterToggle = document.getElementById('filter-toggle');
  var filterPanel  = document.getElementById('filter-panel');

  if (filterToggle) {
    filterToggle.addEventListener('click', function () {
      var isOpen = filterPanel.classList.toggle('open');
      filterToggle.setAttribute('aria-expanded', isOpen);
      filterToggle.textContent = isOpen ? '✕ Close Filters' : '☰ Filter Phones';
    });
  }

  /* -- Modal close button -- */
  document.getElementById('modal-close').addEventListener('click', closeModal);

  /* -- Close modal by clicking the dark overlay behind it -- */
  document.getElementById('modal-overlay').addEventListener('click', function (e) {
    /* Only close if the user clicked the overlay itself, not the box inside */
    if (e.target === this) { closeModal(); }
  });

  /* -- Close modal with Escape key -- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeModal(); }
  });

}); // end DOMContentLoaded