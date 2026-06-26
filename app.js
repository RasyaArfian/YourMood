/* ======================================
   YourMood – app.js
   PMS Relief Interactive Web App
   ====================================== */

// ---- PETALS ANIMATION ----
(function spawnPetals() {
  const container = document.getElementById('petalsContainer');
  const petals = ['🌸','🌺','✿','❀','🌷','💮'];
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.textContent = petals[Math.floor(Math.random() * petals.length)];
    p.style.left = Math.random() * 100 + 'vw';
    p.style.fontSize = (0.8 + Math.random() * 1) + 'rem';
    p.style.animationDuration = (8 + Math.random() * 10) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    container.appendChild(p);
  }
})();

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  hamburger.textContent = mobileMenu.classList.contains('open') ? '✕' : '☰';
});
function closeMobile() {
  mobileMenu.classList.remove('open');
  hamburger.textContent = '☰';
}
// close on outside click
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
    mobileMenu.classList.remove('open');
    hamburger.textContent = '☰';
  }
});

// ---- SMOOTH SCROLL (for older browsers) ----
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- TOAST ----
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3200);
}

// ---- MOOD CHECK ----
const moodResponses = {
  sakit: {
    emoji: '🛁',
    title: 'Sayang, aku tau kamu lagi kesakitan...',
    msg: 'Nyeri PMS itu nyata dan validasi penuh untukmu. Coba kompres hangat di perutmu, berbaring dengan lutut sedikit ditekuk, dan minum air hangat. Kalau mau, nyalain lagu HIVI favoritmu biar ada temennya. Semuanya baik-baik aja, ini akan berlalu 💕'
  },
  kesel: {
    emoji: '😤',
    title: 'Boleh kesel, itu valid banget!',
    msg: 'Mood swing saat PMS itu karena hormon, bukan karena kamu berlebihan. Kamu nggak lebay, kamu manusia biasa yang lagi dalam kondisi nggak enak. Mau coba napas bareng dulu? Atau gambar bebas di kanvas bawah? 🎨'
  },
  sedih: {
    emoji: '💕',
    title: 'Ayo nangis kalau perlu, itu sehat!',
    msg: 'Nangis itu bukan tanda lemah. Hormon progesteron yang turun bikin kamu lebih sensitif — dan itu sangat manusiawi. Kalau mau nangis, nangis aja. Aku di sini. Setelah itu coba dengerin lagu HIVI yang enak yuk 🎵'
  },
  lelah: {
    emoji: '😴',
    title: 'Istirahat itu bukan malas!',
    msg: 'Tubuhmu lagi kerja keras banget. PMS menguras energi secara fisik dan emosional. Izinin dirimu untuk rebahan, nggak produktif, dan cuma nikmatin musik atau baca buku. Kamu nggak harus produktif hari ini 🌙'
  },
  makan: {
    emoji: '🍦',
    title: 'Makan yang enak itu self-care!',
    msg: 'Pengen seblak? Es krim? Matcha? Semua boleh! Makanan yang kamu suka bisa meningkatkan serotonin dan bikin mood lebih baik. Cobain spin wheel makanan di bawah buat inspirasi menu hari ini! 🎡'
  },
  oke: {
    emoji: '✨',
    title: 'Bagus banget, kamu hebat!',
    msg: 'Senang banget kamu lagi lumayan oke! Jaga terus mood-nya ya. Mau lanjut dengerin musik HIVI, melukis, atau jalan-jalan virtual? Pilih aktivitas yang paling bikin kamu happy hari ini 🌸'
  }
};

function selectMood(el) {
  document.querySelectorAll('.mood-card').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  const mood = el.dataset.mood;
  const res = moodResponses[mood];
  const box = document.getElementById('moodResponse');
  const content = document.getElementById('responseContent');
  content.innerHTML = `
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:12px;">
      <span style="font-size:2.5rem;">${res.emoji}</span>
      <h3>${res.title}</h3>
    </div>
    <p style="color:var(--grey);line-height:1.8;">${res.msg}</p>
  `;
  box.style.display = 'block';
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  showToast('Perasaanmu didengar 💕');
}

// ---- BREATHING EXERCISE ----
let breathingActive = false;
let breathInterval;
const breathSteps = [
  { text: 'Tarik napas...', instruction: '🌬️ Hirup pelan-pelan lewat hidung...', cls: 'inhale', duration: 4000 },
  { text: 'Tahan...', instruction: '⏸ Tahan napas sebentar...', cls: '', duration: 2000 },
  { text: 'Hembuskan...', instruction: '💨 Keluarkan perlahan lewat mulut...', cls: 'exhale', duration: 6000 },
  { text: 'Istirahat...', instruction: '✨ Rileks sebentar...', cls: '', duration: 2000 },
];
let breathIdx = 0;
let breathCount = 0;

function startBreathing() {
  if (breathingActive) {
    stopBreathing();
    return;
  }
  breathingActive = true;
  document.getElementById('breathBtn').textContent = '⏹ Stop';
  breathIdx = 0;
  breathCount = 0;
  runBreathStep();
}

function runBreathStep() {
  if (!breathingActive) return;
  const step = breathSteps[breathIdx % breathSteps.length];
  const circle = document.getElementById('breathCircle');
  const txt = document.getElementById('breathText');
  const inst = document.getElementById('breathInstruction');

  circle.className = 'breath-circle ' + (step.cls || '');
  txt.textContent = step.text;
  inst.textContent = step.instruction;

  breathInterval = setTimeout(() => {
    breathIdx++;
    if (breathIdx % breathSteps.length === 0) breathCount++;
    if (breathCount >= 5) {
      stopBreathing(true);
    } else {
      runBreathStep();
    }
  }, step.duration);
}

function stopBreathing(completed = false) {
  breathingActive = false;
  clearTimeout(breathInterval);
  document.getElementById('breathCircle').className = 'breath-circle';
  document.getElementById('breathText').textContent = 'Tekan Start';
  document.getElementById('breathInstruction').textContent = completed
    ? '🌟 Bagus banget! Kamu sudah 5 siklus! 💕'
    : 'Tenang aja, ikutin aja napasnya 💕';
  document.getElementById('breathBtn').textContent = 'Start Napas Bareng';
  if (completed) showToast('🌟 5 siklus selesai! Hebat banget kamu!');
}

// ---- MUSIC PLAYER ----
// Menggunakan YouTube embed untuk streaming online
const songs = [
  {
    title: "Siapkah Kau 'Tuk Jatuh Cinta Lagi",
    mood: 'Untuk kamu yang siap bangkit lagi 💪',
    emoji: '💫',
    ytId: 'kX1O93X77d4'
  },
  {
    title: 'Semenjak Ada Dirimu',
    mood: 'Yovie Widianto x HIVI! – bikin hati adem 💕',
    emoji: '🌹',
    ytId: 'pyLDM9NeRnQ'
  },
  {
    title: 'Orang Ke-3',
    mood: 'Ketika hati perlu dimengerti 💕',
    emoji: '💔',
    ytId: 'IGqTw72o5wI'
  },
  {
    title: 'Pelangi',
    mood: 'Setelah hujan pasti ada pelangi 🌈',
    emoji: '🌈',
    ytId: 'Q6EyNEX6BOc'
  },
  {
    title: 'Curi-Curi',
    mood: 'Manis dan bikin mood naik 🌸',
    emoji: '💝',
    ytId: 'tUJAxxm1y1I'
  },
  {
    title: 'Mata ke Hati (Acoustic)',
    mood: 'Lagu manis yang bikin senyum 🌸',
    emoji: '👀',
    ytId: 'e2NbAsNX8c4'
  },
  {
    title: 'Remaja',
    mood: 'Nostalgia & semangat muda 🌟',
    emoji: '✨',
    ytId: '7bJJXa49bEk'
  },
  {
    title: 'Heartbeat',
    mood: 'Energi positif buat hari ini 💓',
    emoji: '💓',
    ytId: '4TZYnOPUaw8'
  }
];

let currentSong = -1;
let isPlaying = false;

function renderPlaylist() {
  const list = document.getElementById('playlistList');
  list.innerHTML = songs.map((s, i) => `
    <div class="playlist-item${currentSong === i ? ' active' : ''}" onclick="playSong(${i})" id="pli_${i}">
      <span class="pl-num">${String(i+1).padStart(2,'0')}</span>
      <div class="pl-info">
        <div class="pl-title">${s.title}</div>
        <div class="pl-mood">${s.mood}</div>
      </div>
      <span class="pl-emoji">${s.emoji}</span>
      <span class="pl-play-icon">${currentSong === i ? '▶' : ''}</span>
    </div>
  `).join('');
}

function playSong(idx) {
  currentSong = idx;
  isPlaying = true;
  const s = songs[idx];

  // Update info bar
  document.getElementById('playerTitle').textContent = s.title;
  document.getElementById('playerMood').textContent  = s.mood;
  document.getElementById('playerAlbum').textContent = s.emoji;
  document.getElementById('playerAlbum').classList.add('spinning');
  document.getElementById('playBtn').textContent = '⏸';

  // Show bar & controls
  document.getElementById('nowPlayingBar').style.display  = 'flex';
  document.getElementById('playerControls').style.display = 'flex';

  renderPlaylist();
  showToast('🎵 ' + s.title + ' – HIVI!');

  // Load local video
  openVideo(idx);
}

function togglePlay() {
  if (currentSong === -1) { playSong(0); return; }
  const frame = document.getElementById('ytIframe');
  if (!frame) return;
  if (isPlaying) {
    frame.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
    isPlaying = false;
    document.getElementById('playerAlbum').classList.remove('spinning');
    document.getElementById('playBtn').textContent = '▶';
  } else {
    frame.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
    isPlaying = true;
    document.getElementById('playerAlbum').classList.add('spinning');
    document.getElementById('playBtn').textContent = '⏸';
  }
}

function prevSong() {
  const idx = currentSong <= 0 ? songs.length - 1 : currentSong - 1;
  playSong(idx);
}
function nextSong() {
  const idx = (currentSong + 1) % songs.length;
  playSong(idx);
}

function openVideo(idx) {
  const s = songs[idx];
  const placeholder = document.getElementById('videoPlaceholder');
  const embed       = document.getElementById('youtubeEmbed');

  // Hide placeholder, show video area
  placeholder.style.display = 'none';
  embed.style.display = 'flex';

  // Update title
  const ytTitle = document.getElementById('ytTitle');
  if (ytTitle) ytTitle.textContent = '🎵 ' + s.title + ' – HIVI!';

  // Replace content with YouTube iframe embed
  const frameWrap = document.getElementById('videoFrameWrap');
  frameWrap.innerHTML = `
    <iframe
      id="ytIframe"
      src="https://www.youtube.com/embed/${s.ytId}?autoplay=1&enablejsapi=1&rel=0&modestbranding=1"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
      style="width:100%;height:100%;display:block;border:none;background:#000;"
    ></iframe>
  `;

  // Scroll into view
  embed.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function closeYoutube() {
  const frameWrap = document.getElementById('videoFrameWrap');
  if (frameWrap) frameWrap.innerHTML = '';
  document.getElementById('youtubeEmbed').style.display    = 'none';
  document.getElementById('videoPlaceholder').style.display = 'flex';
  document.getElementById('nowPlayingBar').style.display    = 'none';
  document.getElementById('playerControls').style.display  = 'none';
  document.getElementById('playerAlbum').classList.remove('spinning');
  currentSong = -1;
  isPlaying   = false;
  renderPlaylist();
}

renderPlaylist();

// ---- BOOK QUOTES ----
const quotes = [
  { text: 'Kamu tidak perlu menunggu sempurna untuk memulai. Mulailah, dan kesempurnaan akan mengikutimu.', source: '— The Alchemist, Paulo Coelho' },
  { text: 'Kau adalah badai yang datang, dengan segala petirmu dan hujan lebatmu. Kau adalah keindahan itu sendiri.', source: '— Rupi Kaur, Milk and Honey' },
  { text: 'Perempuan yang kuat bukan mereka yang tidak pernah menangis, tapi mereka yang terus berdiri setelah menangis.', source: '— Unknown Author' },
  { text: 'Membaca adalah jendela ke dunia. Tapi kamu sendiri adalah pintu ke segala kemungkinan.', source: '— Unknown Author' },
  { text: 'Kadang hal terbaik yang bisa kamu lakukan adalah tidak berpikir, tidak bertanya-tanya, tidak terobsesi, dan cukup bernapas.', source: '— Dory, Finding Nemo 🐟' },
  { text: 'Kamu berhak merasa sedih. Kamu berhak merasa kesal. Tapi kamu juga berhak untuk sembuh dan mekar kembali.', source: '— YourMood 🌸' },
  { text: 'Pada hari-hari yang berat, beri dirimu izin untuk lembut terhadap dirimu sendiri. Kamu sudah cukup berjuang.', source: '— Brené Brown' },
  { text: 'Satu cangkir teh, satu buku, dan satu sudut nyaman — itu sudah cukup untuk menjadi hari yang baik.', source: '— Unknown Author' },
  { text: 'Rasa sakitmu saat ini sedang mengajarkanmu kekuatan yang belum kamu tahu kamu miliki.', source: '— YourMood 🌷' },
  { text: 'Kamu terlalu indah untuk dirusak oleh hari-hari yang keras. Teruslah mekar, pelan-pelan pun tak apa.', source: '— Rupi Kaur' }
];
let quoteIdx = 0;

function renderQuoteDots() {
  const dots = document.getElementById('quoteDots');
  dots.innerHTML = quotes.map((_, i) =>
    `<div class="q-dot${i === quoteIdx ? ' active' : ''}" onclick="goToQuote(${i})"></div>`
  ).join('');
}
function showQuote() {
  const q = quotes[quoteIdx];
  document.getElementById('quoteText').textContent = q.text;
  document.getElementById('quoteSource').textContent = q.source;
  renderQuoteDots();
}
function nextQuote() {
  quoteIdx = (quoteIdx + 1) % quotes.length;
  showQuote();
}
function prevQuote() {
  quoteIdx = (quoteIdx - 1 + quotes.length) % quotes.length;
  showQuote();
}
function goToQuote(i) { quoteIdx = i; showQuote(); }
renderQuoteDots();

// ---- CANVAS DRAWING ----
const canvas = document.getElementById('drawCanvas');
const ctx = canvas.getContext('2d');
let drawing = false;
let currentColor = '#F4A7B9';
let currentBrush = 8;
let isEraser = false;
let lastX = 0, lastY = 0;

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  const displayW = canvas.clientWidth;
  const displayH = canvas.clientHeight;
  canvas.width  = displayW * ratio;
  canvas.height = displayH * ratio;
  ctx.scale(ratio, ratio);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function getPos(e) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.clientWidth  / canvas.clientWidth;
  const scaleY = canvas.clientHeight / canvas.clientHeight;
  if (e.touches) {
    return {
      x: (e.touches[0].clientX - rect.left) * scaleX,
      y: (e.touches[0].clientY - rect.top)  * scaleY
    };
  }
  return { x: e.clientX - rect.left, y: e.clientY - rect.top };
}

canvas.addEventListener('mousedown',  e => { drawing = true; [lastX, lastY] = [getPos(e).x, getPos(e).y]; });
canvas.addEventListener('mousemove',  e => { if (!drawing) return; drawLine(getPos(e)); });
canvas.addEventListener('mouseup',    () => drawing = false);
canvas.addEventListener('mouseleave', () => drawing = false);

canvas.addEventListener('touchstart',  e => { e.preventDefault(); drawing = true; const p = getPos(e); lastX = p.x; lastY = p.y; }, { passive: false });
canvas.addEventListener('touchmove',   e => { e.preventDefault(); if (!drawing) return; drawLine(getPos(e)); }, { passive: false });
canvas.addEventListener('touchend',    () => drawing = false);

function drawLine(pos) {
  ctx.beginPath();
  ctx.moveTo(lastX, lastY);
  ctx.lineTo(pos.x, pos.y);
  ctx.strokeStyle = isEraser ? '#FFFAF8' : currentColor;
  ctx.lineWidth   = isEraser ? currentBrush * 3 : currentBrush;
  ctx.lineCap     = 'round';
  ctx.lineJoin    = 'round';
  ctx.stroke();
  lastX = pos.x; lastY = pos.y;
}

function setColor(el) {
  isEraser = false;
  currentColor = el.dataset.color;
  document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
  el.classList.add('active');
}
function setEraser() {
  isEraser = true;
  document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
  document.querySelector('.color-dot.eraser').classList.add('active');
}
function updateBrush(v) {
  currentBrush = parseInt(v);
  document.getElementById('brushSizeLabel').textContent = v;
}
function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  showToast('🗑 Kanvas dibersihkan!');
}
function saveCanvas() {
  const link = document.createElement('a');
  link.download = 'moodart_' + Date.now() + '.png';
  link.href = canvas.toDataURL();
  link.click();
  showToast('💾 Karya senimu tersimpan!');
}

// ---- VIRTUAL WALK ----
const placeData = {
  taman: [
    { emoji: '🌸🌿🦋🌺🌸', text: 'Kamu berjalan pelan di taman penuh bunga. Angin semilir, wangi bunga di sekitarmu. Semua baik-baik saja... 💕' },
    { emoji: '🌷🌼🐝🌹🌻', text: 'Bunga-bunga mekar menyambut kedatanganmu. Matahari hangat menyinarimu dengan lembut. Kamu aman di sini. 🌟' },
  ],
  pantai: [
    { emoji: '🌊🐚🏖✨🌊', text: 'Suara ombak yang menenangkan... pasir putih di bawah kakimu. Biarkan gelombang membawa semua stresmu pergi. 🌊' },
    { emoji: '🦀🐠🌅🌴🦋', text: 'Senja di tepi pantai, langit warna oranye dan pink. Secangkir matcha di tangan, napas panjang... sempurna. 🌅' },
  ],
  cafe: [
    { emoji: '☕🍰🕯📖🌿', text: 'Kamu duduk di pojok café favorit. Aroma kopi mengisi udara. Musik lembut mengalun. Buku terbuka, matcha hangat... healing mode on. 📚' },
    { emoji: '🍵🧁🌸🎶✨', text: 'Lampu warm light, sofa empuk, matcha latte panas di tanganmu. Nggak ada yang perlu tergesa-gesa hari ini. 💫' },
  ],
  hutan: [
    { emoji: '🌲🍃🦌🌿🌙', text: 'Di antara pohon-pohon pinus yang tinggi. Udara sejuk dan segar masuk ke paru-parumu. Tenang banget. Alam menyembuhkanmu. 🍃' },
    { emoji: '🦋🌸🌲🌷✨', text: 'Cahaya matahari menembus celah-celah dedaunan. Suara burung merdu menemanimu. Kamu merasa sangat kecil, tapi sangat aman. 🌟' },
  ]
};
let currentPlace = 'taman';
let placeVariantIdx = 0;

function selectPlace(el, place) {
  currentPlace = place;
  placeVariantIdx = 0;
  document.querySelectorAll('.place-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  showScene();
}
function generateScene() {
  const variants = placeData[currentPlace];
  placeVariantIdx = (placeVariantIdx + 1) % variants.length;
  showScene();
  showToast('✨ Destinasi baru menunggumu!');
}
function showScene() {
  const scene = placeData[currentPlace][placeVariantIdx];
  document.getElementById('sceneEmoji').textContent = scene.emoji;
  document.getElementById('sceneText').textContent  = scene.text;
}
showScene();

// ---- FOOD WHEEL ----
const foodItems = [
  { emoji: '🍦', name: 'Es Krim', desc: 'Dingin, manis, dan selalu bikin mood naik! Pilih rasa paling favoritmu.', color: '#F4A7B9' },
  { emoji: '🌶️', name: 'Seblak', desc: 'Pedas gurih bikin endorphin keluar! Tapi jangan terlalu pedas ya sayang 🌶', color: '#FF6B6B' },
  { emoji: '🍵', name: 'Matcha Latte', desc: 'L-theanine dalam matcha bantu tenangkan mood dan pikiran.', color: '#A8C5A0' },
  { emoji: '🍪', name: 'Dubai Cookie', desc: 'Chewy dan delicious! Comfort food terbaik untuk hari PMS.', color: '#C9A96E' },
  { emoji: '🍫', name: 'Dark Chocolate', desc: 'Boost serotonin dan mood kamu secara alami. Selalu ada di daftar!', color: '#6B4C3B' },
  { emoji: '🧋', name: 'Boba', desc: 'Sweet, chewy, dan nagih! Perfect companion buat hari rebahan.', color: '#D4A5A5' },
  { emoji: '🍜', name: 'Mie Pedas', desc: 'Hangat, pedas, dan comforting — trifecta sempurna buat PMS!', color: '#FFB347' },
  { emoji: '🍓', name: 'Buah Segar', desc: 'Vitamin C dan antioksidan untuk tubuhmu yang butuh nutrisi extra.', color: '#FF8C94' },
];

const wheelCanvas = document.getElementById('foodWheel');
const wheelCtx   = wheelCanvas.getContext('2d');
const numSlices  = foodItems.length;
const sliceAngle = (2 * Math.PI) / numSlices;
let wheelRotation = 0;
let spinning = false;

function drawWheel(rotation) {
  const cx = wheelCanvas.width / 2;
  const cy = wheelCanvas.height / 2;
  const r  = cx - 10;
  wheelCtx.clearRect(0, 0, wheelCanvas.width, wheelCanvas.height);

  for (let i = 0; i < numSlices; i++) {
    const start = rotation + i * sliceAngle - Math.PI / 2;
    const end   = start + sliceAngle;
    wheelCtx.beginPath();
    wheelCtx.moveTo(cx, cy);
    wheelCtx.arc(cx, cy, r, start, end);
    wheelCtx.closePath();
    wheelCtx.fillStyle = foodItems[i].color;
    wheelCtx.fill();
    wheelCtx.strokeStyle = 'white';
    wheelCtx.lineWidth = 2;
    wheelCtx.stroke();

    // Emoji
    wheelCtx.save();
    wheelCtx.translate(cx, cy);
    wheelCtx.rotate(start + sliceAngle / 2);
    wheelCtx.font = '22px serif';
    wheelCtx.textAlign = 'right';
    wheelCtx.fillText(foodItems[i].emoji, r - 16, 7);
    wheelCtx.restore();
  }

  // Center circle
  wheelCtx.beginPath();
  wheelCtx.arc(cx, cy, 28, 0, Math.PI * 2);
  wheelCtx.fillStyle = 'white';
  wheelCtx.fill();
  wheelCtx.strokeStyle = 'rgba(244,167,185,0.5)';
  wheelCtx.lineWidth = 2;
  wheelCtx.stroke();
  wheelCtx.font = 'bold 18px serif';
  wheelCtx.textAlign = 'center';
  wheelCtx.fillStyle = '#E07899';
  wheelCtx.fillText('🌸', cx, cy + 6);
}
drawWheel(0);

function spinWheel() {
  if (spinning) return;
  spinning = true;
  document.getElementById('spinBtn').disabled = true;
  document.getElementById('spinResult').style.display = 'none';

  const totalSpin  = 2 * Math.PI * (5 + Math.random() * 5);
  const duration   = 3500;
  const startTime  = performance.now();
  const startAngle = wheelRotation;

  function animate(now) {
    const elapsed  = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease     = 1 - Math.pow(1 - progress, 4);
    wheelRotation  = startAngle + totalSpin * ease;
    drawWheel(wheelRotation);

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      spinning = false;
      document.getElementById('spinBtn').disabled = false;
      // Determine result
      const norm  = (((-wheelRotation + Math.PI / 2) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      const idx   = Math.floor(norm / sliceAngle) % numSlices;
      const food  = foodItems[idx];
      showSpinResult(food);
    }
  }
  requestAnimationFrame(animate);
}

function showSpinResult(food) {
  document.getElementById('resultEmoji').textContent = food.emoji;
  document.getElementById('resultText').textContent  = food.name;
  document.getElementById('resultDesc').textContent  = food.desc;
  document.getElementById('spinResult').style.display = 'block';
  showToast('🎉 Kamu dapat: ' + food.name + '!');
}

// ---- AFFIRMATIONS ----
const affirmations = [
  { emoji: '💕', text: 'Kamu boleh ngerasa sakit hari ini. Itu wajar. Tapi ingat — ini akan berlalu, dan kamu jauh lebih kuat dari yang kamu kira.', author: '– Dari YourMood, untukmu 🌸' },
  { emoji: '🌸', text: 'Tubuhmu sedang bekerja keras, dan kamu masih berdiri. Itu sudah sebuah keberhasilan yang luar biasa.', author: '– Untuk kamu yang tangguh 💪' },
  { emoji: '✨', text: 'Kamu tidak perlu izin dari siapapun untuk beristirahat, menangis, atau merasa tidak baik-baik saja.', author: '– Brené Brown (dimodifikasi dengan cinta 💕)' },
  { emoji: '🌷', text: 'Di balik hari yang berat ini, ada versi dirimu yang lebih tahu cara bangkit dan merawat dirinya sendiri.', author: '– YourMood 🌸' },
  { emoji: '💫', text: 'Semua rasa sakitmu nyata. Semua perasaanmu valid. Dan kamu sangat berharga, bahkan di hari yang paling berat sekalipun.', author: '– Dari yang selalu percaya padamu 💕' },
  { emoji: '🍦', text: 'Makan es krim itu bukan kelemahan. Rebahan sambil dengerin HIVI itu bukan malas. Itu self-care yang kamu butuhkan sekarang.', author: '– YourMood memahaminya 🤍' },
  { emoji: '🎨', text: 'Seperti kanvas yang butuh waktu untuk kering, kamu juga butuh waktu. Dan hasilnya selalu indah — termasuk dirimu.', author: '– Untuk si pelukis cantik 🎨' },
  { emoji: '📚', text: 'Tiap halaman buku yang kamu baca adalah pelarian yang sehat. Kamu melarikan diri ke tempat yang lebih indah — itu cerdas!', author: '– Untukmu yang suka membaca 📖' },
  { emoji: '🌈', text: 'Seblak pedas, matcha hangat, dan musik HIVI kencang — resep rahasia bahagia versimu sendiri. Dan itu valid sekali!', author: '– YourMood mengerti seleramu 🌶️' },
  { emoji: '💌', text: 'Kamu sudah melewati hari-hari PMS sebelumnya, dan kamu akan melewatinya lagi. Kamu terbukti kuat. Selalu.', author: '– Dari YourMood, dengan cinta 💕' },
];
let affIdx = 0;

function showAffirmation() {
  const a = affirmations[affIdx];
  document.getElementById('affEmoji').textContent = a.emoji;
  document.getElementById('affText').textContent  = a.text;
  document.getElementById('affAuthor').textContent = a.author;
  document.getElementById('affirmationCard').style.animation = 'none';
  setTimeout(() => {
    document.getElementById('affirmationCard').style.animation = 'fadeUp 0.5s ease';
  }, 10);
}
function nextAffirmation() {
  affIdx = (affIdx + 1) % affirmations.length;
  showAffirmation();
}
function prevAffirmation() {
  affIdx = (affIdx - 1 + affirmations.length) % affirmations.length;
  showAffirmation();
}

// Auto rotate affirmation every 15s
setInterval(() => {
  if (document.getElementById('affirmation').getBoundingClientRect().top < window.innerHeight) {
    nextAffirmation();
  }
}, 15000);

// ---- DIARY ----
const diaryTextarea = document.getElementById('diaryText');
diaryTextarea.addEventListener('input', function() {
  document.getElementById('charCount').textContent = this.value.length + '/500';
});

function saveDiary() {
  const text = diaryTextarea.value.trim();
  if (!text) {
    showToast('Tulis dulu isi curhatan kamu 💕');
    return;
  }
  // Save to localStorage
  const entries = JSON.parse(localStorage.getItem('moodDiary') || '[]');
  entries.push({ date: new Date().toISOString(), text });
  localStorage.setItem('moodDiary', JSON.stringify(entries));
  document.getElementById('diarySaved').style.display = 'block';
  setTimeout(() => {
    document.getElementById('diarySaved').style.display = 'none';
  }, 4000);
  showToast('💌 Curhatan tersimpan dengan aman!');
}

// Load diary
const savedDiary = JSON.parse(localStorage.getItem('moodDiary') || '[]');
if (savedDiary.length > 0) {
  const last = savedDiary[savedDiary.length - 1];
  diaryTextarea.value = last.text;
  document.getElementById('charCount').textContent = last.text.length + '/500';
}

// ---- INTERSECTION OBSERVER – animate on scroll ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.tip-card, .food-card, .activity-card, .playlist-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// ---- NAVBAR SCROLL EFFECT ----
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (window.scrollY > 80) {
    nav.style.boxShadow = '0 4px 24px rgba(244,167,185,0.2)';
  } else {
    nav.style.boxShadow = 'none';
  }
});

// ---- GREETING based on time ----
// Tidak override nama jika sudah ada nama spesifik di title
(function setGreeting() {
  const hour  = new Date().getHours();
  const title = document.querySelector('.hero-title');
  if (!title) return;
  // Ambil nama dari HTML (bisa 'Eca' atau nama lain)
  const currentText = title.textContent || '';
  // Ekstrak nama setelah 'Hai, ' atau sapa
  const nameMatch = currentText.match(/(?:Hai|Halo|Sore|Malam|Pagi)[,!]?\s*(.+?)\s*[🌷💕✨]/u);
  const nama = (nameMatch && nameMatch[1].trim()) || 'Cantik';

  let sapa = 'Hai';
  let emoji = '🌷';
  if (hour < 10)      { sapa = 'Selamat Pagi'; emoji = '☀️'; }
  else if (hour < 15) { sapa = 'Halo';         emoji = '🌸'; }
  else if (hour < 18) { sapa = 'Sore';         emoji = '🌇'; }
  else                { sapa = 'Malam';        emoji = '🌙'; }

  title.textContent = sapa + ', ' + nama + '! ' + emoji;
})();

console.log('%c🌸 YourMood – Dibuat dengan cinta untuk kamu 💕', 'color:#E07899;font-size:16px;font-weight:bold;');
