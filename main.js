// ── DATA ──

const smallGames = [
  { name: "Snake classic", desc: "Klasik snake game. Keyboard & touch.", emoji: "🐍", path: "games/snake/index.html", status: "play" },
  { name: "More coming soon", desc: "Game baru sedang dibuild.", emoji: "🎮", path: "", status: "soon" },
];

const seriousGames = [
  { name: "Car simulator", desc: "Top-view 2D car sim, manual transmission 5 gears, touch steering. Android APK.", emoji: "🚗", itch: "https://itch.io", status: "itch" },
];

const apps = [
  {
    icon: "🧺", name: "Laundree", cat: "Laundry business management",
    desc: "Kelola order laundry, karyawan, jadwal antar-jemput, dan keuangan. WhatsApp integration, BMKG weather, RGB theme.",
    features: ["Order tracking","Karyawan","WhatsApp","Kalender","Free / Pro"],
    free: "#", pro: "https://gumroad.com", proLabel: "Pro Rp 29k/bln"
  },
  {
    icon: "🌾", name: "Farmer Note", cat: "Farm management app",
    desc: "Pencatatan perkebunan, stok, keuangan, dan kontak tani. Cuaca BMKG tingkat kecamatan (adm3) + GPS.",
    features: ["Kebun","Stok","Keuangan","BMKG adm3","GPS otomatis"],
    free: "#", pro: "https://gumroad.com", proLabel: "APK Coming soon"
  },
  {
    icon: "📋", name: "Awan Daily", cat: "Personal organizer",
    desc: "5 tab: Home, Project, Work, Daily, Health. Canvas gambar, kalender mini, jadwal sholat, habit tracker, water tracker.",
    features: ["5 tabs","Drawing","Habit tracker","Water tracker","Kalender"],
    free: "#", pro: null, proLabel: null
  },
];

// ── RENDER ──

function renderGames() {
  const sg = document.getElementById('smallGames');
  sg.innerHTML = smallGames.map(g => `
    <div class="game-card" onclick="${g.status==='play' ? `openGame('${g.path}','${g.name}')` : ''}">
      <div class="game-thumb">${g.emoji}</div>
      <div class="game-info">
        <span class="game-tag ${g.status==='play' ? 'tag-free' : g.status==='soon' ? 'tag-soon' : ''}">
          ${g.status==='play' ? 'Free play' : g.status==='soon' ? 'Coming soon' : ''}
        </span>
        <div class="game-name">${g.name}</div>
        <div class="game-desc">${g.desc}</div>
        ${g.status==='play' ? `<div class="play-badge">▶ Play now</div>` : ''}
      </div>
    </div>`).join('');

  const sgg = document.getElementById('seriousGames');
  sgg.innerHTML = seriousGames.map(g => `
    <a class="game-card" href="${g.itch}" target="_blank" rel="noopener">
      <div class="game-thumb">${g.emoji}</div>
      <div class="game-info">
        <span class="game-tag tag-paid">itch.io</span>
        <div class="game-name">${g.name}</div>
        <div class="game-desc">${g.desc}</div>
        <div class="play-badge" style="color:var(--accent3)">&#8599; Get on itch.io</div>
      </div>
    </a>`).join('');
}

function renderApps() {
  document.getElementById('appCards').innerHTML = apps.map(a => `
    <div class="app-card">
      <div class="app-header">
        <div class="app-icon">${a.icon}</div>
        <div>
          <div class="app-name">${a.name}</div>
          <div class="app-cat">${a.cat}</div>
        </div>
      </div>
      <div class="app-desc">${a.desc}</div>
      <div class="app-features">${a.features.map(f => `<span class="feat-chip">${f}</span>`).join('')}</div>
      <div class="app-btns">
        <a class="app-btn-free" href="${a.free}">Coba gratis</a>
        ${a.pro
          ? `<a class="app-btn-pro" href="${a.pro}" target="_blank">${a.proLabel}</a>`
          : `<span class="app-btn-pro" style="opacity:.5;cursor:default">${a.proLabel || 'Free only'}</span>`}
      </div>
    </div>`).join('');
}

// ── MODAL ──

function openGame(path, title) {
  if (!path) return;
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('gameFrame').src = path;
  document.getElementById('gameModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeGame() {
  document.getElementById('gameModal').classList.remove('open');
  document.getElementById('gameFrame').src = '';
  document.body.style.overflow = '';
}

function closeModal(e) {
  if (e.target === e.currentTarget) closeGame();
}

// ── NAV ──

function toggleNav() {
  document.getElementById('slideNav').classList.toggle('open');
}

// ── INIT ──

renderGames();
renderApps();
