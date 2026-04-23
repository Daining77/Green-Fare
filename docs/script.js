// ============================================================
// GREEN FARE DEMO — v4/script.js
//
// v4 additions over v3:
// - Updated discounts: Walk = Bike = $2.50, Transit = $0.75, Drive = $0
// - 4-digit pickup code generated at order confirmation
// - Fulfillment status timeline with auto-advancing demo progress
// - Pickup-specific result: code + timeline + location card
// - Delivery-specific result: timeline + eco-courier context
//
// Fixed origin: CCA San Francisco campus
//   1111 8th St, San Francisco, CA 94107
//
// Restaurants: 5 fixed nearby destinations. No live geolocation.
// ============================================================


// ============================================================
// CONSTANTS
// ============================================================

const ORIGIN_LABEL   = 'CCA Campus, SF';
const ORIGIN_ENCODED = '1111+8th+St,+San+Francisco,+CA+94107';

const DIRFLG     = { walk: 'w', bike: 'b', transit: 'r', drive: 'd' };
const TRAVELMODE = { walk: 'walking', bike: 'bicycling', transit: 'transit', drive: 'driving' };

const MODE_LABELS = {
  walk:    'Walking directions',
  bike:    'E-Bike directions',
  transit: 'Transit directions',
  drive:   'Driving directions',
};


// ============================================================
// DATA — Restaurants
// ============================================================

const RESTAURANTS = [
  {
    id: 'sizzling_pot_king',
    name: 'Sizzling Pot King',
    cuisine: 'Chinese · Dry Pot',
    rating: 4.7, reviews: 312,
    deliveryTime: '25–35 min', deliveryFee: 0.99,
    greenScore: 78, distance: '0.2 mi',
    address: '139 8th St, San Francisco, CA 94103',
    addressDisplay: '139 8th St, SF',
    addressEncoded: '139+8th+St,+San+Francisco,+CA+94103',
    tags: ['local'],
    filterTags: ['green-fare', 'walk-pickup'],
    deliveryMethods: ['standard', 'bike', 'walk'],
    gradient: 'linear-gradient(145deg, #F5A623 0%, #C0392B 100%)',
    cardImg: '../assets/restaurants/sizzling_pot_king/food/house_special_eggplant.jpg',
    coverImg: '../assets/restaurants/sizzling_pot_king/food/grilled_shrimp_pot.jpg.jpeg',
    emoji: '🫕', promo: null, featured: true,
    menuItems: [
      { id: 'spk_shrimp',   name: 'Grilled Shrimp Pot',    description: 'Juicy shrimp in house dry-pot sauce with seasonal vegetables and glass noodles',  price: 18.50, carbonLevel: 'medium', carbonGrams: 850, labels: [],               popular: true,  img: '../assets/restaurants/sizzling_pot_king/food/grilled_shrimp_pot.jpg.jpeg' },
      { id: 'spk_eggplant', name: 'House Special Eggplant', description: 'Wok-fried eggplant with garlic, chili, and fermented black bean sauce',            price: 13.00, carbonLevel: 'low',    carbonGrams: 290, labels: ['plant-based'],   popular: false, img: '../assets/restaurants/sizzling_pot_king/food/house_special_eggplant.jpg' },
      { id: 'spk_mochi',    name: 'Pumpkin Mochi Cake',     description: 'Pan-fried mochi cake with sweet pumpkin filling and toasted sesame',               price: 8.50,  carbonLevel: 'low',    carbonGrams: 180, labels: ['plant-based'],   popular: true,  img: '../assets/restaurants/sizzling_pot_king/food/pumpkin_mochi_cake.jpg' },
      { id: 'spk_tofu',     name: 'Special Tamago Tofu',    description: 'Silken egg tofu with savory sauce, house garnish, and scallion oil',               price: 9.50,  carbonLevel: 'low',    carbonGrams: 210, labels: [],               popular: false, img: '../assets/restaurants/sizzling_pot_king/food/specal_tamago_tofu.jpg' },
    ],
  },
  {
    id: 'ushi_taro_ramen_soma',
    name: 'Ushi Taro Ramen SOMA',
    cuisine: 'Japanese · Ramen',
    rating: 4.5, reviews: 198,
    deliveryTime: '30–45 min', deliveryFee: 0.99,
    greenScore: 72, distance: '0.4 mi',
    address: '343 8th St, San Francisco, CA 94103',
    addressDisplay: '343 8th St, SF',
    addressEncoded: '343+8th+St,+San+Francisco,+CA+94103',
    tags: ['local'],
    filterTags: ['green-fare', 'walk-pickup'],
    deliveryMethods: ['standard', 'bike', 'walk'],
    gradient: 'linear-gradient(145deg, #F9B5C4 0%, #C2185B 100%)',
    cardImg: '../assets/restaurants/ushi_taro_ramen_soma/food/creamy_beef_ramen_with_bone.jpg',
    coverImg: null,
    emoji: '🍜', promo: null, featured: false,
    menuItems: [
      { id: 'utr_ramen',    name: 'Creamy Beef Ramen',  description: 'Rich tonkotsu-style broth with slow-braised beef, bone marrow, and soft-boiled egg', price: 17.00, carbonLevel: 'high',   carbonGrams: 1400, labels: [],               popular: true,  img: '../assets/restaurants/ushi_taro_ramen_soma/food/creamy_beef_ramen_with_bone.jpg' },
      { id: 'utr_gyoza',    name: 'Gyoza',              description: 'Pan-fried pork and cabbage dumplings with ponzu dipping sauce',                       price: 9.00,  carbonLevel: 'medium', carbonGrams: 620,  labels: [],               popular: true,  img: '../assets/restaurants/ushi_taro_ramen_soma/food/gyoza.png' },
      { id: 'utr_agedashi', name: 'Agedashi Tofu',      description: 'Lightly battered tofu in dashi broth with grated daikon and bonito flakes',          price: 8.50,  carbonLevel: 'low',    carbonGrams: 230,  labels: ['plant-based'],  popular: false, img: '../assets/restaurants/ushi_taro_ramen_soma/food/agedashi_tofu.png' },
      { id: 'utr_mushroom', name: 'Crispy Mushroom',    description: 'Tempura-fried mixed mushrooms with seasoned salt and lemon',                         price: 9.50,  carbonLevel: 'low',    carbonGrams: 200,  labels: ['plant-based'],  popular: false, img: '../assets/restaurants/ushi_taro_ramen_soma/food/crispy_mushroom.png' },
      { id: 'utr_edamame',  name: 'Edamame',            description: 'Salted steamed edamame with sesame oil',                                             price: 5.50,  carbonLevel: 'low',    carbonGrams: 120,  labels: ['plant-based', 'local'], popular: false, img: '../assets/restaurants/ushi_taro_ramen_soma/food/edamame.png' },
    ],
  },
  {
    id: 'delancey_street_restaurant',
    name: 'Delancey Street Restaurant',
    cuisine: 'American',
    rating: 4.4, reviews: 276,
    deliveryTime: '35–50 min', deliveryFee: 1.49,
    greenScore: 48, distance: '1.4 mi',
    address: '600 The Embarcadero, San Francisco, CA 94107',
    addressDisplay: '600 The Embarcadero, SF',
    addressEncoded: '600+The+Embarcadero,+San+Francisco,+CA+94107',
    tags: ['local'],
    filterTags: [],
    deliveryMethods: ['standard', 'bike'],
    gradient: 'linear-gradient(145deg, #FFCC80 0%, #E65100 100%)',
    cardImg: '../assets/restaurants/delancey_street_restaurant/food/kimis_pasta_pesto.png',
    coverImg: null,
    emoji: '🍽️', promo: null, featured: false,
    menuItems: [
      { id: 'dsr_pasta',   name: "Kimi's Pasta Pesto", description: 'House-made pasta with basil pesto, toasted pine nuts, and shaved parmesan',          price: 15.00, carbonLevel: 'medium', carbonGrams: 680, labels: ['local'],  popular: true,  img: '../assets/restaurants/delancey_street_restaurant/food/kimis_pasta_pesto.png' },
      { id: 'dsr_toast',   name: 'French Toast',        description: 'Thick-cut brioche French toast with maple syrup and fresh seasonal berries',         price: 12.00, carbonLevel: 'low',    carbonGrams: 420, labels: [],        popular: false, img: '../assets/restaurants/delancey_street_restaurant/food/french_toast.png' },
      { id: 'dsr_mussels', name: 'Steamed Mussels',     description: 'PNW mussels steamed in white wine, garlic, and herbs with crusty sourdough bread',  price: 17.50, carbonLevel: 'medium', carbonGrams: 720, labels: ['local'], popular: true,  img: '../assets/restaurants/delancey_street_restaurant/food/steamed _mussels.png' },
    ],
  },
  {
    id: 'benu',
    name: 'Benu',
    cuisine: 'Asian Contemporary',
    rating: 4.9, reviews: 512,
    deliveryTime: '40–55 min', deliveryFee: 2.99,
    greenScore: 91, distance: '0.8 mi',
    address: '22 Hawthorne St, San Francisco, CA 94105',
    addressDisplay: '22 Hawthorne St, SF',
    addressEncoded: '22+Hawthorne+St,+San+Francisco,+CA+94105',
    tags: ['low-carbon', 'local'],
    filterTags: ['green-fare', 'low-carbon'],
    deliveryMethods: ['standard', 'bike', 'walk'],
    gradient: 'linear-gradient(145deg, #2C2C2C 0%, #1A1918 100%)',
    cardImg: '../assets/restaurants/benu/cover/cover.webp',
    coverImg: '../assets/restaurants/benu/cover/cover.webp',
    emoji: '✦', promo: 'Michelin ✦✦✦', featured: true,
    menuItems: [
      { id: 'benu_mackerel', name: 'Lightly Cured Horse Mackerel',         description: 'Cured in-house with seasonal aromatics, citrus, and fermented elements',                    price: 28.00, carbonLevel: 'low', carbonGrams: 390, labels: ['low-carbon', 'local'], popular: true,  img: '../assets/restaurants/benu/food/lightly_cured_horse_mackerel.webp' },
      { id: 'benu_mulhwe',   name: 'Mulhwe with Iced Kimchi Broth',        description: 'Korean-style chilled raw fish in iced water kimchi broth with seasonal garnish',            price: 32.00, carbonLevel: 'low', carbonGrams: 340, labels: ['low-carbon'],           popular: true,  img: '../assets/restaurants/benu/food/mulhwe_with_iced_water_kimchi_broth .webp' },
      { id: 'benu_tofu',     name: 'Spring Chrysanthemum Tofu Soup',       description: 'Silken tofu in delicate chrysanthemum broth with spring vegetables and sesame oil',         price: 24.00, carbonLevel: 'low', carbonGrams: 210, labels: ['plant-based', 'low-carbon'], popular: false, img: '../assets/restaurants/benu/food/spring_chrysanthemum_tofu _soup.webp' },
    ],
  },
];


// ============================================================
// DATA — Delivery methods (pickup discount deferred to routes)
// ============================================================

const DELIVERY_DATA = {
  standard: { label: 'Car delivery',  co2Saved: 0,   discount: 0,    points: 0,  fee: 0.99, eta: '30–45 min' },
  bike:     { label: 'E-Bike delivery', co2Saved: 180, discount: 0,    points: 20, fee: 0.99, eta: '40–50 min' },
  walk:     { label: 'Pickup',        co2Saved: 0,   discount: 0,    points: 0,  fee: 0.00, eta: '~15 min ready' },
};

const PACKAGING_DATA = {
  default:  { label: 'Single-use pkg',     plasticLabel: 'standard',     plasticPct: 0,   points: 0,  co2Saved: 0  },
  reduced:  { label: 'Reduced packaging',  plasticLabel: '−45g plastic', plasticPct: 45,  points: 10, co2Saved: 0  },
  reusable: { label: 'Reusable container', plasticLabel: '100% less',    plasticPct: 100, points: 30, co2Saved: 85 },
};

const POINTS_PER_LOW_CARBON_ITEM = 10;
const BASE_POINTS = 220;


// ============================================================
// DATA — Route presets (per restaurant, from CCA SF campus)
// v4 update: Walk = $2.50 (zero-carbon), E-Bike = $2.50 (near-zero, ~5g CO₂/mile)
//            Transit = $0.75, Drive = $0
// ============================================================

const ROUTE_PRESETS = {
  'sizzling_pot_king': [
    { id: 'walk',    mode: 'Walk',    time: '4 min',  distance: '0.2 mi', co2g: 0,   gfScore: 99, discount: 2.50, points: 40, best: true  },
    { id: 'bike',    mode: 'E-Bike',  time: '2 min',  distance: '0.2 mi', co2g: 4,   gfScore: 94, discount: 2.50, points: 40, best: false },
    { id: 'transit', mode: 'Transit', time: '10 min', distance: '0.5 mi', co2g: 60,  gfScore: 73, discount: 0.75, points: 15, best: false },
    { id: 'drive',   mode: 'Drive',   time: '3 min',  distance: '0.3 mi', co2g: 110, gfScore: 31, discount: 0,    points: 0,  best: false },
  ],
  'ushi_taro_ramen_soma': [
    { id: 'walk',    mode: 'Walk',    time: '8 min',  distance: '0.4 mi', co2g: 0,   gfScore: 98, discount: 2.50, points: 40, best: true  },
    { id: 'bike',    mode: 'E-Bike',  time: '4 min',  distance: '0.4 mi', co2g: 6,   gfScore: 92, discount: 2.50, points: 40, best: false },
    { id: 'transit', mode: 'Transit', time: '12 min', distance: '0.7 mi', co2g: 80,  gfScore: 70, discount: 0.75, points: 15, best: false },
    { id: 'drive',   mode: 'Drive',   time: '4 min',  distance: '0.5 mi', co2g: 175, gfScore: 26, discount: 0,    points: 0,  best: false },
  ],
  'delancey_street_restaurant': [
    { id: 'walk',    mode: 'Walk',    time: '28 min', distance: '1.4 mi', co2g: 0,   gfScore: 95, discount: 2.50, points: 40, best: true  },
    { id: 'bike',    mode: 'E-Bike',  time: '14 min', distance: '1.4 mi', co2g: 12,  gfScore: 89, discount: 2.50, points: 40, best: false },
    { id: 'transit', mode: 'Transit', time: '22 min', distance: '1.7 mi', co2g: 145, gfScore: 63, discount: 0.75, points: 15, best: false },
    { id: 'drive',   mode: 'Drive',   time: '10 min', distance: '1.6 mi', co2g: 390, gfScore: 18, discount: 0,    points: 0,  best: false },
  ],
  'benu': [
    { id: 'walk',    mode: 'Walk',    time: '16 min', distance: '0.8 mi', co2g: 0,   gfScore: 97, discount: 2.50, points: 40, best: true  },
    { id: 'bike',    mode: 'E-Bike',  time: '8 min',  distance: '0.8 mi', co2g: 8,   gfScore: 91, discount: 2.50, points: 40, best: false },
    { id: 'transit', mode: 'Transit', time: '14 min', distance: '1.0 mi', co2g: 95,  gfScore: 69, discount: 0.75, points: 15, best: false },
    { id: 'drive',   mode: 'Drive',   time: '6 min',  distance: '0.9 mi', co2g: 250, gfScore: 23, discount: 0,    points: 0,  best: false },
  ],
};

function getRoutes() {
  return ROUTE_PRESETS[state.selectedRestaurant.id] || ROUTE_PRESETS['sizzling_pot_king'];
}


// ============================================================
// DATA — Fulfillment stages (new in v4)
// ============================================================

const PICKUP_STAGES = [
  { id: 'confirmed', label: 'Placed',    heading: 'Order confirmed',      sub: 'We\'re getting your order started' },
  { id: 'preparing', label: 'Preparing', heading: 'Kitchen is on it',     sub: 'Your order is being prepared'     },
  { id: 'ready',     label: 'Ready',     heading: 'Your order is ready',  sub: 'Head over to pick it up'          },
  { id: 'picked_up', label: 'Done',      heading: 'Enjoy your meal!',     sub: 'Thanks for choosing a green route' },
];

const DELIVERY_STAGES = [
  { id: 'confirmed',  label: 'Placed',    heading: 'Order confirmed',          sub: 'We\'re getting your order started' },
  { id: 'preparing',  label: 'Preparing', heading: 'Kitchen is on it',         sub: 'Your order is being prepared'     },
  { id: 'courier',    label: 'Picked up', heading: 'Courier has your order',   sub: 'On the way to you'                },
  { id: 'on_the_way', label: 'On the way',heading: 'Your order is on the way', sub: 'Getting closer'                   },
  { id: 'arriving',   label: 'Arriving',  heading: 'Arriving soon',            sub: 'Your order is almost there'       },
  { id: 'delivered',  label: 'Delivered', heading: 'Delivered!',               sub: 'Enjoy your meal'                  },
];


// ============================================================
// STATE
// ============================================================

const state = {
  currentScreen:      'screen-home',
  activeFilter:       'all',
  selectedRestaurant: RESTAURANTS[0],
  selectedDelivery:   'standard',
  selectedPackaging:  'default',
  selectedRoute:      null,
  pickupCode:         null,   // 4-digit string, generated when pickup order placed
  stageIndex:         0,      // current stage index in fulfillment timeline
  stageTimer:         null,   // setInterval ID for auto-advancing stages
  cart: [],
};


// ============================================================
// HELPERS
// ============================================================

function generatePickupCode() {
  return String(Math.floor(1000 + Math.random() * 9000));
}


// ============================================================
// NAVIGATION
// ============================================================

function navigateTo(screenId, isBack = false) {
  const currentEl = document.getElementById(state.currentScreen);
  const nextEl    = document.getElementById(screenId);
  if (!nextEl || screenId === state.currentScreen) return;

  currentEl.classList.add(isBack ? 'slide-out-right' : 'slide-out-left');
  nextEl.classList.remove('hidden');
  nextEl.classList.add(isBack ? 'slide-in-left' : 'slide-in-right');

  setTimeout(() => {
    currentEl.classList.add('hidden');
    currentEl.classList.remove('slide-out-left', 'slide-out-right');
    nextEl.classList.remove('slide-in-left', 'slide-in-right');
  }, 300);

  state.currentScreen = screenId;

  if (screenId === 'screen-restaurant') renderRestaurantDetail();
  if (screenId === 'screen-cart')       renderCart();
  if (screenId === 'screen-routes')     renderRouteComparison();
  if (screenId === 'screen-result')     renderResult();
}


// ============================================================
// SCREEN 1: HOME
// ============================================================

function renderHome() {
  renderRestaurantList(state.activeFilter);
  updateCartBadges();

  document.getElementById('filter-chips').addEventListener('click', e => {
    const chip = e.target.closest('[data-filter]');
    if (!chip) return;
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('chip--active'));
    chip.classList.add('chip--active');
    state.activeFilter = chip.dataset.filter;
    renderRestaurantList(state.activeFilter);
  });

  document.getElementById('home-cart-btn').addEventListener('click', () =>
    navigateTo('screen-cart')
  );
}

function renderRestaurantList(filter) {
  const list    = document.getElementById('restaurant-list');
  const countEl = document.getElementById('restaurant-count');

  const filtered = filter === 'all'
    ? RESTAURANTS
    : RESTAURANTS.filter(r => r.filterTags.includes(filter));

  countEl.textContent = `${filtered.length} place${filtered.length !== 1 ? 's' : ''}`;
  list.innerHTML = filtered.map(r => buildRestaurantCard(r)).join('');

  list.querySelectorAll('.restaurant-card').forEach(card => {
    card.addEventListener('click', () => {
      const r = RESTAURANTS.find(x => x.id === card.dataset.id);
      if (!r) return;
      state.selectedRestaurant = r;
      navigateTo('screen-restaurant');
    });
  });
}

function buildRestaurantCard(r) {
  const tagsHtml    = r.tags.map(t => buildTag(t)).join('');
  const gfScore     = buildGfScoreBadge(r.greenScore, 'card-gf-badge');
  const iconsHtml   = buildDeliveryIcons(r.deliveryMethods);
  const promoHtml   = r.promo ? `<div class="card-promo-badge">${r.promo}</div>` : '';
  const hasPhoto    = !!r.cardImg;
  const imgContent  = hasPhoto
    ? `<img src="${r.cardImg}" alt="${r.name}" loading="lazy">`
    : `<span>${r.emoji}</span>`;
  const imgStyle    = hasPhoto ? '' : ` style="background:${r.gradient}"`;

  return `
    <div class="restaurant-card" data-id="${r.id}">
      <div class="card-image${hasPhoto ? ' card-image--photo' : ''}"${imgStyle}>
        ${imgContent}
        ${promoHtml}
        ${gfScore}
      </div>
      <div class="card-body">
        <div class="card-name-row">
          <span class="card-name">${r.name}</span>
          <span class="card-rating">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1l1.3 2.6 2.9.4-2.1 2 .5 2.9L6 7.4 3.4 8.9l.5-2.9L1.8 4l2.9-.4z" fill="#F59E0B"/>
            </svg>
            ${r.rating}
            <span style="font-weight:400;color:var(--text-4)">(${r.reviews})</span>
          </span>
        </div>
        <div class="card-meta">
          ${r.cuisine}<span class="card-meta-sep">·</span>${r.deliveryTime}<span class="card-meta-sep">·</span>$${r.deliveryFee.toFixed(2)} delivery<span class="card-meta-sep">·</span>${r.distance}
        </div>
        <div class="card-footer">
          <div class="card-tags">${tagsHtml}</div>
          <div class="card-delivery-icons">${iconsHtml}</div>
        </div>
      </div>
    </div>
  `;
}

function buildGfScoreBadge(score, cls) {
  if (score < 40) return '';
  const dimClass = score < 60 ? ' score-dim' : '';
  return `
    <div class="${cls}${dimClass}">
      <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
        <path d="M5 0.5C2.8 0.5 1 2.3 1 4.5c0 1.4.9 2.8 2.3 3.8L5 11l1.7-2.7C8.1 7.3 9 5.9 9 4.5 9 2.3 7.2 0.5 5 0.5z" fill="currentColor"/>
      </svg>
      ${score}
    </div>
  `;
}

function buildTag(tagKey) {
  const map = {
    'plant-based':   ['tag--plant-based', 'Plant-Based'],
    'low-carbon':    ['tag--low-carbon',  'Low Carbon'],
    'local':         ['tag--local',       'Local'],
    'low-packaging': ['tag--low-pkg',     'Low Packaging'],
  };
  const [cls, label] = map[tagKey] || ['', tagKey];
  return `<span class="tag ${cls}">${label}</span>`;
}

function buildDeliveryIcons(methods) {
  const icons = {
    standard: `<div class="delivery-icon" title="Car delivery">
      <svg width="16" height="13" viewBox="0 0 16 13" fill="none">
        <rect x="0.5" y="3.5" width="10" height="6" rx="1" stroke="currentColor" stroke-width="1.3"/>
        <path d="M10.5 6h3l2 2.5V10h-1.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
        <circle cx="3.5" cy="10.5" r="1.3" stroke="currentColor" stroke-width="1.1"/>
        <circle cx="11.5" cy="10.5" r="1.3" stroke="currentColor" stroke-width="1.1"/>
      </svg></div>`,
    bike: `<div class="delivery-icon delivery-icon--green" title="E-Bike delivery">
      <svg width="16" height="13" viewBox="0 0 16 13" fill="none">
        <circle cx="3.5" cy="10" r="2.5" stroke="currentColor" stroke-width="1.3"/>
        <circle cx="12.5" cy="10" r="2.5" stroke="currentColor" stroke-width="1.3"/>
        <path d="M3.5 10l3.5-6h3.5l1.5 3.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M8 4l1 6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
      </svg></div>`,
    walk: `<div class="delivery-icon delivery-icon--green" title="Pickup">
      <svg width="10" height="15" viewBox="0 0 10 15" fill="none">
        <circle cx="5" cy="2" r="1.5" fill="currentColor"/>
        <path d="M5 4L3.5 8.5 5 10M5 4L6.5 8.5 5 10" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
        <path d="M3.5 8.5L2 12.5M6.5 8.5L8 12.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
      </svg></div>`,
  };
  return methods.map(m => icons[m] || '').join('');
}


// ============================================================
// SCREEN 2: RESTAURANT DETAIL / MENU
// ============================================================

function renderRestaurantDetail() {
  const r = state.selectedRestaurant;

  document.getElementById('restaurant-header-title').textContent = r.name;
  document.getElementById('hero-name').textContent     = r.name;
  document.getElementById('hero-gf-score').textContent = r.greenScore;

  const heroImg          = document.getElementById('hero-img');
  const heroEmoji        = document.getElementById('hero-emoji');
  const restaurantScroll = document.getElementById('restaurant-scroll');
  const restaurantHeader = document.querySelector('#screen-restaurant .app-header');
  const existingHeroPhoto = heroImg.querySelector('img.hero-cover');
  if (existingHeroPhoto) existingHeroPhoto.remove();
  if (r.coverImg) {
    heroImg.style.background = '#111';
    heroEmoji.style.display  = 'none';
    heroImg.classList.add('hero-img--banner');
    restaurantScroll.classList.add('restaurant-scroll--banner');
    if (restaurantHeader) restaurantHeader.classList.add('app-header--banner');
    const photo = document.createElement('img');
    photo.src       = r.coverImg;
    photo.alt       = r.name;
    photo.className = 'hero-cover';
    heroImg.insertBefore(photo, heroImg.firstChild);
  } else {
    heroImg.style.background = r.gradient;
    heroEmoji.style.display  = '';
    heroEmoji.textContent    = r.emoji;
    heroImg.classList.remove('hero-img--banner');
    restaurantScroll.classList.remove('restaurant-scroll--banner');
    if (restaurantHeader) restaurantHeader.classList.remove('app-header--banner');
  }
  document.getElementById('hero-rating').textContent   = r.rating;
  document.getElementById('hero-reviews').textContent  = `(${r.reviews})`;
  document.getElementById('hero-cuisine').textContent  = r.cuisine;
  document.getElementById('hero-time').textContent     = r.deliveryTime;

  const gfBadge = document.getElementById('hero-gf-badge');
  gfBadge.style.display = r.greenScore >= 40 ? 'flex' : 'none';

  document.getElementById('hero-tags').innerHTML = r.tags.map(t => buildTag(t)).join('');

  const methods = r.deliveryMethods;
  document.getElementById('opt-bike').style.display = methods.includes('bike') ? 'block' : 'none';
  document.getElementById('opt-walk').style.display = methods.includes('walk') ? 'block' : 'none';

  const addrLink = document.getElementById('opt-pickup-address');
  if (addrLink && methods.includes('walk')) {
    addrLink.textContent = r.addressDisplay;
    addrLink.href = `https://www.google.com/maps/search/?api=1&query=${r.addressEncoded}`;
    addrLink.classList.remove('hidden');
  } else if (addrLink) {
    addrLink.classList.add('hidden');
  }

  setDeliveryUI(state.selectedDelivery);
  setPackagingUI(state.selectedPackaging);
  renderMenu();
  updateImpactFooter();

  const scroll = document.getElementById('restaurant-scroll');
  if (scroll) scroll.scrollTop = 0;
}

function renderMenu() {
  const list      = document.getElementById('menu-list');
  const menuItems = state.selectedRestaurant.menuItems;
  list.innerHTML = menuItems.map(item => {
    const inCart     = state.cart.find(c => c.item.id === item.id);
    const labels     = item.labels.map(l => buildTag(l)).join('');
    const carbonHtml = buildCarbonBadge(item.carbonLevel, item.carbonGrams);
    const thumbHtml  = item.img
      ? `<img class="menu-item-img" src="${item.img}" alt="${item.name}" loading="lazy">`
      : `<div class="menu-item-emoji" style="background:${getItemBg(item.carbonLevel)}">${item.emoji || '🍽️'}</div>`;
    return `
      <div class="menu-item" id="menu-item-${item.id}">
        ${thumbHtml}
        <div class="menu-item-text">
          ${item.popular ? '<span class="menu-item-popular">Popular</span>' : ''}
          <div class="menu-item-name">${item.name}</div>
          <div class="menu-item-desc">${item.description}</div>
          <div class="menu-item-labels">${labels}${carbonHtml}</div>
        </div>
        <div class="menu-item-right">
          <span class="menu-item-price">$${item.price.toFixed(2)}</span>
          <button class="btn-add ${inCart ? 'added' : ''}" data-item-id="${item.id}" title="Add to cart">
            ${inCart
              ? `<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7l3 3 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`
              : '+'}
          </button>
        </div>
      </div>
    `;
  }).join('');

  list.querySelectorAll('.btn-add').forEach(btn => {
    btn.addEventListener('click', () => addToCart(btn.dataset.itemId));
  });
}

function getItemBg(level) {
  return { low: '#F0FAF4', medium: '#FFFBEB', high: '#FEF2F2' }[level] || '#F5F5F5';
}

function buildCarbonBadge(level, grams) {
  const labels = { low: 'low CO₂', medium: 'mid CO₂', high: 'high CO₂' };
  return `
    <span class="menu-item-carbon carbon--${level}">
      <span class="carbon-dot carbon-dot--${level}"></span>
      ${labels[level]} · ${grams}g
    </span>
  `;
}

function setDeliveryUI(method) {
  document.querySelectorAll('input[name="delivery"]').forEach(r => {
    r.checked = r.value === method;
  });
}

function setPackagingUI(pkg) {
  document.querySelectorAll('input[name="packaging"]').forEach(r => {
    r.checked = r.value === pkg;
  });
  const explainer = document.getElementById('reusable-explainer');
  if (explainer) explainer.classList.toggle('hidden', pkg !== 'reusable');
}

function updateImpactFooter() {
  const delivery  = DELIVERY_DATA[state.selectedDelivery];
  const packaging = PACKAGING_DATA[state.selectedPackaging];
  const lowCount  = state.cart.filter(c => c.item.carbonLevel === 'low').length;

  const co2 = delivery.co2Saved + packaging.co2Saved;
  const pts = delivery.points + packaging.points + lowCount * POINTS_PER_LOW_CARBON_ITEM;

  const co2El = document.getElementById('impact-co2-val');
  const ptsEl = document.getElementById('impact-pts-val');
  if (co2El) co2El.textContent = co2 > 0 ? `${co2}g` : '—';
  if (ptsEl) ptsEl.textContent = pts > 0 ? `+${pts} pts` : '—';
}


// ============================================================
// CART OPERATIONS
// ============================================================

function addToCart(itemId) {
  const item = state.selectedRestaurant.menuItems.find(i => i.id === itemId);
  if (!item) return;
  const existing = state.cart.find(c => c.item.id === itemId);
  if (existing) { existing.qty += 1; } else { state.cart.push({ item, qty: 1 }); }
  updateCartBadges();
  updateImpactFooter();
  const btn = document.querySelector(`.btn-add[data-item-id="${itemId}"]`);
  if (btn) {
    btn.classList.add('added');
    btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7l3 3 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  showToast(`${item.name} added`);
}

function removeFromCart(itemId) {
  state.cart = state.cart.filter(c => c.item.id !== itemId);
  updateCartBadges();
  renderCart();
}

function updateCartBadges() {
  const total = state.cart.reduce((sum, c) => sum + c.qty, 0);
  ['cart-badge-home', 'cart-badge-restaurant'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = total;
    el.classList.toggle('hidden', total === 0);
  });
}


// ============================================================
// SCREEN 3: CART
// ============================================================

function renderCart() {
  const isEmpty = state.cart.length === 0;
  document.getElementById('empty-cart').classList.toggle('hidden', !isEmpty);
  document.getElementById('cart-content').classList.toggle('hidden', isEmpty);
  document.getElementById('checkout-footer').classList.toggle('hidden', isEmpty);
  if (isEmpty) return;

  document.getElementById('cart-from-name').textContent = state.selectedRestaurant.name;
  renderCartItems();
  renderGfSummary();
  renderOrderTotals();

  const pickupNote = document.getElementById('pickup-route-note');
  if (pickupNote) pickupNote.classList.toggle('hidden', state.selectedDelivery !== 'walk');
}

function renderCartItems() {
  const list = document.getElementById('cart-items-list');
  list.innerHTML = state.cart.map(({ item, qty }) => `
    <div class="cart-line">
      <div class="cart-line-qty">${qty}</div>
      <span class="cart-line-name">${item.name}</span>
      <span class="cart-line-price">$${(item.price * qty).toFixed(2)}</span>
      <button class="cart-line-remove" data-item-id="${item.id}" title="Remove">×</button>
    </div>
  `).join('');

  list.querySelectorAll('.cart-line-remove').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(btn.dataset.itemId));
  });
}

function renderGfSummary() {
  const delivery  = DELIVERY_DATA[state.selectedDelivery];
  const packaging = PACKAGING_DATA[state.selectedPackaging];
  const lowCount  = state.cart.filter(c => c.item.carbonLevel === 'low').length;

  const totalCo2 = delivery.co2Saved + packaging.co2Saved;
  const totalPts = delivery.points + packaging.points + lowCount * POINTS_PER_LOW_CARBON_ITEM;

  document.getElementById('sum-co2').textContent = totalCo2 > 0 ? `${totalCo2}g` : '0g';
  document.getElementById('sum-pkg').textContent = packaging.plasticLabel !== 'standard' ? packaging.plasticLabel : 'standard';
  document.getElementById('sum-pts').textContent = totalPts > 0 ? `+${totalPts}` : '0';

  const yourTags = [];
  if (state.selectedDelivery === 'bike')     yourTags.push(['green',   'e-bike delivery']);
  if (state.selectedDelivery === 'walk')     yourTags.push(['green',   'pickup']);
  if (state.selectedDelivery === 'standard') yourTags.push(['neutral', 'car delivery']);
  if (state.selectedPackaging === 'reusable')     yourTags.push(['green',   'reusable container']);
  else if (state.selectedPackaging === 'reduced') yourTags.push(['green',   'reduced pkg']);
  else                                            yourTags.push(['neutral', 'single-use pkg']);

  document.getElementById('cmp-yours').innerHTML = yourTags.map(([type, label]) =>
    `<span class="cmp-tag cmp-tag--${type}">${label}</span>`
  ).join('');

  const rewardLine = document.getElementById('reward-line');
  if (state.selectedDelivery === 'walk') {
    rewardLine.classList.remove('hidden');
    document.getElementById('reward-text').textContent = 'Pickup · Route discount applied after confirmation';
  } else if (state.selectedDelivery === 'bike') {
    rewardLine.classList.remove('hidden');
    document.getElementById('reward-text').textContent = 'E-Bike delivery saves ~180g CO₂ vs car';
  } else {
    rewardLine.classList.add('hidden');
  }
}

function renderOrderTotals() {
  const subtotal = state.cart.reduce((sum, c) => sum + c.item.price * c.qty, 0);
  const delivery = DELIVERY_DATA[state.selectedDelivery];
  const isPickup = state.selectedDelivery === 'walk';
  const discount = isPickup ? 0 : delivery.discount;
  const fee      = delivery.fee;
  const total    = Math.max(0, subtotal + fee - discount);

  document.getElementById('subtotal-val').textContent     = `$${subtotal.toFixed(2)}`;
  document.getElementById('delivery-fee-val').textContent = fee > 0 ? `$${fee.toFixed(2)}` : 'Free';

  const discountLine  = document.getElementById('discount-line');
  const discountLabel = document.getElementById('discount-label');
  const discountVal   = document.getElementById('discount-val');

  if (isPickup) {
    discountLine.classList.remove('hidden');
    if (discountLabel) discountLabel.textContent = 'Route discount';
    if (discountVal)   discountVal.textContent   = 'chosen after order';
  } else if (discount > 0) {
    discountLine.classList.remove('hidden');
    if (discountLabel) discountLabel.textContent = 'Discount';
    if (discountVal)   discountVal.textContent   = `−$${discount.toFixed(2)}`;
  } else {
    discountLine.classList.add('hidden');
  }

  document.getElementById('total-val').textContent = `$${total.toFixed(2)}`;
}


// ============================================================
// SCREEN 5: ROUTE COMPARISON (v3/v4 — unchanged from v3)
// ============================================================

function renderRouteComparison() {
  const r = state.selectedRestaurant;

  const confirmText = document.getElementById('routes-confirm-text');
  if (confirmText) {
    confirmText.innerHTML = `Order confirmed · Ready in ~15 min · <strong>${r.name}</strong>`;
  }

  const addrLink = document.getElementById('routes-address-link');
  const addrDist = document.getElementById('routes-address-dist');
  if (addrLink) {
    addrLink.textContent = r.addressDisplay;
    addrLink.href = `https://www.google.com/maps/search/?api=1&query=${r.addressEncoded}`;
  }
  if (addrDist) addrDist.textContent = `${r.distance} away`;

  const routes = getRoutes();
  state.selectedRoute = routes[0];

  renderRouteCards();
  updateRoutesFooter();
}

function renderRouteCards() {
  const container = document.getElementById('routes-cards');
  if (!container) return;
  container.innerHTML = getRoutes().map(route => buildRouteCard(route)).join('');

  container.querySelectorAll('.rc').forEach(card => {
    card.addEventListener('click', () => {
      const route = getRoutes().find(r => r.id === card.dataset.route);
      if (route) {
        state.selectedRoute = route;
        renderRouteCards();
        updateRoutesFooter();
      }
    });
  });
}

function buildRouteCard(route) {
  const isActive  = state.selectedRoute && state.selectedRoute.id === route.id;
  const modeClass = isActive ? `rc--active-${route.id}` : '';
  const bestClass = route.best ? 'rc--best' : '';

  let co2Span;
  if (route.co2g === 0) {
    co2Span = `<span class="rc-co2-zero">0g CO₂</span>`;
  } else if (route.co2g <= 20) {
    co2Span = `<span class="rc-co2-near-zero">${route.co2g}g CO₂</span>`;
  } else if (route.co2g < 150) {
    co2Span = `<span class="rc-co2-mid">${route.co2g}g CO₂</span>`;
  } else {
    co2Span = `<span class="rc-co2-high">${route.co2g}g CO₂</span>`;
  }

  let discountSpan, discountClass;
  if (route.discount >= 2.00) {
    discountClass = 'rc-discount--best';
    discountSpan  = `−$${route.discount.toFixed(2)} off`;
  } else if (route.discount >= 1.00) {
    discountClass = 'rc-discount--mid';
    discountSpan  = `−$${route.discount.toFixed(2)} off`;
  } else if (route.discount > 0) {
    discountClass = 'rc-discount--low';
    discountSpan  = `−$${route.discount.toFixed(2)} off`;
  } else {
    discountClass = 'rc-discount--none';
    discountSpan  = 'No discount';
  }

  const checkmark = isActive
    ? `<svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l3 3 5-6" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    : '';

  const bestBadge = route.best
    ? `<span class="rc-best-badge">★ Best GF</span>`
    : '';

  return `
    <div class="rc ${bestClass} ${modeClass}" data-route="${route.id}">
      <div class="rc-inner">
        <div class="rc-icon rc-icon--${route.id}">
          ${buildModeIcon(route.id)}
        </div>
        <div class="rc-body">
          <div class="rc-top-row">
            <span class="rc-mode-name">${route.mode}</span>
            ${bestBadge}
          </div>
          <div class="rc-stats">
            <span>${route.time}</span>
            <span class="rc-sep">·</span>
            <span>${route.distance}</span>
            <span class="rc-sep">·</span>
            ${co2Span}
            <span class="rc-sep">·</span>
            <span class="rc-gf-score">
              <svg width="8" height="10" viewBox="0 0 8 10" fill="none" style="vertical-align:-1px;margin-right:2px">
                <path d="M4 0.5C2.3 0.5 1 1.8 1 3.5c0 1 .7 2 1.8 2.8L4 9 5.2 6.3C6.3 5.5 7 4.5 7 3.5 7 1.8 5.7 0.5 4 0.5z" fill="currentColor"/>
              </svg>GF ${route.gfScore}
            </span>
          </div>
          <div class="rc-bottom-row">
            <span class="rc-pts">+${route.points} pts</span>
            <span class="rc-discount ${discountClass}">${discountSpan}</span>
          </div>
        </div>
        <div class="rc-check">${checkmark}</div>
      </div>
    </div>
  `;
}

function buildModeIcon(id) {
  const icons = {
    walk: `<svg width="14" height="20" viewBox="0 0 14 20" fill="none">
      <circle cx="7" cy="2.5" r="2" fill="currentColor"/>
      <path d="M7 5l-2 5.5 2.5 2.5M7 5l2 5.5-2.5 2.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M5 10.5l-2.5 5M9 10.5l2.5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`,
    bike: `<svg width="22" height="16" viewBox="0 0 22 16" fill="none">
      <circle cx="5" cy="12" r="3.5" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="17" cy="12" r="3.5" stroke="currentColor" stroke-width="1.5"/>
      <path d="M5 12l4.5-9H14l3 5.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M11 3.5l1.5 8.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="14" cy="2.5" r="1.5" fill="currentColor"/>
    </svg>`,
    transit: `<svg width="18" height="22" viewBox="0 0 18 22" fill="none">
      <rect x="1" y="1" width="16" height="14" rx="3" stroke="currentColor" stroke-width="1.5"/>
      <path d="M1 9h16" stroke="currentColor" stroke-width="1.3"/>
      <circle cx="5" cy="18.5" r="2" stroke="currentColor" stroke-width="1.3"/>
      <circle cx="13" cy="18.5" r="2" stroke="currentColor" stroke-width="1.3"/>
      <path d="M5 16v2M13 16v2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
      <rect x="4" y="3.5" width="4" height="3" rx="0.8" stroke="currentColor" stroke-width="1.2"/>
      <rect x="10" y="3.5" width="4" height="3" rx="0.8" stroke="currentColor" stroke-width="1.2"/>
    </svg>`,
    drive: `<svg width="22" height="16" viewBox="0 0 22 16" fill="none">
      <rect x="1" y="5" width="14" height="8" rx="1.5" stroke="currentColor" stroke-width="1.5"/>
      <path d="M15 8h4l2 2.5V14h-2.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="5" cy="14" r="2" stroke="currentColor" stroke-width="1.3"/>
      <circle cx="15.5" cy="14" r="2" stroke="currentColor" stroke-width="1.3"/>
      <path d="M2 5l3-4h8l2 4" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
    </svg>`,
  };
  return icons[id] || '';
}

function updateRoutesFooter() {
  const route = state.selectedRoute;
  if (!route) return;
  const labelEl    = document.getElementById('routes-footer-label');
  const discountEl = document.getElementById('routes-footer-discount');
  if (labelEl)    labelEl.textContent    = `${route.mode} selected`;
  if (discountEl) discountEl.textContent = route.discount > 0
    ? `−$${route.discount.toFixed(2)} applied at checkout`
    : 'No discount for this route';
}


// ============================================================
// MAPS BOTTOM SHEET (from v3 — unchanged)
// ============================================================

function openMapsSheet() {
  const route = state.selectedRoute;
  const r     = state.selectedRestaurant;
  if (!route || !r) return;

  const modeId = route.id;

  const destNameEl = document.getElementById('maps-dest-name');
  if (destNameEl) destNameEl.textContent = r.name;

  const label = MODE_LABELS[modeId] || 'Directions';
  const appleNote  = document.getElementById('apple-maps-mode-note');
  const googleNote = document.getElementById('google-maps-mode-note');
  if (appleNote)  appleNote.textContent  = label;
  if (googleNote) googleNote.textContent = label;

  const appleBtn  = document.getElementById('apple-maps-btn');
  const googleBtn = document.getElementById('google-maps-btn');

  const apple  = `https://maps.apple.com/?saddr=${ORIGIN_ENCODED}&daddr=${r.addressEncoded}&dirflg=${DIRFLG[modeId]}`;
  const google = `https://www.google.com/maps/dir/?api=1&origin=${ORIGIN_ENCODED}&destination=${r.addressEncoded}&travelmode=${TRAVELMODE[modeId]}`;

  const newApple  = appleBtn.cloneNode(true);
  const newGoogle = googleBtn.cloneNode(true);
  appleBtn.parentNode.replaceChild(newApple, appleBtn);
  googleBtn.parentNode.replaceChild(newGoogle, googleBtn);

  newApple.addEventListener('click', () => {
    window.open(apple, '_blank', 'noopener');
    closeMapsSheet();
    navigateTo('screen-result');
  });
  newGoogle.addEventListener('click', () => {
    window.open(google, '_blank', 'noopener');
    closeMapsSheet();
    navigateTo('screen-result');
  });

  const overlay = document.getElementById('maps-overlay');
  if (overlay) overlay.classList.remove('hidden');

  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeMapsSheet();
  }, { once: true });
}

function closeMapsSheet() {
  const overlay = document.getElementById('maps-overlay');
  if (overlay) overlay.classList.add('hidden');
}


// ============================================================
// FULFILLMENT TIMELINE — helpers (new in v4)
// ============================================================

// Builds a horizontal step tracker (dots + connecting lines).
// showLabels: true for pickup (4 stages), false for delivery (6 stages, too cramped).
function buildStepTrack(stages, currentIndex, showLabels) {
  const dots = stages.map((stage, i) => {
    const isDone    = i < currentIndex;
    const isCurrent = i === currentIndex;
    const dotClass  = isDone ? 'st-dot--done' : isCurrent ? 'st-dot--current' : 'st-dot--upcoming';
    const dot = `<div class="st-dot ${dotClass}"></div>`;
    if (i < stages.length - 1) {
      const lineClass = isDone ? 'st-line--done' : 'st-line--upcoming';
      return dot + `<div class="st-line ${lineClass}"></div>`;
    }
    return dot;
  }).join('');

  const labels = showLabels
    ? `<div class="st-labels">${stages.map(s => `<span>${s.label}</span>`).join('')}</div>`
    : '';

  return `<div class="st-dots">${dots}</div>${labels}`;
}

function startStageTimer(stages) {
  stopStageTimer();
  state.stageTimer = setInterval(() => {
    if (state.stageIndex >= stages.length - 1) {
      stopStageTimer();
      return;
    }
    state.stageIndex++;
    updateTimelineUI(stages);
  }, 3500);
}

function stopStageTimer() {
  if (state.stageTimer) {
    clearInterval(state.stageTimer);
    state.stageTimer = null;
  }
}

function updateTimelineUI(stages) {
  const isPickup = state.selectedDelivery === 'walk';
  const stage    = stages[state.stageIndex];
  const isLast   = state.stageIndex === stages.length - 1;

  // Update step tracker
  const trackEl = document.getElementById('step-track');
  if (trackEl) trackEl.innerHTML = buildStepTrack(stages, state.stageIndex, isPickup);

  // Update heading, sub, and ETA chip
  const headingEl = document.getElementById('status-heading');
  const subEl     = document.getElementById('status-sub');
  if (headingEl) headingEl.textContent = stage.heading;
  if (subEl)     subEl.textContent     = stage.sub;

  // On last stage, swap ETA chip to a completion state
  const etaEl = document.getElementById('status-eta');
  if (etaEl && isLast) {
    etaEl.textContent  = isPickup ? 'Order complete' : 'Delivered';
    etaEl.className    = 'ost-eta ost-eta--done';
  }
}


// ============================================================
// SCREEN 4: POST-ORDER RESULT (v4)
// Dynamic fulfillment section injected based on delivery type.
// GF impact section is static below the injection point.
// ============================================================

function renderResult() {
  // Reset and restart stage progression
  stopStageTimer();
  state.stageIndex = 0;

  const isPickup = state.selectedDelivery === 'walk';
  const isBike   = state.selectedDelivery === 'bike';

  // Generate pickup code once per order
  if (isPickup && !state.pickupCode) {
    state.pickupCode = generatePickupCode();
  }

  // Inject fulfillment section
  if (isPickup) {
    renderPickupFulfillment();
  } else {
    renderDeliveryFulfillment();
  }

  // Start auto-advancing demo timeline
  const stages = isPickup ? PICKUP_STAGES : DELIVERY_STAGES;
  startStageTimer(stages);

  // ── GF impact section ──
  const delivery  = DELIVERY_DATA[state.selectedDelivery];
  const packaging = PACKAGING_DATA[state.selectedPackaging];
  const lowCount  = state.cart.filter(c => c.item.carbonLevel === 'low').length;
  const route     = isPickup && state.selectedRoute ? state.selectedRoute : null;

  // CO2 saved: for pickup, count delivery vehicle savings vs car (~350g baseline)
  const routeCo2Saved = route ? Math.max(0, 350 - route.co2g) : 0;
  const co2FromDelivery = route ? routeCo2Saved : delivery.co2Saved;
  const totalCo2  = co2FromDelivery + packaging.co2Saved;

  const ptsFromDelivery = route ? route.points : delivery.points;
  const totalPts  = ptsFromDelivery + packaging.points + lowCount * POINTS_PER_LOW_CARBON_ITEM;
  const newBalance = BASE_POINTS + totalPts;

  const co2El = document.getElementById('result-co2');
  const plasticEl = document.getElementById('result-plastic');
  const ptsEl = document.getElementById('result-pts');
  if (co2El)     co2El.textContent     = totalCo2 > 0 ? `${totalCo2}g` : '0g';
  if (plasticEl) plasticEl.textContent = packaging.plasticPct > 0 ? `${packaging.plasticPct}%` : 'standard';
  if (ptsEl)     ptsEl.textContent     = `+${totalPts}`;

  const parts = [];
  if (route)                       parts.push(`${route.mode.toLowerCase()} pickup route`);
  else if (delivery.co2Saved > 0)  parts.push(`choosing ${delivery.label.toLowerCase()}`);
  if (packaging.plasticPct > 0)    parts.push(`selecting ${packaging.label.toLowerCase()}`);

  const explanationEl = document.getElementById('result-explanation');
  if (explanationEl) {
    explanationEl.textContent = parts.length > 0
      ? `This order reduced emissions by ${parts.join(' and ')}.`
      : 'Complete more choices next time to earn Green Points and reduce your impact.';
  }

  // ── Points balance ──
  const ptsTotalEl = document.getElementById('result-pts-total');
  if (ptsTotalEl) ptsTotalEl.textContent = `${newBalance} pts`;

  const pct    = Math.min(100, Math.round((newBalance / 500) * 100));
  const fillEl = document.getElementById('pts-track-fill');
  if (fillEl) {
    fillEl.style.width = `${Math.max(4, Math.round((BASE_POINTS / 500) * 100))}%`;
    setTimeout(() => { fillEl.style.width = `${pct}%`; }, 300);
  }
}

function renderPickupFulfillment() {
  const r     = state.selectedRestaurant;
  const route = state.selectedRoute;
  const eta   = route ? `Ready in ~15 min · ${route.mode} ${route.time}` : 'Ready in ~15 min';
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${r.addressEncoded}`;

  document.getElementById('result-fulfillment').innerHTML = `
    <div class="order-status-hero">
      <div class="ost-heading" id="status-heading">${PICKUP_STAGES[0].heading}</div>
      <div class="ost-sub" id="status-sub">${PICKUP_STAGES[0].sub}</div>
      <div class="ost-eta" id="status-eta">${eta}</div>
    </div>

    <div class="step-tracker" id="step-track">
      ${buildStepTrack(PICKUP_STAGES, 0, true)}
    </div>

    <div class="order-code-card">
      <div class="occ-top">
        <span class="occ-label">Pickup code</span>
        <span class="occ-hint">Show at the counter</span>
      </div>
      <div class="occ-code">${state.pickupCode}</div>
    </div>

    <div class="order-location-row">
      <div class="olr-icon">
        <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
          <path d="M7 0C4.24 0 2 2.24 2 5c0 4.5 5 11 5 11s5-6.5 5-11c0-2.76-2.24-5-5-5zm0 6.75a1.75 1.75 0 110-3.5 1.75 1.75 0 010 3.5z" fill="currentColor"/>
        </svg>
      </div>
      <div class="olr-text">
        <div class="olr-name">${r.name}</div>
        <div class="olr-addr">${r.addressDisplay}</div>
      </div>
      <a class="btn-olr-directions" href="${mapsUrl}" target="_blank" rel="noopener">Directions</a>
    </div>
  `;
}

function renderDeliveryFulfillment() {
  const delivery = DELIVERY_DATA[state.selectedDelivery];
  const isBike   = state.selectedDelivery === 'bike';

  // Fake courier — consistent names seeded per restaurant for demo believability
  const courierNames  = ['Alex', 'Jordan', 'Sam', 'Riley', 'Morgan'];
  const courierIdx    = RESTAURANTS.indexOf(state.selectedRestaurant) % courierNames.length;
  const courierName   = courierNames[courierIdx];
  const courierRating = isBike ? '4.97' : '4.85';

  const courierCard = `
    <div class="courier-card">
      <div class="courier-avatar">${isBike ? '⚡🚴' : '🛵'}</div>
      <div class="courier-details">
        <div class="courier-name">${courierName} <span class="courier-rating">⭐ ${courierRating}</span></div>
        ${isBike
          ? `<div class="courier-eco-label">Zero-emission courier</div>`
          : `<div class="courier-eco-label" style="color:var(--text-4)">Your courier</div>`
        }
      </div>
      ${isBike ? `<div class="courier-eco-badge">Eco</div>` : ''}
    </div>
  `;

  document.getElementById('result-fulfillment').innerHTML = `
    <div class="order-status-hero">
      <div class="ost-heading" id="status-heading">${DELIVERY_STAGES[0].heading}</div>
      <div class="ost-sub" id="status-sub">${DELIVERY_STAGES[0].sub}</div>
      <div class="ost-eta" id="status-eta">Arriving in ${delivery.eta}</div>
    </div>

    <div class="step-tracker" id="step-track">
      ${buildStepTrack(DELIVERY_STAGES, 0, false)}
    </div>

    ${courierCard}
  `;
}


// ============================================================
// TOAST
// ============================================================

let toastTimer = null;

function showToast(message) {
  const el = document.getElementById('toast');
  if (!el) return;
  if (toastTimer) clearTimeout(toastTimer);
  el.textContent = message;
  el.classList.remove('hidden', 'fade-out');
  toastTimer = setTimeout(() => {
    el.classList.add('fade-out');
    setTimeout(() => el.classList.add('hidden'), 300);
  }, 1800);
}


// ============================================================
// EVENT WIRING
// ============================================================

function wireEvents() {

  // ── Navigation back buttons ──
  document.getElementById('restaurant-back-btn').addEventListener('click', () =>
    navigateTo('screen-home', true)
  );
  document.getElementById('cart-back-btn').addEventListener('click', () =>
    navigateTo('screen-restaurant', true)
  );
  document.getElementById('browse-menu-btn').addEventListener('click', () =>
    navigateTo('screen-restaurant', true)
  );
  document.getElementById('routes-back-btn').addEventListener('click', () =>
    navigateTo('screen-cart', true)
  );

  // ── Cart buttons ──
  document.getElementById('restaurant-cart-btn').addEventListener('click', () =>
    navigateTo('screen-cart')
  );
  document.getElementById('view-cart-btn').addEventListener('click', () =>
    navigateTo('screen-cart')
  );

  // ── Place order ──
  document.getElementById('place-order-btn').addEventListener('click', () => {
    if (state.selectedDelivery === 'walk') {
      state.selectedRoute = getRoutes()[0];
      navigateTo('screen-routes');
    } else {
      navigateTo('screen-result');
    }
  });

  // ── Head out (route comparison → open Maps sheet) ──
  document.getElementById('head-out-btn').addEventListener('click', () => {
    openMapsSheet();
  });

  // ── Maps sheet cancel ──
  document.getElementById('maps-cancel-btn').addEventListener('click', () => {
    closeMapsSheet();
  });

  // ── Continue browsing (result screen → home) ──
  document.getElementById('continue-btn').addEventListener('click', () => {
    stopStageTimer();
    state.cart              = [];
    state.selectedDelivery  = 'standard';
    state.selectedPackaging = 'default';
    state.selectedRoute     = null;
    state.pickupCode        = null;
    state.stageIndex        = 0;
    updateCartBadges();
    navigateTo('screen-home', true);
  });

  // ── Delivery radio buttons ──
  document.querySelectorAll('input[name="delivery"]').forEach(radio => {
    radio.addEventListener('change', () => {
      state.selectedDelivery = radio.value;
      updateImpactFooter();
    });
  });

  // ── Packaging radio buttons ──
  document.querySelectorAll('input[name="packaging"]').forEach(radio => {
    radio.addEventListener('change', () => {
      state.selectedPackaging = radio.value;
      const explainer = document.getElementById('reusable-explainer');
      if (explainer) explainer.classList.toggle('hidden', radio.value !== 'reusable');
      updateImpactFooter();
    });
  });
}


// ============================================================
// INIT
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  renderHome();
  wireEvents();
  renderRestaurantDetail(); // pre-render for snappier first open
});
