'use strict';

const CONFIG = {
  monthlyAmount: 50,
  // 'always' | 'near' (only once >=60% full) | 'hidden'
  capacityDisplay: 'always',
};

const IMG = (name) => `assets/images/${name}`;

const TEAM_PHOTOS = [IMG('team-1.png'), IMG('team-2.png'), IMG('team-3.png')];

const CLUBS = [
  {
    id: 'jinotega', lat: 13.09, lng: -85.99, name: 'Jinotega', location: 'Jinotega, Nicaragua',
    exactLocation: 'Jinotega department, northern highlands', regionTag: 'North Nicaragua',
    size: 45, goal: 10, filled: 4,
    photo: IMG('club-jinotega.png'),
    story: 'Up in the coffee highlands, club night is the highlight of the week. Kids walk in from the surrounding hills to a room where someone is genuinely glad they came — known, fed, and cheered for.',
    team: [
      { name: 'Eduardo', role: 'Club Leader' },
      { name: 'María José', role: 'Volunteer' },
      { name: 'Josué', role: 'Volunteer' },
    ],
    kidName: 'Keyling', kidAge: 15, kidPhoto: IMG('kid-jinotega.png'),
    kidStory: 'Keyling first came because a friend dragged her along. A year later she is the one bringing friends, and the first to set up chairs. (A sample story, representative of kids at this club.)',
  },
  {
    id: 'sanrafael', lat: 13.21, lng: -86.11, name: 'San Rafael', location: 'San Rafael del Norte, Nicaragua',
    exactLocation: 'San Rafael del Norte, Jinotega department', regionTag: 'North Nicaragua',
    size: 38, goal: 10, filled: 5,
    photo: IMG('club-sanrafael.png'),
    story: 'A small mountain town with a brand-new club finding its feet. The same faces show up every week, and the room keeps growing.',
    team: [
      { name: 'Wilmer', role: 'Club Leader' },
      { name: 'Heydi', role: 'Volunteer' },
      { name: 'Bayardo', role: 'Volunteer' },
    ],
    kidName: 'Brayan', kidAge: 14, kidPhoto: IMG('kid-sanrafael.png'),
    kidStory: 'Brayan was the quiet one in the back for months. Now he runs the games and knows everyone by name. (A sample story, representative of kids at this club.)',
  },
  {
    id: 'laconcordia', lat: 13.18, lng: -86.16, name: 'La Concordia', location: 'La Concordia, Nicaragua',
    exactLocation: 'La Concordia, Jinotega department', regionTag: 'North Nicaragua',
    size: 32, goal: 10, filled: 3,
    photo: IMG('club-laconcordia.png'),
    story: 'A farming community where most kids work alongside school. Club is the one evening that belongs to them.',
    team: [
      { name: 'Massiel', role: 'Club Leader' },
      { name: 'Yader', role: 'Volunteer' },
      { name: 'Tania', role: 'Volunteer' },
    ],
    kidName: 'Genesis', kidAge: 16, kidPhoto: IMG('kid-laconcordia.png'),
    kidStory: 'Genesis walks an hour each way to get to club. She says it is the one place she feels fully known. (A sample story, representative of kids at this club.)',
  },
  {
    id: 'yali', lat: 13.30, lng: -86.18, name: 'Yalí', location: 'San Sebastián de Yalí, Nicaragua',
    exactLocation: 'San Sebastián de Yalí, Jinotega department', regionTag: 'North Nicaragua',
    size: 41, goal: 10, filled: 2,
    photo: IMG('club-yali.png'),
    story: 'High in the hills, a faithful team gathers kids who would otherwise have nowhere to be on a weeknight.',
    team: [
      { name: 'Norlan', role: 'Club Leader' },
      { name: 'Scarleth', role: 'Volunteer' },
      { name: 'Gerald', role: 'Volunteer' },
    ],
    kidName: 'Anderson', kidAge: 13, kidPhoto: IMG('kid-yali.png'),
    kidStory: 'Anderson started coming for the soccer and stayed for the leaders who actually listen. (A sample story, representative of kids at this club.)',
  },
  {
    id: 'pantasma', lat: 13.43, lng: -85.96, name: 'Pantasma', location: 'San José de Pantasma, Nicaragua',
    exactLocation: 'Pantasma valley, Jinotega department', regionTag: 'North Nicaragua',
    size: 36, goal: 10, filled: 3,
    photo: IMG('club-pantasma.png'),
    story: 'A wide green valley with kids spread far apart. Club night is where the whole community feels close again.',
    team: [
      { name: 'Elvin', role: 'Club Leader' },
      { name: 'Yamileth', role: 'Volunteer' },
      { name: 'Franklin', role: 'Volunteer' },
    ],
    kidName: 'Maykeling', kidAge: 15, kidPhoto: IMG('kid-pantasma.png'),
    kidStory: 'Maykeling brought her three younger cousins to club. Now all four are regulars. (A sample story, representative of kids at this club.)',
  },
  {
    id: 'elcua', lat: 13.37, lng: -85.67, name: 'El Cuá', location: 'El Cuá, Nicaragua',
    exactLocation: 'El Cuá, Jinotega department', regionTag: 'North Nicaragua',
    size: 30, goal: 10, filled: 2,
    photo: IMG('club-laconcordia.png'),
    story: 'The newest club on the map, far up a mountain road. A handful of leaders, a lot of hope, and room to grow.',
    team: [
      { name: 'Nohelia', role: 'Club Leader' },
      { name: 'Darling', role: 'Volunteer' },
      { name: 'Yader', role: 'Volunteer' },
    ],
    kidName: 'Dylan', kidAge: 14, kidPhoto: IMG('kid-elcua.png'),
    kidStory: 'Dylan showed up the very first night and has not missed one since. (A sample story, representative of kids at this club.)',
  },
];

const STEP_ORDER = ['club', 'commit', 'benefits', 'capture'];
const EMPTY_FORM = { name: '', email: '', card: '', exp: '', cvc: '' };

const state = {
  step: 'browse',
  selectedId: 'jinotega',
  form: { ...EMPTY_FORM },
};

/* ---------- derived data ---------- */
function formatCoords(lat, lng) {
  return `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? 'N' : 'S'} · ${Math.abs(lng).toFixed(2)}°${lng >= 0 ? 'E' : 'W'}`;
}

function decorateClub(c) {
  const remaining = c.goal - c.filled;
  const frac = Math.min(1, c.filled / c.goal);
  const showCap = CONFIG.capacityDisplay === 'always' ? true
    : CONFIG.capacityDisplay === 'hidden' ? false
    : frac >= 0.6;
  return {
    ...c,
    remaining,
    isFull: remaining <= 0,
    fillPct: Math.round(frac * 100) + '%',
    teamCount: c.team.length,
    showCap,
    coords: formatCoords(c.lat, c.lng),
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${c.lat},${c.lng}`,
    team: c.team.map((m, i) => ({ ...m, photo: TEAM_PHOTOS[i % TEAM_PHOTOS.length] })),
  };
}

function getSelectedClub() {
  return decorateClub(CLUBS.find((c) => c.id === state.selectedId) || CLUBS[0]);
}

function price() { return '$' + CONFIG.monthlyAmount; }

function canSubmit() {
  const { name, email, card } = state.form;
  return name.trim().length > 1 && /.+@.+\..+/.test(email) && card.replace(/\s/g, '').length >= 12;
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

/* ---------- shared fragments ---------- */
function stepHeader(backAction) {
  const stepNum = STEP_ORDER.indexOf(state.step) + 1;
  return `
    <div class="step-header">
      <button class="step-back-btn" data-action="${backAction}" aria-label="Back">‹</button>
      <div class="step-dots">
        ${STEP_ORDER.map((_, i) => `<span class="step-dot${i < stepNum ? ' filled' : ''}"></span>`).join('')}
      </div>
    </div>`;
}

function footer(inner, extraClass = '') {
  return `
    <div class="sticky-footer">
      <div class="sticky-footer-inner ${extraClass}">${inner}</div>
    </div>`;
}

function sponsorBar(c, size = '') {
  if (!c.showCap) return '';
  return `
    <div class="sponsor-status ${size}">
      <div class="sponsor-status-row">
        <span class="sponsor-status-label">Sponsors</span>
        <span class="sponsor-status-value">${c.filled} of ${c.goal}</span>
      </div>
      <div class="sponsor-status-track"><div class="sponsor-status-fill" style="width:${c.fillPct};"></div></div>
    </div>`;
}

/* ---------- screens ---------- */
function renderBrowse() {
  const clubs = CLUBS.map(decorateClub);
  return `
    <header class="browse-header">
      <span class="browse-kicker">Club Sponsorship</span>
      <img src="${IMG('logo-younglife.png')}" alt="Young Life" class="browse-logo">
    </header>

    <div class="hero">
      <div class="hero-overlay">
        <h1 class="hero-title">Stand with a club.<br>Know the kids by name.</h1>
      </div>
    </div>

    <section class="intro">
      <p class="intro-text">Sponsor a specific Young Life club for <strong>${price()} a month</strong>. You'll hear how it's going, in their words — real kids, real stories, all year long.</p>
      <div class="expect-block">
        <div class="kicker-label">What to expect as a club sponsor</div>
        <div class="expect-list">
          <div class="expect-item">
            <div class="expect-icon">✉️</div>
            <div>
              <div class="expect-title">Monthly club updates in your inbox</div>
              <p class="expect-desc">Photos, stories, and what's happening week to week at your club.</p>
            </div>
          </div>
          <div class="expect-item">
            <div class="expect-icon">📈</div>
            <div>
              <div class="expect-title">Attendance and camp numbers</div>
              <p class="expect-desc">Real, measurable growth you helped make happen.</p>
            </div>
          </div>
          <div class="expect-item">
            <div class="expect-icon">🧡</div>
            <div>
              <div class="expect-title">A kid's story</div>
              <p class="expect-desc">The one who wouldn't be there without someone showing up for them.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="section-header-row">
      <h2 class="section-title">Choose a club</h2>
      <span class="section-count">${CLUBS.length} clubs</span>
    </div>

    <div class="map-wrap">
      <div class="map-panel">
        <div id="regional-map" class="leaflet-map"></div>
        <div class="map-badge">📍 Jinotega department, N. Nicaragua</div>
      </div>
      <div class="map-hint">Tap a pin to open that club</div>
    </div>

    <div class="club-list">
      ${clubs.map((club) => `
        <button class="club-card" data-action="select-club" data-id="${club.id}">
          <div class="club-card-photo" style="background-image:url('${club.photo}');">
            ${club.isFull ? '<span class="club-card-badge">Fully sponsored</span>' : ''}
          </div>
          <div class="club-card-body">
            <h3 class="club-card-name">${esc(club.name)} Club</h3>
            <div class="club-card-meta">${esc(club.location)} · ${club.size} kids</div>
            ${club.showCap ? `
              <div class="club-card-progress-row">
                <div class="club-card-progress-track"><div class="club-card-progress-fill" style="width:${club.fillPct};"></div></div>
                <span class="club-card-progress-label">${club.filled} of ${club.goal}</span>
              </div>` : ''}
          </div>
        </button>`).join('')}
    </div>`;
}

function renderClub() {
  const c = getSelectedClub();
  return `
    <div class="club-hero" style="background-image:url('${c.photo}');">
      <button class="back-btn" data-action="to-browse" aria-label="Back to clubs">‹</button>
    </div>
    <div class="club-layout">
      <div class="club-body">
        <div class="club-tag">${esc(c.regionTag)}</div>
        <h1 class="club-title">${esc(c.name)} Club</h1>
        <div class="club-location">${esc(c.exactLocation)}</div>
        <p class="club-story">${esc(c.story)}</p>

        <div class="stat-row">
          <div class="stat-card">
            <div class="stat-number">${c.size}</div>
            <div class="stat-label">kids on a full club night</div>
          </div>
          <div class="stat-card">
            <div class="stat-number">${c.teamCount}</div>
            <div class="stat-label">leaders &amp; volunteers</div>
          </div>
        </div>

        <div class="mobile-only">${sponsorBar(c)}</div>

        <div class="kicker-label">The people there every week</div>
        <div class="team-row">
          ${c.team.map((p) => `
            <div class="team-member">
              <div class="team-photo" style="background-image:url('${p.photo}');"></div>
              <div class="team-name">${esc(p.name)}</div>
              <div class="team-role">${esc(p.role)}</div>
            </div>`).join('')}
        </div>

        <div class="kicker-label">Where they meet</div>
        <div class="location-map">
          <div id="club-location-map" class="leaflet-map"></div>
          <div class="location-map-coords">${esc(c.coords)}</div>
        </div>
        <div class="location-caption">
          <span>${esc(c.exactLocation)}</span>
          <a href="${c.mapsUrl}" target="_blank" rel="noopener">Open in Maps ↗</a>
        </div>

        <div class="kicker-label">A student's story</div>
        <div class="story-card">
          <div class="story-photo" style="background-image:url('${c.kidPhoto}');">
            <span class="story-badge">Sample</span>
          </div>
          <div class="story-body">
            <div class="story-name">${esc(c.kidName)}, ${c.kidAge}</div>
            <p class="story-text">${esc(c.kidStory)}</p>
          </div>
        </div>
      </div>

      <aside class="club-aside">
        <div class="aside-card">
          <div class="aside-kicker">Sponsor ${esc(c.name)}</div>
          <div class="aside-price">${price()}<span class="unit">/month</span></div>
          <p class="aside-note">Going entirely to ${esc(c.name)} — leaders, camp, and club nights.</p>
          ${sponsorBar(c, 'flat')}
          <button class="btn-primary" data-action="to-commit">Sponsor this club</button>
        </div>
      </aside>
    </div>

    <div class="mobile-only">
      ${footer(`
        <div class="sticky-footer-row">
          <span class="sticky-footer-label">Your support</span>
          <span class="sticky-footer-price">${price()}<span class="unit">/month</span></span>
        </div>
        <button class="btn-primary" data-action="to-commit">Sponsor this club</button>`)}
    </div>`;
}

function renderCommit() {
  const c = getSelectedClub();
  return `
    <div class="flow">
      ${stepHeader('to-club')}
      <div class="flow-body">
        <div class="kicker-label">Your monthly gift</div>
        <div class="commit-amount-row">
          <h1 class="commit-amount">${price()}</h1>
          <span class="commit-amount-suffix">/ month</span>
        </div>
        <p class="commit-sub">Going entirely to <strong>${esc(c.name)}</strong>, ${esc(c.location)}.</p>

        <div class="commit-holds-label">Here's what that holds up:</div>
        <div class="commit-list">
          <div class="commit-item">
            <div class="commit-item-icon">🪑</div>
            <p class="commit-item-text">A leader who keeps showing up — at school, at practice, at club night.</p>
          </div>
          <div class="commit-item">
            <div class="commit-item-icon">⛺</div>
            <p class="commit-item-text">A spot at summer camp for a kid who couldn't otherwise go.</p>
          </div>
          <div class="commit-item">
            <div class="commit-item-icon">🤝</div>
            <p class="commit-item-text">The slow, ordinary work of one caring adult, all year long.</p>
          </div>
        </div>
      </div>
    </div>
    ${footer('<button class="btn-primary" data-action="to-benefits">Continue</button>')}`;
}

function renderBenefits() {
  return `
    <div class="flow">
      ${stepHeader('to-commit')}
      <div class="flow-body">
        <h1 class="flow-title">What you'll get</h1>
        <p class="benefits-sub">Not a dashboard. Just enough to stay close.</p>
        <div class="benefits-list">
          <div class="benefits-card">
            <h3 class="benefits-card-title">A letter a few times a year</h3>
            <p class="benefits-card-text">Three or four notes from the leaders on the ground — what's happening, who's showing up, what they're praying for.</p>
          </div>
          <div class="benefits-card">
            <h3 class="benefits-card-title">Real names, real faces</h3>
            <p class="benefits-card-text">Stories about actual kids, not statistics. People you'll come to recognize over the year.</p>
          </div>
          <div class="benefits-card">
            <h3 class="benefits-card-title">That's the whole thing</h3>
            <p class="benefits-card-text">No app to check, no tiers to climb. You're simply part of this club now.</p>
          </div>
        </div>
      </div>
    </div>
    ${footer('<button class="btn-primary" data-action="to-capture">Continue</button>')}`;
}

function renderCapture() {
  const c = getSelectedClub();
  const f = state.form;
  return `
    <div class="flow">
      ${stepHeader('to-benefits')}
      <div class="flow-body capture">
        <h1 class="flow-title">Your details</h1>

        <div class="field-group">
          <div>
            <label class="field-label" for="f-name">Full name</label>
            <input id="f-name" class="field-input" data-field="name" value="${esc(f.name)}" placeholder="Your name" autocomplete="name">
          </div>
          <div>
            <label class="field-label" for="f-email">Email</label>
            <input id="f-email" class="field-input" type="email" data-field="email" value="${esc(f.email)}" placeholder="you@email.com" autocomplete="email">
          </div>
        </div>

        <div class="payment-header-row">
          <h2 class="payment-title">Payment</h2>
          <span class="payment-secure-badge">🔒 Secured</span>
        </div>
        <div class="payment-fields">
          <div>
            <label class="field-label" for="f-card">Card number</label>
            <input id="f-card" class="field-input mono" data-field="card" value="${esc(f.card)}" placeholder="1234  5678  9012  3456" inputmode="numeric" autocomplete="cc-number">
          </div>
          <div class="payment-row">
            <div class="payment-col">
              <label class="field-label" for="f-exp">Expiry</label>
              <input id="f-exp" class="field-input" data-field="exp" value="${esc(f.exp)}" placeholder="MM / YY" autocomplete="cc-exp">
            </div>
            <div class="payment-col">
              <label class="field-label" for="f-cvc">CVC</label>
              <input id="f-cvc" class="field-input" data-field="cvc" value="${esc(f.cvc)}" placeholder="123" inputmode="numeric" autocomplete="cc-csc">
            </div>
          </div>
        </div>
      </div>
    </div>
    ${footer(`
      <div class="sticky-footer-row inset">
        <span class="sticky-footer-label">${price()} to ${esc(c.name)}</span>
        <span class="sticky-footer-amount">${price()}.00</span>
      </div>
      <button class="btn-primary" data-action="to-confirm"${canSubmit() ? '' : ' disabled'}>Begin sponsorship</button>`, 'tall')}`;
}

function renderConfirm() {
  const c = getSelectedClub();
  return `
    <div class="confirm-page">
      <div class="confirm-body">
        <div class="confirm-icon">🤍</div>
        <div class="confirm-kicker">It's done</div>
        <h1 class="confirm-title">You're now sponsoring ${esc(c.name)}.</h1>
        <p class="confirm-text">Starting this month, you're part of what happens in ${esc(c.location)} — the club nights, the long conversations, the kids who keep coming back because someone finally kept coming back for them.</p>
        <p class="confirm-text last">You'll hear how it's going, in their words. Thank you for standing with them.</p>

        <div class="confirm-spacer">
          <div class="confirm-card">
            <div class="confirm-card-row">
              <span class="confirm-card-label">Your sponsorship</span>
              <span class="confirm-card-value">${price()}/month</span>
            </div>
            <div class="confirm-divider"></div>
            <p class="confirm-card-note">Your first letter from ${esc(c.name)} arrives this season. A receipt is on its way to your email.</p>
          </div>
          <button class="btn-secondary" data-action="restart">Back to clubs</button>
          <div class="confirm-logo-row"><img src="${IMG('logo-younglife.png')}" alt="Young Life" class="confirm-logo"></div>
        </div>
      </div>
    </div>`;
}

/* ---------- live maps (Leaflet) ---------- */
const TILE_SOURCES = [
  {
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    options: {
      subdomains: 'abcd',
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions" target="_blank" rel="noopener">CARTO</a>',
    },
  },
  {
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    options: {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',
    },
  },
];

const maps = [];

function teardownMaps() {
  while (maps.length) maps.pop().remove();
}

// Falls back to the next tile provider if the current one fails before any tile loads.
function addTiles(map, index = 0) {
  const src = TILE_SOURCES[index];
  const layer = L.tileLayer(src.url, src.options);
  let loaded = false;
  let errors = 0;
  layer.on('tileload', () => { loaded = true; });
  layer.on('tileerror', () => {
    errors += 1;
    if (!loaded && errors >= 3 && index + 1 < TILE_SOURCES.length) {
      map.removeLayer(layer);
      addTiles(map, index + 1);
    }
  });
  layer.addTo(map);
}

function pinIcon({ size, dotSize, label }) {
  const w = label ? 120 : size;
  const h = label ? size + 21 : size;
  const labelHtml = label ? `<span class="leaflet-pin-label">${esc(label)}</span>` : '';
  return L.divIcon({
    className: 'leaflet-pin-icon',
    html: `${labelHtml}<span class="leaflet-pin" style="width:${size}px;height:${size}px;"><span class="leaflet-pin-dot" style="width:${dotSize}px;height:${dotSize}px;"></span></span>`,
    iconSize: [w, h],
    iconAnchor: [w / 2, h],
  });
}

function createMap(el, opts) {
  const map = L.map(el, { zoomControl: false, scrollWheelZoom: false, ...opts });
  L.control.zoom({ position: 'bottomright' }).addTo(map);
  addTiles(map);
  maps.push(map);
  // The container can still be settling (fonts, layout) on first paint; re-measure once it has.
  requestAnimationFrame(() => map.invalidateSize());
  return map;
}

function initRegionalMap() {
  const el = document.getElementById('regional-map');
  if (!el || !window.L) return;
  const map = createMap(el);
  const bounds = L.latLngBounds(CLUBS.map((c) => [c.lat, c.lng]));
  map.fitBounds(bounds, { padding: [40, 40] });
  CLUBS.forEach((club) => {
    L.marker([club.lat, club.lng], { icon: pinIcon({ size: 22, dotSize: 7, label: club.name }), title: club.name })
      .on('click', () => { state.selectedId = club.id; goTo('club'); })
      .addTo(map);
  });
}

function initClubMap(club) {
  const el = document.getElementById('club-location-map');
  if (!el || !window.L) return;
  const map = createMap(el);
  map.setView([club.lat, club.lng], 12);
  L.marker([club.lat, club.lng], { icon: pinIcon({ size: 28, dotSize: 10 }), title: club.name }).addTo(map);
}

/* ---------- render + events ---------- */
const SCREENS = {
  browse: renderBrowse,
  club: renderClub,
  commit: renderCommit,
  benefits: renderBenefits,
  capture: renderCapture,
  confirm: renderConfirm,
};

function render() {
  teardownMaps();
  const app = document.getElementById('app');
  app.innerHTML = SCREENS[state.step]();
  app.dataset.screen = state.step;
  window.scrollTo(0, 0);
  if (state.step === 'browse') initRegionalMap();
  else if (state.step === 'club') initClubMap(getSelectedClub());
}

function goTo(step) {
  state.step = step;
  render();
}

document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');

  app.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    switch (target.dataset.action) {
      case 'select-club':
        state.selectedId = target.dataset.id;
        goTo('club');
        break;
      case 'to-browse': goTo('browse'); break;
      case 'to-club': goTo('club'); break;
      case 'to-commit': goTo('commit'); break;
      case 'to-benefits': goTo('benefits'); break;
      case 'to-capture': goTo('capture'); break;
      case 'to-confirm':
        if (canSubmit()) goTo('confirm');
        break;
      case 'restart':
        state.form = { ...EMPTY_FORM };
        goTo('browse');
        break;
    }
  });

  // Patch only the submit button; a full re-render would steal input focus.
  app.addEventListener('input', (e) => {
    const field = e.target.dataset.field;
    if (!field) return;
    state.form[field] = e.target.value;
    const btn = app.querySelector('[data-action="to-confirm"]');
    if (btn) btn.disabled = !canSubmit();
  });

  render();
});
