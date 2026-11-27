(() => {
  'use strict';

  const STORE = {
    name: 'YS Toy World',
    owner: 'Yuvaraj S',
    whatsapp: '917200809059',
    whatsappDisplay: '+91 7200809059',
    email: 'yyuva6314@gmail.com',
    location: 'Bargur, Krishnagiri, Tamil Nadu, India',
  };

  // Merge admin-saved store settings (from admin.html) into STORE at boot
  function loadStoreSettings() {
    try {
      const raw = localStorage.getItem('ys_store_settings');
      if (!raw) return;
      const s = JSON.parse(raw);
      if (s.name)     STORE.name     = s.name;
      if (s.owner)    STORE.owner    = s.owner;
      if (s.whatsapp) {
        STORE.whatsapp        = s.whatsapp.replace(/\D/g, '');
        STORE.whatsappDisplay = s.whatsapp;
      }
      if (s.email)    STORE.email    = s.email;
      if (s.location) STORE.location = s.location;
    } catch {
      // Ignore storage errors (private browsing, quota, etc.)
    }
  }

  const CATEGORY_LABELS = {
    stem: 'Building & STEM',
    plush: 'Soft & Plush',
    vehicles: 'RC & Vehicles',
    games: 'Puzzles & Games',
    outdoor: 'Outdoor & Active',
    toddler: 'Baby & Toddler',
  };

  // Default product catalogue (hardcoded fallback)
  const DEFAULT_PRODUCTS = [
    {
      id: 'rainbow-wooden-stacker',
      name: 'Wooden Rainbow Stacker',
      category: 'toddler',
      ageGroup: '0-2',
      ageLabel: '0–2 yrs',
      price: 449,
      badge: 'Best Seller',
      tint: '#FFF0EC',
      shortDesc: 'Smooth beechwood arches painted with child-safe, non-toxic watercolors.',
      highlights: [
        '7 nested rainbow arches for motor skill development',
        'Splinter-free rounded edges for tiny hands',
        'Eco-friendly water-based finish',
      ],
      artType: 'stacker',
    },
    {
      id: 'magnetic-stem-tiles',
      name: 'Magnetic STEM Tile Builder (60 Pcs)',
      category: 'stem',
      ageGroup: '3-5',
      ageLabel: '3–8 yrs',
      ages: ['3-5', '6-8'],
      price: 1199,
      badge: 'Top Rated',
      tint: '#EBF6FF',
      shortDesc: 'Translucent geometric magnetic tiles for 3D castles, rockets, and towers.',
      highlights: [
        '60 colorful squares, triangles & window tiles',
        'Strong encapsulated magnets for sturdy builds',
        'Includes idea booklet for creative play',
      ],
      artType: 'tiles',
    },
    {
      id: 'honey-teddy-plush',
      name: 'CuddleHug Honey Teddy Bear',
      category: 'plush',
      ageGroup: '0-2',
      ageLabel: '0–5 yrs',
      ages: ['0-2', '3-5'],
      price: 549,
      badge: 'Gift Favorite',
      tint: '#FEF7E6',
      shortDesc: 'Ultra-soft 38 cm hugging bear with stitched safety eyes and bow tie.',
      highlights: [
        'Hypoallergenic virgin polyfill stuffing',
        'Machine-washable plush fabric',
        'Embroidered nose & child-safe stitched eyes',
      ],
      artType: 'teddy',
    },
    {
      id: 'turbo-drift-rc',
      name: 'Turbo Drift 4WD RC Stunt Car',
      category: 'vehicles',
      ageGroup: '6-8',
      ageLabel: '6–12 yrs',
      ages: ['6-8', '9+'],
      price: 1499,
      badge: 'Hot Pick',
      tint: '#E6F6F4',
      shortDesc: '2.4GHz rechargeable high-speed RC racer with 360° spin and LED headlights.',
      highlights: [
        'USB rechargeable battery pack included',
        'Anti-interference 2.4GHz pistol-grip remote',
        'All-terrain shock-absorbing rubber tires',
      ],
      artType: 'rccar',
    },
    {
      id: 'solar-bot-kit',
      name: 'Solar Bot 6-in-1 STEM Science Kit',
      category: 'stem',
      ageGroup: '9+',
      ageLabel: '9+ yrs',
      price: 899,
      badge: 'STEM Pick',
      tint: '#EBF6FF',
      shortDesc: 'Build 6 working solar-powered models including a rover, boat, and windmill.',
      highlights: [
        'No batteries required — runs on sunlight',
        'Step-by-step illustrated assembly manual',
        'Boosts engineering curiosity & logic',
      ],
      artType: 'robot',
    },
    {
      id: 'wooden-ludo-snakes',
      name: 'Classic Wooden Ludo & Snakes Board',
      category: 'games',
      ageGroup: '3-5',
      ageLabel: '4+ yrs',
      ages: ['3-5', '6-8', '9+'],
      price: 499,
      badge: 'Family Classic',
      tint: '#FEF7E6',
      shortDesc: '2-in-1 reversible wooden family game board with chunky tokens and dice.',
      highlights: [
        'Ludo on one side, Snakes & Ladders on the flip side',
        'Sturdy 12-inch board with velvet pouch',
        'Great for family evenings & travel',
      ],
      artType: 'board',
    },
    {
      id: 'musical-caterpillar',
      name: 'Musical Crawl & Giggle Caterpillar',
      category: 'toddler',
      ageGroup: '0-2',
      ageLabel: '6m–2 yrs',
      price: 699,
      badge: 'Baby Safe',
      tint: '#FFF0EC',
      shortDesc: 'Brightly colored push-and-go caterpillar with soft melodies and rattling beads.',
      highlights: [
        'Encourages tummy time & early crawling',
        'Gentle volume-safe musical chimes',
        'BPA-free ABS plastic body',
      ],
      artType: 'caterpillar',
    },
    {
      id: 'rescue-fleet-diecast',
      name: 'Die-Cast Rescue Fleet (Set of 5)',
      category: 'vehicles',
      ageGroup: '3-5',
      ageLabel: '3–8 yrs',
      ages: ['3-5', '6-8'],
      price: 649,
      badge: 'Value Pack',
      tint: '#E6F6F4',
      shortDesc: 'Metal pull-back fire engine, ambulance, police jeep, rescue van & chopper.',
      highlights: [
        'Durable alloy metal bodies with free-rolling wheels',
        'Realistic emergency decals',
        'Perfect size for school bags & playmats',
      ],
      artType: 'truck',
    },
    {
      id: 'dino-plush-pillow',
      name: 'Cozy Dino Plush Pillow',
      category: 'plush',
      ageGroup: '3-5',
      ageLabel: '2–8 yrs',
      ages: ['3-5', '6-8'],
      price: 599,
      badge: 'Cozy Pick',
      tint: '#E6F6F4',
      shortDesc: 'Squishy pastel green dinosaur cushion friend for bedtime stories and naps.',
      highlights: [
        'Super-soft velvety minky exterior',
        '40 cm cuddly cushion proportions',
        'Doubles as cute kids room decor',
      ],
      artType: 'dino',
    },
    {
      id: 'speed-cube-puzzle-duo',
      name: 'Speed Cube & Wooden Tangram Duo',
      category: 'games',
      ageGroup: '6-8',
      ageLabel: '6+ yrs',
      ages: ['6-8', '9+'],
      price: 379,
      badge: 'Brain Booster',
      tint: '#EBF6FF',
      shortDesc: 'Stickerless smooth-turn 3x3 speed cube paired with a 7-piece tangram puzzle.',
      highlights: [
        'Anti-pop corner-cutting speed cube mechanism',
        '30 challenge pattern cards for tangram',
        'Sharpens spatial memory & concentration',
      ],
      artType: 'cube',
    },
    {
      id: 'popup-play-tent',
      name: 'Starry Castle Pop-Up Kids Play Tent',
      category: 'outdoor',
      ageGroup: '3-5',
      ageLabel: '1–6 yrs',
      ages: ['0-2', '3-5'],
      price: 1299,
      badge: 'Party Hit',
      tint: '#FFF0EC',
      shortDesc: 'Breathable foldable indoor/outdoor castle tent with carry bag.',
      highlights: [
        'Sets up in 30 seconds — folds flat into bag',
        'Breathable mesh windows & roll-up door',
        'Fits 2–3 kids comfortably for pretend play',
      ],
      artType: 'tent',
    },
    {
      id: 'junior-cricket-ring-combo',
      name: 'Junior Cricket & Ring Toss Combo',
      category: 'outdoor',
      ageGroup: '6-8',
      ageLabel: '4–10 yrs',
      ages: ['3-5', '6-8'],
      price: 749,
      badge: 'Active Play',
      tint: '#FEF7E6',
      shortDesc: 'Lightweight Size-3 cricket bat, stumps, soft balls & colorful ring toss pegs.',
      highlights: [
        'Safe soft-foam balls for backyard or terrace',
        'Includes 5-peg ring toss game for group fun',
        'Weather-resistant wipe-clean set',
      ],
      artType: 'cricket',
    },
  ];

  // Returns admin-saved products (from admin.html localStorage) or falls back to DEFAULT_PRODUCTS
  function getProducts() {
    try {
      const raw = localStorage.getItem('ys_toy_world_products');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_PRODUCTS.slice(); // defensive copy
  }

  // Live product list — resolved once at boot (page refresh picks up admin changes)
  let PRODUCTS = getProducts();

  // Zone Configuration based on customer location
  const ZONES = {
    bargur: {
      key: 'bargur',
      label: 'Zone 1 · Bargur Local',
      eta: 'Same-day or Next-day delivery',
      fee: 30,
      freeAbove: 499,
      codAllowed: true,
      codNote: 'Cash on Delivery & Online Payment both available in Bargur.',
    },
    krishnagiri: {
      key: 'krishnagiri',
      label: 'Zone 2 · Krishnagiri District',
      eta: '1–2 business days',
      fee: 60,
      freeAbove: 999,
      codAllowed: true,
      codNote: 'Cash on Delivery & Online Payment both available across Krishnagiri District.',
    },
    tamilnadu: {
      key: 'tamilnadu',
      label: 'Zone 3 · Tamil Nadu & Bengaluru',
      eta: '2–4 business days',
      fee: 90,
      freeAbove: 1499,
      codAllowed: true,
      codMaxOrder: 2500,
      codNote: 'Online Payment available; COD available for orders up to ₹2,500.',
    },
    india: {
      key: 'india',
      label: 'Zone 4 · Rest of India',
      eta: '4–7 business days',
      fee: 130,
      freeAbove: 2499,
      codAllowed: false,
      codNote: 'Online Payment (UPI / Card / NetBanking) is required for Rest of India orders.',
    },
  };

  function resolveZoneFromPin(pin) {
    const clean = String(pin || '').trim();
    if (!/^\d{6}$/.test(clean)) return null;
    if (['635104', '635108', '635120'].includes(clean)) {
      return { ...ZONES.bargur, pin: clean, placeHint: 'Bargur & immediate surroundings' };
    }
    if (clean.startsWith('635')) {
      return { ...ZONES.krishnagiri, pin: clean, placeHint: 'Krishnagiri District' };
    }
    if (/^(60|61|62|63|64|560)/.test(clean)) {
      return { ...ZONES.tamilnadu, pin: clean, placeHint: clean.startsWith('560') ? 'Bengaluru Metro' : 'Tamil Nadu Courier Zone' };
    }
    if (/^[1-8]\d{5}$/.test(clean)) {
      return { ...ZONES.india, pin: clean, placeHint: 'National Courier Serviceable PIN' };
    }
    return null;
  }

  // Bespoke crisp inline SVG artwork for every product
  function getProductSvg(artType, decorative = true) {
    const a11y = decorative ? 'aria-hidden="true"' : 'role="img"';
    const wrap = (inner) => `<svg ${a11y} viewBox="0 0 160 120" width="160" height="120" fill="none">${inner}</svg>`;

    switch (artType) {
      case 'stacker':
        return wrap(`
          <path d="M26 98A54 54 0 0 1 134 98" stroke="#EA583C" stroke-width="10" stroke-linecap="round"/>
          <path d="M38 98A42 42 0 0 1 122 98" stroke="#F5A623" stroke-width="10" stroke-linecap="round"/>
          <path d="M50 98A30 30 0 0 1 110 98" stroke="#0F766E" stroke-width="10" stroke-linecap="round"/>
          <path d="M62 98A18 18 0 0 1 98 98" stroke="#38BDF8" stroke-width="10" stroke-linecap="round"/>
        `);
      case 'tiles':
        return wrap(`
          <rect x="44" y="54" width="34" height="34" rx="4" fill="#38BDF8" stroke="#0284C7" stroke-width="3"/>
          <rect x="82" y="54" width="34" height="34" rx="4" fill="#F5A623" stroke="#D97706" stroke-width="3"/>
          <polygon points="80,18 44,52 116,52" fill="#EA583C" stroke="#C94127" stroke-width="3" stroke-linejoin="round"/>
          <rect x="52" y="62" width="18" height="18" rx="2" fill="#FFFFFF" opacity="0.6"/>
          <rect x="90" y="62" width="18" height="18" rx="2" fill="#FFFFFF" opacity="0.6"/>
        `);
      case 'teddy':
        return wrap(`
          <circle cx="54" cy="34" r="13" fill="#B45309"/>
          <circle cx="106" cy="34" r="13" fill="#B45309"/>
          <circle cx="54" cy="34" r="7" fill="#FDE68A"/>
          <circle cx="106" cy="34" r="7" fill="#FDE68A"/>
          <circle cx="80" cy="54" r="26" fill="#D97706"/>
          <ellipse cx="80" cy="88" rx="26" ry="22" fill="#D97706"/>
          <ellipse cx="80" cy="60" rx="13" ry="10" fill="#FDE68A"/>
          <ellipse cx="80" cy="88" rx="14" ry="12" fill="#FDE68A"/>
          <circle cx="70" cy="49" r="3" fill="#1F2430"/>
          <circle cx="90" cy="49" r="3" fill="#1F2430"/>
          <ellipse cx="80" cy="57" rx="4.5" ry="3" fill="#1F2430"/>
          <polygon points="80,74 68,69 68,79" fill="#EA583C"/>
          <polygon points="80,74 92,69 92,79" fill="#EA583C"/>
        `);
      case 'rccar':
        return wrap(`
          <path d="M26 76L38 48H106L128 66L134 76V88H26V76Z" fill="#EA583C"/>
          <path d="M46 52H100L116 66H40L46 52Z" fill="#BAE6FD"/>
          <rect x="20" y="70" width="16" height="8" rx="4" fill="#FDE047"/>
          <circle cx="48" cy="88" r="14" fill="#1F2430"/>
          <circle cx="48" cy="88" r="6" fill="#E5E7EB"/>
          <circle cx="112" cy="88" r="14" fill="#1F2430"/>
          <circle cx="112" cy="88" r="6" fill="#E5E7EB"/>
        `);
      case 'robot':
        return wrap(`
          <line x1="80" y1="16" x2="80" y2="28" stroke="#1F2430" stroke-width="4" stroke-linecap="round"/>
          <circle cx="80" cy="14" r="5" fill="#F5A623"/>
          <rect x="54" y="28" width="52" height="34" rx="8" fill="#0F766E"/>
          <circle cx="68" cy="44" r="6" fill="#FDE047"/>
          <circle cx="92" cy="44" r="6" fill="#FDE047"/>
          <rect x="46" y="66" width="68" height="34" rx="10" fill="#0284C7"/>
          <rect x="64" y="74" width="32" height="16" rx="4" fill="#E0F2FE"/>
          <rect x="30" y="70" width="14" height="22" rx="6" fill="#F5A623"/>
          <rect x="116" y="70" width="14" height="22" rx="6" fill="#F5A623"/>
        `);
      case 'board':
        return wrap(`
          <rect x="38" y="20" width="84" height="80" rx="10" fill="#FFFFFF" stroke="#1F2430" stroke-width="4"/>
          <rect x="48" y="30" width="28" height="28" rx="4" fill="#EA583C"/>
          <rect x="84" y="30" width="28" height="28" rx="4" fill="#0F766E"/>
          <rect x="48" y="62" width="28" height="28" rx="4" fill="#F5A623"/>
          <rect x="84" y="62" width="28" height="28" rx="4" fill="#38BDF8"/>
          <circle cx="62" cy="44" r="5" fill="#FFFFFF"/>
          <circle cx="98" cy="76" r="5" fill="#FFFFFF"/>
        `);
      case 'caterpillar':
        return wrap(`
          <circle cx="40" cy="74" r="14" fill="#EA583C"/>
          <circle cx="64" cy="68" r="15" fill="#F5A623"/>
          <circle cx="88" cy="72" r="15" fill="#0F766E"/>
          <circle cx="114" cy="62" r="18" fill="#38BDF8"/>
          <circle cx="119" cy="57" r="3" fill="#1F2430"/>
          <path d="M110 44L104 30M120 44L128 30" stroke="#1F2430" stroke-width="3" stroke-linecap="round"/>
          <circle cx="104" cy="30" r="3.5" fill="#EA583C"/>
          <circle cx="128" cy="30" r="3.5" fill="#EA583C"/>
        `);
      case 'truck':
        return wrap(`
          <rect x="24" y="42" width="70" height="40" rx="8" fill="#EA583C"/>
          <path d="M94 52H122L134 68V82H94V52Z" fill="#F5A623"/>
          <rect x="102" y="57" width="18" height="12" rx="2" fill="#E0F2FE"/>
          <rect x="48" y="28" width="22" height="14" rx="4" fill="#FDE047"/>
          <circle cx="48" cy="86" r="12" fill="#1F2430"/>
          <circle cx="48" cy="86" r="5" fill="#FFFFFF"/>
          <circle cx="114" cy="86" r="12" fill="#1F2430"/>
          <circle cx="114" cy="86" r="5" fill="#FFFFFF"/>
        `);
      case 'dino':
        return wrap(`
          <path d="M44 92C44 64 56 44 76 44C94 44 106 32 116 32C126 32 132 42 126 52C120 62 112 62 112 76V94H44V92Z" fill="#0F766E"/>
          <polygon points="58,48 64,34 72,46" fill="#F5A623"/>
          <polygon points="74,44 82,30 88,42" fill="#F5A623"/>
          <circle cx="116" cy="41" r="3" fill="#FFFFFF"/>
          <circle cx="117" cy="41" r="1.5" fill="#1F2430"/>
          <ellipse cx="78" cy="76" rx="18" ry="12" fill="#99F6E4"/>
        `);
      case 'cube':
        return wrap(`
          <rect x="46" y="24" width="68" height="68" rx="8" fill="#1F2430"/>
          <rect x="51" y="29" width="18" height="18" rx="3" fill="#EA583C"/>
          <rect x="71" y="29" width="18" height="18" rx="3" fill="#F5A623"/>
          <rect x="91" y="29" width="18" height="18" rx="3" fill="#FFFFFF"/>
          <rect x="51" y="49" width="18" height="18" rx="3" fill="#38BDF8"/>
          <rect x="71" y="49" width="18" height="18" rx="3" fill="#0F766E"/>
          <rect x="91" y="49" width="18" height="18" rx="3" fill="#EA583C"/>
          <rect x="51" y="69" width="18" height="18" rx="3" fill="#F5A623"/>
          <rect x="71" y="69" width="18" height="18" rx="3" fill="#FFFFFF"/>
          <rect x="91" y="69" width="18" height="18" rx="3" fill="#0F766E"/>
        `);
      case 'tent':
        return wrap(`
          <polygon points="80,18 32,96 128,96" fill="#EA583C"/>
          <polygon points="80,18 58,96 102,96" fill="#FDE68A"/>
          <path d="M68 96L80 62L92 96H68Z" fill="#1F2430"/>
          <polygon points="80,10 80,22 96,16" fill="#0F766E"/>
        `);
      case 'cricket':
      default:
        return wrap(`
          <rect x="54" y="26" width="18" height="52" rx="6" transform="rotate(-22 54 26)" fill="#F5A623" stroke="#B45309" stroke-width="3"/>
          <rect x="48" y="16" width="8" height="20" rx="3" transform="rotate(-22 48 16)" fill="#1F2430"/>
          <circle cx="106" cy="76" r="14" fill="#EA583C"/>
          <path d="M96 68C102 74 108 78 116 82" stroke="#FFFFFF" stroke-width="2.5" stroke-dasharray="3 3"/>
        `);
    }
  }

  // State
  const STORAGE_KEY = 'ys_toy_world_state_v1';
  let state = {
    cart: [],
    selectedPin: '635104',
    selectedZone: 'bargur',
    filters: {
      query: '',
      category: 'all',
      age: 'all',
      sort: 'featured',
    },
  };

  function loadPersistedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.cart)) {
        state.cart = parsed.cart.filter(
          (item) => item && PRODUCTS.some((p) => p.id === item.id) && Number.isInteger(item.qty) && item.qty > 0
        );
      }
      if (typeof parsed.selectedPin === 'string' && /^\d{6}$/.test(parsed.selectedPin)) {
        state.selectedPin = parsed.selectedPin;
      }
      if (typeof parsed.selectedZone === 'string' && ZONES[parsed.selectedZone]) {
        state.selectedZone = parsed.selectedZone;
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          cart: state.cart,
          selectedPin: state.selectedPin,
          selectedZone: state.selectedZone,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }

  // Helpers
  const formatINR = (amount) => `₹${Number(amount).toLocaleString('en-IN')}`;

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // Toast Feedback
  const toastRegion = document.getElementById('toast-region');
  let toastTimer;
  function showToast(message) {
    if (!toastRegion) return;
    toastRegion.innerHTML = '';
    const pill = document.createElement('div');
    pill.className = 'toast-pill';
    pill.textContent = message;
    toastRegion.appendChild(pill);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastRegion.innerHTML = '';
    }, 2800);
  }

  // DOM References
  const productGrid = document.getElementById('product-grid');
  const emptyCatalog = document.getElementById('empty-catalog');
  const resultsCount = document.getElementById('results-count');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');
  const emptyResetBtn = document.getElementById('empty-reset-btn');
  const searchInput = document.getElementById('toy-search');
  const ageFilter = document.getElementById('age-filter');
  const sortSelect = document.getElementById('sort-select');
  const categoryButtons = document.querySelectorAll('.pill-btn[data-category]');

  const cartCountBadge = document.getElementById('cart-count');
  const openCartBtn = document.getElementById('open-cart-btn');
  const cartDialog = document.getElementById('cart-dialog');
  const cartView = document.getElementById('cart-view');
  const cartItemsContainer = document.getElementById('cart-items-container');
  const cartCheckoutPane = document.getElementById('cart-checkout-pane');
  const orderConfirmationView = document.getElementById('order-confirmation-view');

  const summarySubtotal = document.getElementById('summary-subtotal');
  const summaryZoneLabel = document.getElementById('summary-zone-label');
  const summaryDelivery = document.getElementById('summary-delivery');
  const summaryTotal = document.getElementById('summary-total');

  const quickViewDialog = document.getElementById('quick-view-dialog');
  const qvCategory = document.getElementById('qv-category');
  const qvVisual = document.getElementById('qv-visual');
  const qvTitle = document.getElementById('qv-title');
  const qvAge = document.getElementById('qv-age');
  const qvPrice = document.getElementById('qv-price');
  const qvDesc = document.getElementById('qv-desc');
  const qvHighlights = document.getElementById('qv-highlights');
  const qvAddBtn = document.getElementById('qv-add-btn');
  const qvWaLink = document.getElementById('qv-wa-link');

  const checkerForm = document.getElementById('location-checker-form');
  const checkerPinInput = document.getElementById('checker-pin');
  const checkerResult = document.getElementById('checker-result');
  const quickPinButtons = document.querySelectorAll('.chip-btn[data-pin]');

  const checkoutForm = document.getElementById('checkout-form');
  const custZoneSelect = document.getElementById('cust-zone');
  const custPinInput = document.getElementById('cust-pin');
  const payOnlineRadio = document.getElementById('pay-online');
  const payCodRadio = document.getElementById('pay-cod');
  const codOptionWrap = document.getElementById('cod-option-wrap');
  const codSubtext = document.getElementById('cod-subtext');
  const paymentEligibilityNote = document.getElementById('payment-eligibility-note');

  // Render Catalog
  function getFilteredProducts() {
    const q = state.filters.query.trim().toLowerCase();
    const cat = state.filters.category;
    const age = state.filters.age;
    const sort = state.filters.sort;

    let list = PRODUCTS.filter((p) => {
      if (cat !== 'all' && p.category !== cat) return false;
      if (age !== 'all') {
        const productAges = p.ages || [p.ageGroup];
        if (!productAges.includes(age)) return false;
      }
      if (q) {
        const hay = `${p.name} ${p.shortDesc} ${CATEGORY_LABELS[p.category]}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sort === 'name-asc') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }

  function renderCatalog() {
    const items = getFilteredProducts();
    const hasFilters =
      state.filters.query.trim() !== '' ||
      state.filters.category !== 'all' ||
      state.filters.age !== 'all' ||
      state.filters.sort !== 'featured';

    resetFiltersBtn.hidden = !hasFilters;
    resultsCount.textContent = `Showing ${items.length} ${items.length === 1 ? 'toy' : 'toys'}`;

    if (items.length === 0) {
      productGrid.innerHTML = '';
      emptyCatalog.hidden = false;
      return;
    }

    emptyCatalog.hidden = true;
    productGrid.innerHTML = items
      .map(
        (p) => `
      <article class="product-card" style="--card-tint: ${p.tint};">
        <div class="card-media">
          <span class="card-age-tag">${escapeHtml(p.ageLabel)}</span>
          ${p.badge ? `<span class="card-badge-tag">${escapeHtml(p.badge)}</span>` : ''}
          ${getProductSvg(p.artType, true)}
        </div>
        <div class="card-body">
          <span class="card-category">${escapeHtml(CATEGORY_LABELS[p.category])}</span>
          <h3 class="card-title">${escapeHtml(p.name)}</h3>
          <p class="card-desc">${escapeHtml(p.shortDesc)}</p>
        </div>
        <div class="card-footer">
          <span class="card-price">${formatINR(p.price)}</span>
          <div class="card-actions">
            <button type="button" class="btn btn-outline btn-sm" data-quick-view="${p.id}" aria-label="View details for ${escapeHtml(p.name)}">
              Details
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-add-cart="${p.id}" aria-label="Add ${escapeHtml(p.name)} to cart">
              + Add
            </button>
          </div>
        </div>
      </article>
    `
      )
      .join('');
  }

  function resetAllFilters() {
    state.filters = { query: '', category: 'all', age: 'all', sort: 'featured' };
    searchInput.value = '';
    ageFilter.value = 'all';
    sortSelect.value = 'featured';
    categoryButtons.forEach((btn) => {
      const active = btn.dataset.category === 'all';
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    renderCatalog();
  }

  // Cart Operations
  function getCartTotals() {
    const subtotal = state.cart.reduce((sum, item) => {
      const prod = PRODUCTS.find((p) => p.id === item.id);
      return sum + (prod ? prod.price * item.qty : 0);
    }, 0);
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);

    const activeZoneKey = custZoneSelect.value || state.selectedZone;
    const zone = ZONES[activeZoneKey] || ZONES.bargur;

    let deliveryFee = 0;
    let isFreeDelivery = false;
    if (subtotal > 0) {
      if (subtotal >= zone.freeAbove) {
        deliveryFee = 0;
        isFreeDelivery = true;
      } else {
        deliveryFee = zone.fee;
      }
    }

    let codAllowed = zone.codAllowed;
    let codReason = zone.codNote;
    if (zone.codMaxOrder && subtotal > zone.codMaxOrder) {
      codAllowed = false;
      codReason = `Orders above ${formatINR(zone.codMaxOrder)} in ${zone.label} require Online Payment.`;
    }

    return {
      subtotal,
      totalCount,
      zone,
      deliveryFee,
      isFreeDelivery,
      total: subtotal + deliveryFee,
      codAllowed,
      codReason,
    };
  }

  function addToCart(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const existing = state.cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ id: productId, qty: 1 });
    }
    saveState();
    updateCartUI();
    showToast(`Added "${product.name}" to cart`);
  }

  function updateItemQty(productId, delta) {
    const idx = state.cart.findIndex((item) => item.id === productId);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    saveState();
    updateCartUI();
  }

  function updatePaymentAvailability(totals) {
    if (!payCodRadio || !payOnlineRadio) return;
    if (totals.codAllowed) {
      payCodRadio.disabled = false;
      codOptionWrap.classList.remove('is-disabled');
      codSubtext.textContent = totals.codReason;
    } else {
      payCodRadio.disabled = true;
      if (payCodRadio.checked) {
        payOnlineRadio.checked = true;
      }
      codOptionWrap.classList.add('is-disabled');
      codSubtext.textContent = `Unavailable: ${totals.codReason}`;
    }
    paymentEligibilityNote.textContent = `${totals.zone.label} (${totals.zone.eta}) — ${totals.codReason}`;
  }

  function updateCartUI() {
    const totals = getCartTotals();
    cartCountBadge.textContent = String(totals.totalCount);

    if (state.cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="cart-empty-box">
          <p><strong>Your toy cart is empty.</strong></p>
          <p>Browse our collection and add your favorite toys to place an order.</p>
          <button type="button" id="empty-cart-browse" class="btn btn-primary">Browse Toys</button>
        </div>
      `;
      cartCheckoutPane.hidden = true;
      const browseBtn = document.getElementById('empty-cart-browse');
      if (browseBtn) {
        browseBtn.addEventListener('click', () => cartDialog.close('browse'));
      }
      return;
    }

    cartCheckoutPane.hidden = false;
    cartItemsContainer.innerHTML = state.cart
      .map((item) => {
        const prod = PRODUCTS.find((p) => p.id === item.id);
        if (!prod) return '';
        return `
          <div class="cart-item">
            <div class="cart-thumb" style="background: ${prod.tint};">
              ${getProductSvg(prod.artType, true)}
            </div>
            <div class="cart-item-info">
              <h2>${escapeHtml(prod.name)}</h2>
              <p class="cart-item-price">${formatINR(prod.price)} each · Line: ${formatINR(prod.price * item.qty)}</p>
            </div>
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-qty-dec="${prod.id}" aria-label="Decrease quantity of ${escapeHtml(prod.name)}">−</button>
              <span class="qty-val" aria-label="Quantity">${item.qty}</span>
              <button type="button" class="qty-btn" data-qty-inc="${prod.id}" aria-label="Increase quantity of ${escapeHtml(prod.name)}">+</button>
            </div>
          </div>
        `;
      })
      .join('');

    summarySubtotal.textContent = formatINR(totals.subtotal);
    summaryZoneLabel.textContent = totals.zone.label.split('·')[1]?.trim() || totals.zone.label;
    summaryDelivery.textContent = totals.isFreeDelivery
      ? 'FREE'
      : `${formatINR(totals.deliveryFee)} (Free over ${formatINR(totals.zone.freeAbove)})`;
    summaryTotal.textContent = formatINR(totals.total);

    updatePaymentAvailability(totals);
  }

  // Location Checker UI
  function renderCheckerResult(zoneInfo) {
    if (!zoneInfo) {
      checkerResult.innerHTML = `
        <h3>Check Your PIN Code</h3>
        <p>Enter a valid 6-digit Indian PIN code (e.g., <strong>635104</strong> for Bargur) to see delivery speed, fee, and Cash on Delivery eligibility.</p>
      `;
      return;
    }

    checkerResult.innerHTML = `
      <h3>${escapeHtml(zoneInfo.label)} — PIN ${escapeHtml(zoneInfo.pin)}</h3>
      <p>${escapeHtml(zoneInfo.placeHint)} · Estimated delivery: <strong>${escapeHtml(zoneInfo.eta)}</strong></p>
      <div class="checker-badges">
        <span class="status-pill status-pill-yes">Online Payment: Available</span>
        <span class="status-pill ${zoneInfo.codAllowed ? 'status-pill-yes' : 'status-pill-warn'}">
          Cash on Delivery: ${zoneInfo.codAllowed ? 'Eligible' : 'Not Available'}
        </span>
      </div>
      <p>
        Delivery fee: <strong>${formatINR(zoneInfo.fee)}</strong> (Free on orders above <strong>${formatINR(zoneInfo.freeAbove)}</strong>).<br>
        <small>${escapeHtml(zoneInfo.codNote)}</small>
      </p>
    `;
  }

  function applyLocationToCheckout(zoneKey, pin) {
    state.selectedZone = zoneKey;
    if (pin && /^\d{6}$/.test(pin)) {
      state.selectedPin = pin;
      custPinInput.value = pin;
      checkerPinInput.value = pin;
    }
    custZoneSelect.value = zoneKey;
    saveState();
    updateCartUI();
  }

  // Quick View Modal
  let activeQuickViewId = null;
  function openQuickView(productId) {
    const p = PRODUCTS.find((item) => item.id === productId);
    if (!p) return;
    activeQuickViewId = p.id;
    qvCategory.textContent = CATEGORY_LABELS[p.category];
    qvTitle.textContent = p.name;
    qvAge.textContent = `Ages ${p.ageLabel}`;
    qvPrice.textContent = formatINR(p.price);
    qvDesc.textContent = p.shortDesc;
    qvVisual.style.background = p.tint;
    qvVisual.innerHTML = getProductSvg(p.artType, true);
    qvHighlights.innerHTML = p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('');
    const waText = encodeURIComponent(`Hello Yuvaraj, I am interested in "${p.name}" (${formatINR(p.price)}) from YS Toy World.`);
    qvWaLink.href = `https://wa.me/${STORE.whatsapp}?text=${waText}`;
    quickViewDialog.showModal();
  }

  qvAddBtn.addEventListener('click', () => {
    if (!activeQuickViewId) return;
    addToCart(activeQuickViewId);
    quickViewDialog.close('added');
  });

  // Dialog close reset & closedby fallback (following dialog & light-dismiss-a-dialog guides)
  [quickViewDialog, cartDialog].forEach((dlg) => {
    dlg.addEventListener('close', () => {
      dlg.returnValue = '';
    });
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outsideDialog = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outsideDialog(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outsideDialog(e, dialog)) dialog.close();
      });
    }
  }

  // Mobile Navigation Drawer (following navigation-drawer guide)
  const drawer = document.getElementById('mobile-drawer');
  const drawerOpenBtn = document.getElementById('drawer-open');
  const drawerCloseBtn = document.getElementById('drawer-close');
  const drawerScroller = drawer?.querySelector('.Drawer-scroller');
  const drawerSheet = drawer?.querySelector('.Drawer-sheet');

  if (drawer && drawerOpenBtn && drawerCloseBtn && drawerScroller && drawerSheet) {
    const openDrawer = async () => {
      drawer.showModal();
      if (!CSS.supports('scroll-initial-target', 'nearest')) {
        drawerScroller.scrollTo({ left: drawerScroller.offsetWidth, behavior: 'instant' });
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      }
      drawerScroller.scrollTo({ left: 0, behavior: 'auto' });
    };

    const closeDrawer = () => {
      drawerScroller.scrollTo({ left: drawerScroller.offsetWidth, behavior: 'auto' });
    };

    const visibleThreshold = 1 / Math.max(window.innerWidth, 320);
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && drawer.open) {
          drawer.close();
          drawerOpenBtn.setAttribute('aria-expanded', 'false');
        }
        if (entry.intersectionRatio >= 0.99) {
          drawerOpenBtn.setAttribute('aria-expanded', 'true');
        }
      },
      { root: drawer, threshold: [visibleThreshold, 1] }
    );
    observer.observe(drawerSheet);

    if (!CSS.supports('animation-timeline: scroll()')) {
      drawerScroller.addEventListener('scroll', () => {
        const width = drawerSheet.offsetWidth || 1;
        const ratio = Math.max(0, Math.min(1, 1 - drawerScroller.scrollLeft / width));
        drawer.style.setProperty('--drawer-backdrop', String(ratio));
      });
    }

    drawerOpenBtn.addEventListener('click', openDrawer);
    drawerCloseBtn.addEventListener('click', closeDrawer);
    drawer.addEventListener('click', (event) => {
      if (!drawerSheet.contains(event.target)) closeDrawer();
    });
    drawer.addEventListener('cancel', (event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeDrawer();
      }
    });
    drawer.querySelectorAll('.drawer-nav-link').forEach((link) => {
      link.addEventListener('click', () => closeDrawer());
    });
  }

  // Accessible Error Announcement & :user-invalid ARIA Sync (from accessible-error-announcement & validate-input-after-interaction)
  const linkError = (el, shown) => {
    const errorId = el.dataset?.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);
  let announceTimer;
  let announcedField;

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => n.replaceWith(`${n.getAttribute('aria-label')}: `));
    return copy.textContent.replace(/\s+/g, ' ').trim();
  };

  const announceError = (el) => {
    const error = document.getElementById(el.dataset.error);
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 500);
  };

  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
  const dirtyState = new WeakMap();
  const flagged = new WeakSet();
  const announced = new WeakSet();

  const syncAria = (el, announce = false) => {
    if (!el.matches?.('input, select, textarea')) return;
    const invalid = supportsUserInvalid
      ? el.matches(':user-invalid')
      : el.classList.contains('user-invalid-fallback');
    if (invalid) {
      if (announce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  if (!supportsUserInvalid) {
    const updateFallbackState = (input) => {
      const isValid = input.validity.valid;
      input.classList.toggle('user-invalid-fallback', !isValid);
      input.classList.toggle('user-valid-fallback', isValid);
      syncAria(input, !isValid);
    };
    const handleFallback = (event) => {
      const input = event.target;
      if (event.type === 'reset') {
        for (const control of input.elements || []) {
          dirtyState.delete(control);
          control.classList.remove('user-invalid-fallback', 'user-valid-fallback');
          if (control.matches?.('input, select, textarea')) syncAria(control);
        }
        return;
      }
      if (!input.checkValidity) return;
      if (event.type === 'invalid') {
        dirtyState.set(input, { hasInteracted: true, hasBlurred: true });
        updateFallbackState(input);
        return;
      }
      if (event.type === 'input' || event.type === 'change') {
        const s = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
        s.hasInteracted = true;
        dirtyState.set(input, s);
        if (s.hasBlurred) updateFallbackState(input);
      } else if (event.type === 'blur') {
        const s = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
        s.hasBlurred = true;
        dirtyState.set(input, s);
        if (s.hasInteracted) updateFallbackState(input);
      }
    };
    document.addEventListener('blur', handleFallback, true);
    document.addEventListener('input', handleFallback);
    document.addEventListener('change', handleFallback);
    document.addEventListener('invalid', handleFallback, true);
    document.addEventListener('reset', handleFallback, true);
  }

  document.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));
  document.addEventListener('blur', (e) => syncAria(e.target, true), true);
  document.addEventListener('input', (e) => {
    if (e.target.hasAttribute?.('aria-invalid')) syncAria(e.target);
  });
  document.addEventListener('change', (e) => syncAria(e.target, true), true);
  document.addEventListener(
    'invalid',
    (e) => {
      announced.add(e.target);
      syncAria(e.target);
    },
    true
  );
  document.addEventListener(
    'reset',
    (e) => {
      setTimeout(() => [...e.target.elements].forEach((el) => syncAria(el)));
    },
    true
  );

  // Event Wiring: Catalog Filters
  searchInput.addEventListener('input', (e) => {
    state.filters.query = e.target.value;
    renderCatalog();
  });

  document.getElementById('filter-form').addEventListener('submit', (e) => {
    e.preventDefault();
  });

  ageFilter.addEventListener('change', (e) => {
    state.filters.age = e.target.value;
    renderCatalog();
  });

  sortSelect.addEventListener('change', (e) => {
    state.filters.sort = e.target.value;
    renderCatalog();
  });

  categoryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filters.category = btn.dataset.category;
      categoryButtons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('is-active', isCurrent);
        b.setAttribute('aria-pressed', String(isCurrent));
      });
      renderCatalog();
    });
  });

  resetFiltersBtn.addEventListener('click', resetAllFilters);
  emptyResetBtn.addEventListener('click', resetAllFilters);

  // Product Grid Click Delegation
  productGrid.addEventListener('click', (e) => {
    const qvBtn = e.target.closest('[data-quick-view]');
    if (qvBtn) {
      openQuickView(qvBtn.dataset.quickView);
      return;
    }
    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      addToCart(addBtn.dataset.addCart);
    }
  });

  // Cart Modal Controls
  openCartBtn.addEventListener('click', () => {
    cartView.hidden = false;
    orderConfirmationView.hidden = true;
    updateCartUI();
    cartDialog.showModal();
  });

  cartItemsContainer.addEventListener('click', (e) => {
    const incBtn = e.target.closest('[data-qty-inc]');
    if (incBtn) {
      updateItemQty(incBtn.dataset.qtyInc, 1);
      return;
    }
    const decBtn = e.target.closest('[data-qty-dec]');
    if (decBtn) {
      updateItemQty(decBtn.dataset.qtyDec, -1);
    }
  });

  // Location Checker Events
  checkerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!checkerPinInput.checkValidity()) {
      checkerPinInput.focus();
      return;
    }
    const info = resolveZoneFromPin(checkerPinInput.value);
    if (!info) {
      checkerPinInput.setCustomValidity('Please enter a valid 6-digit Indian PIN code.');
      checkerPinInput.reportValidity();
      return;
    }
    checkerPinInput.setCustomValidity('');
    renderCheckerResult(info);
    applyLocationToCheckout(info.key, info.pin);
    showToast(`Location updated: ${info.label}`);
  });

  checkerPinInput.addEventListener('input', () => {
    checkerPinInput.setCustomValidity('');
  });

  quickPinButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const pin = btn.dataset.pin;
      checkerPinInput.value = pin;
      checkerPinInput.setCustomValidity('');
      const info = resolveZoneFromPin(pin);
      renderCheckerResult(info);
      if (info) {
        applyLocationToCheckout(info.key, info.pin);
        syncAria(checkerPinInput);
      }
    });
  });

  // Checkout Location <-> Zone Sync
  custZoneSelect.addEventListener('change', () => {
    if (ZONES[custZoneSelect.value]) {
      state.selectedZone = custZoneSelect.value;
      saveState();
      updateCartUI();
    }
  });

  custPinInput.addEventListener('input', () => {
    const val = custPinInput.value.trim();
    if (/^\d{6}$/.test(val)) {
      const resolved = resolveZoneFromPin(val);
      if (resolved) {
        state.selectedPin = val;
        state.selectedZone = resolved.key;
        custZoneSelect.value = resolved.key;
        checkerPinInput.value = val;
        renderCheckerResult(resolved);
        saveState();
        updateCartUI();
      }
    }
  });

  // Checkout Submission -> Formatted Receipt + WhatsApp / Email Dispatch
  const confOrderId = document.getElementById('conf-order-id');
  const confSummaryText = document.getElementById('conf-summary-text');
  const confWaBtn = document.getElementById('conf-wa-btn');
  const confEmailBtn = document.getElementById('conf-email-btn');
  const confCopyBtn = document.getElementById('conf-copy-btn');
  const confNewOrderBtn = document.getElementById('conf-new-order-btn');

  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!checkoutForm.checkValidity()) {
      const firstInvalid = checkoutForm.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const totals = getCartTotals();
    const formData = new FormData(checkoutForm);
    const fullName = String(formData.get('fullName') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const pin = String(formData.get('postalCode') || '').trim();
    const address = String(formData.get('address') || '').trim();
    const paymentMethod = String(formData.get('paymentMethod') || '').trim();
    const notes = String(formData.get('notes') || '').trim();

    const orderId = `YS-${Math.floor(100000 + Math.random() * 900000)}`;
    const itemLines = state.cart
      .map((item) => {
        const prod = PRODUCTS.find((p) => p.id === item.id);
        return prod ? `• ${prod.name} × ${item.qty} = ${formatINR(prod.price * item.qty)}` : '';
      })
      .filter(Boolean)
      .join('\n');

    const receiptText = [
      `NEW ORDER — ${STORE.name}`,
      `Order Ref: ${orderId}`,
      `Store Owner: ${STORE.owner} (${STORE.location})`,
      `----------------------------------------`,
      `Customer: ${fullName}`,
      `Phone / WhatsApp: ${phone}`,
      email ? `Email: ${email}` : null,
      `Delivery Area: ${totals.zone.label} (${totals.zone.eta})`,
      `PIN Code: ${pin}`,
      `Address: ${address}`,
      notes ? `Note: ${notes}` : null,
      `----------------------------------------`,
      `Items:`,
      itemLines,
      `----------------------------------------`,
      `Subtotal: ${formatINR(totals.subtotal)}`,
      `Delivery: ${totals.isFreeDelivery ? 'FREE' : formatINR(totals.deliveryFee)}`,
      `Total Payable: ${formatINR(totals.total)}`,
      `Payment Method: ${paymentMethod}`,
    ]
      .filter(Boolean)
      .join('\n');

    confOrderId.textContent = orderId;
    confSummaryText.textContent = receiptText;

    const encodedWa = encodeURIComponent(receiptText);
    confWaBtn.href = `https://wa.me/${STORE.whatsapp}?text=${encodedWa}`;

    const emailSubject = encodeURIComponent(`New Toy Order ${orderId} - ${fullName}`);
    const emailBody = encodeURIComponent(receiptText);
    confEmailBtn.href = `mailto:${STORE.email}?subject=${emailSubject}&body=${emailBody}`;

    cartView.hidden = true;
    orderConfirmationView.hidden = false;
    confOrderId.closest('.order-confirmation').scrollTop = 0;
  });

  confCopyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(confSummaryText.textContent);
      showToast('Order summary copied!');
    } catch {
      showToast('Please select and copy the summary above.');
    }
  });

  confNewOrderBtn.addEventListener('click', () => {
    state.cart = [];
    saveState();
    checkoutForm.reset();
    custZoneSelect.value = state.selectedZone;
    custPinInput.value = state.selectedPin;
    updateCartUI();
    cartDialog.close('completed');
    showToast('Cart cleared — ready for your next order!');
  });

  // Initial Boot
  loadStoreSettings();
  loadPersistedState();
  checkerPinInput.value = state.selectedPin;
  custPinInput.value = state.selectedPin;
  custZoneSelect.value = state.selectedZone;
  renderCheckerResult(resolveZoneFromPin(state.selectedPin));
  renderCatalog();
  updateCartUI();
})();
