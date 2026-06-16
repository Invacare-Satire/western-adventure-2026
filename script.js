// ============================================================
// WESTERN USA ROAD TRIP ALBUM — script.js
// ============================================================

// Photo manifest: all 318 photos organized by day
const MANIFEST = {
  "2026-06-06": ["DJI_20260606090317_0024_D.JPG","DJI_20260606090333_0025_D.JPG","DJI_20260606090334_0026_D.JPG","DJI_20260606090859_0030_D 1.JPG","DJI_20260606090859_0030_D.JPG","DJI_20260606101129_0032_D 1.JPG","DJI_20260606101129_0032_D.JPG","DJI_20260606101130_0033_D.JPG","DJI_20260606103307_0038_D.JPG","DJI_20260606104312_0039_D.JPG","DJI_20260606105941_0041_D.JPG","DJI_20260606105943_0042_D.JPG","DJI_20260606110302_0043_D.JPG","DJI_20260606110305_0044_D.JPG","DJI_20260606112715_0047_D.JPG","DJI_20260606112718_0048_D.JPG","DJI_20260606113327_0049_D.JPG","DJI_20260606113329_0050_D.JPG","DJI_20260606113419_0051_D.JPG","DJI_20260606113455_0052_D.JPG","DJI_20260606113804_0054_D.JPG","DJI_20260606113806_0055_D.JPG","DJI_20260606114007_0056_D.JPG","DJI_20260606114427_0059_D.JPG","DJI_20260606114430_0060_D.JPG","DJI_20260606114436_0061_D.JPG","DJI_20260606114443_0062_D.JPG","DJI_20260606114459_0063_D.JPG","DJI_20260606114601_0064_D.JPG","DJI_20260606114840_0065_D.JPG","DJI_20260606115159_0066_D.JPG","DJI_20260606115849_0067_D.JPG","DJI_20260606120330_0068_D.JPG","DJI_20260606120331_0069_D.JPG","DJI_20260606120333_0070_D.JPG","DJI_20260606120346_0071_D.JPG","DJI_20260606120349_0072_D.JPG","DJI_20260606121630_0078_D.JPG","DJI_20260606121642_0079_D.JPG","DJI_20260606122335_0080_D.JPG","DJI_20260606132016_0082_D.JPG","DJI_20260606132026_0083_D.JPG","DJI_20260606141259_0085_D.JPG","DJI_20260606141310_0086_D.JPG"],
  "2026-06-07": ["DJI_20260607082650_0097_D.JPG","DJI_20260607082701_0098_D.JPG","DJI_20260607082724_0099_D.JPG","DJI_20260607082803_0100_D.JPG","DJI_20260607082828_0101_D.JPG","DJI_20260607082847_0102_D.JPG","DJI_20260607082850_0103_D.JPG","DJI_20260607082922_0104_D.JPG","DJI_20260607082954_0105_D.JPG","DJI_20260607083006_0106_D.JPG","DJI_20260607083020_0107_D.JPG","DJI_20260607083038_0108_D.JPG","DJI_20260607083228_0109_D.JPG","DJI_20260607083251_0110_D.JPG","DJI_20260607084510_0111_D.JPG","DJI_20260607084647_0112_D.JPG","DJI_20260607084729_0113_D.JPG","DJI_20260607085119_0114_D.JPG","DJI_20260607110457_0121_D.JPG","DJI_20260607110849_0122_D.JPG","DJI_20260607124608_0127_D_001.JPG","DJI_20260607124608_0127_D_002.JPG","DJI_20260607124608_0127_D_003.JPG","DJI_20260607124608_0127_D_004.JPG","DJI_20260607124608_0127_D_005.JPG","DJI_20260607124608_0127_D_006.JPG","DJI_20260607124608_0127_D_007.JPG","DJI_20260607124608_0127_D_008.JPG","DJI_20260607124608_0127_D_009.JPG","DJI_20260607124608_0127_D_010.JPG","DJI_20260607124610_0128_D_001.JPG","DJI_20260607124610_0128_D_002.JPG","DJI_20260607124610_0128_D_003.JPG","DJI_20260607124610_0128_D_004.JPG","DJI_20260607124610_0128_D_005.JPG","DJI_20260607124610_0128_D_006.JPG","DJI_20260607124610_0128_D_007.JPG","DJI_20260607124610_0128_D_008.JPG","DJI_20260607124610_0128_D_009.JPG","DJI_20260607124610_0128_D_010.JPG","DJI_20260607124833_0129_D_001.JPG","DJI_20260607124833_0129_D_002.JPG","DJI_20260607124833_0129_D_003.JPG","DJI_20260607124833_0129_D_004.JPG","DJI_20260607124833_0129_D_005.JPG","DJI_20260607124833_0129_D_006.JPG","DJI_20260607124833_0129_D_007.JPG","DJI_20260607124833_0129_D_008.JPG","DJI_20260607124833_0129_D_009.JPG","DJI_20260607124833_0129_D_010.JPG","DJI_20260607125225_0130_D_001.JPG","DJI_20260607125225_0130_D_002.JPG","DJI_20260607125225_0130_D_003.JPG","DJI_20260607125225_0130_D_004.JPG","DJI_20260607125225_0130_D_005.JPG","DJI_20260607125225_0130_D_006.JPG","DJI_20260607125225_0130_D_007.JPG","DJI_20260607125225_0130_D_008.JPG","DJI_20260607125225_0130_D_009.JPG","DJI_20260607125225_0130_D_010.JPG","DJI_20260607125305_0131_D.JPG","DJI_20260607125323_0132_D.JPG","DJI_20260607125552_0133_D.JPG","DJI_20260607125714_0134_D.JPG","DJI_20260607125735_0135_D.JPG","DJI_20260607125813_0136_D.JPG","DJI_20260607125816_0137_D.JPG","DJI_20260607130349_0138_D.JPG","DJI_20260607130443_0139_D.JPG","DJI_20260607130445_0140_D.JPG","DJI_20260607130643_0141_D.JPG","DJI_20260607130700_0142_D.JPG","DJI_20260607130833_0143_D.JPG","DJI_20260607130925_0144_D.JPG","DJI_20260607131033_0145_D.JPG","DJI_20260607131108_0146_D.JPG","DJI_20260607131953_0147_D.JPG"],
  "2026-06-08": ["DJI_20260608094654_0149_D.JPG","DJI_20260608094751_0150_D.JPG","DJI_20260608095809_0151_D.JPG","DJI_20260608095922_0152_D.JPG","DJI_20260608095925_0153_D.JPG","DJI_20260608095940_0154_D.JPG","DJI_20260608095943_0155_D.JPG","DJI_20260608100039_0156_D.JPG","DJI_20260608100222_0157_D.JPG","DJI_20260608100223_0158_D.JPG","DJI_20260608100722_0159_D.JPG","DJI_20260608100732_0160_D.JPG","DJI_20260608100802_0161_D.JPG","DJI_20260608100820_0162_D.JPG","DJI_20260608102348_0163_D.JPG","DJI_20260608102355_0164_D.JPG","DJI_20260608102414_0165_D.JPG","DJI_20260608102435_0166_D.JPG","DJI_20260608102619_0167_D.JPG","DJI_20260608102625_0168_D.JPG","DJI_20260608134518_0173_D.JPG","DJI_20260608134747_0174_D.JPG"],
  "2026-06-09": ["DJI_20260609121222_0180_D.JPG","DJI_20260609121225_0181_D.JPG","DJI_20260609121228_0182_D.JPG","DJI_20260609121311_0183_D_001.JPG","DJI_20260609121311_0183_D_002.JPG","DJI_20260609121311_0183_D_003.JPG","DJI_20260609121311_0183_D_004.JPG","DJI_20260609121311_0183_D_005.JPG","DJI_20260609121334_0184_D_001.JPG","DJI_20260609121334_0184_D_002.JPG","DJI_20260609121334_0184_D_003.JPG","DJI_20260609121334_0184_D_004.JPG","DJI_20260609121334_0184_D_005.JPG","DJI_20260609121417_0185_D_001.JPG","DJI_20260609121417_0185_D_002.JPG","DJI_20260609121417_0185_D_003.JPG","DJI_20260609121417_0185_D_004.JPG","DJI_20260609121417_0185_D_005.JPG","DJI_20260609121515_0186_D_001.JPG","DJI_20260609121515_0186_D_002.JPG","DJI_20260609121515_0186_D_003.JPG","DJI_20260609121515_0186_D_004.JPG","DJI_20260609121515_0186_D_005.JPG","DJI_20260609160355_0187_D.JPG","DJI_20260609160401_0188_D.JPG","DJI_20260609160919_0189_D.JPG","DJI_20260609161504_0190_D.JPG","DJI_20260609161539_0191_D.JPG","DJI_20260609161611_0192_D.JPG","DJI_20260609161717_0193_D.JPG","DJI_20260609161838_0194_D.JPG","DJI_20260609161909_0195_D.JPG","DJI_20260609162050_0196_D.JPG","DJI_20260609162109_0197_D.JPG","DJI_20260609162136_0198_D.JPG","DJI_20260609162232_0199_D.JPG","DJI_20260609162236_0200_D.JPG","DJI_20260609162254_0201_D_001.JPG","DJI_20260609162254_0201_D_002.JPG","DJI_20260609162254_0201_D_003.JPG","DJI_20260609162254_0201_D_004.JPG","DJI_20260609162254_0201_D_005.JPG","DJI_20260609162254_0201_D_006.JPG","DJI_20260609162254_0201_D_007.JPG","DJI_20260609162254_0201_D_008.JPG","DJI_20260609162254_0201_D_009.JPG","DJI_20260609162254_0201_D_010.JPG","DJI_20260609162254_0201_D_011.JPG","DJI_20260609162254_0201_D_012.JPG","DJI_20260609162254_0201_D_013.JPG","DJI_20260609162254_0201_D_014.JPG","DJI_20260609162254_0201_D_015.JPG","DJI_20260609162254_0201_D_016.JPG","DJI_20260609162254_0201_D_017.JPG","DJI_20260609162254_0201_D_018.JPG","DJI_20260609162254_0201_D_019.JPG","DJI_20260609162254_0201_D_020.JPG","DJI_20260609162254_0201_D_021.JPG","DJI_20260609162254_0201_D_022.JPG","DJI_20260609162254_0201_D_023.JPG","DJI_20260609162254_0201_D_024.JPG","DJI_20260609162254_0201_D_025.JPG","DJI_20260609162254_0201_D_026.JPG","DJI_20260609162254_0201_D_027.JPG","DJI_20260609162254_0201_D_028.JPG","DJI_20260609162254_0201_D_029.JPG","DJI_20260609162254_0201_D_030.JPG","DJI_20260609162307_0202_D_001.JPG","DJI_20260609162307_0202_D_002.JPG","DJI_20260609162307_0202_D_003.JPG","DJI_20260609162307_0202_D_004.JPG","DJI_20260609162307_0202_D_005.JPG","DJI_20260609162307_0202_D_006.JPG","DJI_20260609162307_0202_D_007.JPG","DJI_20260609162307_0202_D_008.JPG","DJI_20260609162307_0202_D_009.JPG","DJI_20260609162307_0202_D_010.JPG","DJI_20260609162307_0202_D_011.JPG","DJI_20260609162307_0202_D_012.JPG","DJI_20260609162307_0202_D_013.JPG","DJI_20260609162307_0202_D_014.JPG","DJI_20260609162307_0202_D_015.JPG","DJI_20260609162307_0202_D_016.JPG","DJI_20260609162307_0202_D_017.JPG","DJI_20260609162307_0202_D_018.JPG","DJI_20260609162307_0202_D_019.JPG","DJI_20260609162307_0202_D_020.JPG","DJI_20260609162307_0202_D_021.JPG","DJI_20260609162307_0202_D_022.JPG","DJI_20260609162307_0202_D_023.JPG","DJI_20260609162307_0202_D_024.JPG","DJI_20260609162307_0202_D_025.JPG","DJI_20260609162307_0202_D_026.JPG","DJI_20260609162307_0202_D_027.JPG","DJI_20260609162307_0202_D_028.JPG","DJI_20260609162307_0202_D_029.JPG","DJI_20260609162307_0202_D_030.JPG","DJI_20260609162330_0203_D.JPG","DJI_20260609162332_0204_D.JPG","DJI_20260609162339_0205_D.JPG","DJI_20260609162439_0206_D.JPG","DJI_20260609162746_0207_D.JPG","DJI_20260609163357_0210_D.JPG","DJI_20260609163658_0211_D.JPG","DJI_20260609164624_0212_D.JPG","DJI_20260609164627_0213_D.JPG","DJI_20260609164904_0214_D.JPG"],
  "2026-06-10": ["DJI_20260610081652_0215_D.JPG","DJI_20260610081747_0216_D.JPG","DJI_20260610082816_0217_D.JPG","DJI_20260610082846_0218_D.JPG","DJI_20260610083818_0219_D.JPG","DJI_20260610091807_0222_D.JPG","DJI_20260610091821_0223_D.JPG","DJI_20260610091829_0224_D.JPG","DJI_20260610092012_0225_D.JPG","DJI_20260610092647_0226_D.JPG","DJI_20260610092759_0227_D.JPG","DJI_20260610093412_0228_D.JPG","DJI_20260610093419_0229_D.JPG","DJI_20260610095455_0231_D.JPG","DJI_20260610095513_0232_D.JPG","DJI_20260610095517_0233_D.JPG","DJI_20260610100735_0236_D.JPG","DJI_20260610100739_0237_D.JPG","DJI_20260610101547_0238_D.JPG","DJI_20260610101551_0239_D.JPG","DJI_20260610101554_0240_D.JPG","DJI_20260610101555_0241_D.JPG","DJI_20260610101613_0242_D.JPG","DJI_20260610103815_0243_D.JPG","DJI_20260610104133_0244_D.JPG","DJI_20260610105003_0245_D.JPG","DJI_20260610105004_0246_D.JPG","DJI_20260610105006_0247_D.JPG","DJI_20260610105007_0248_D.JPG","DJI_20260610105009_0249_D.JPG","DJI_20260610105139_0250_D.JPG","DJI_20260610105141_0251_D.JPG","DJI_20260610105235_0252_D.JPG","DJI_20260610105425_0253_D.JPG","DJI_20260610105453_0254_D.JPG","DJI_20260610105919_0255_D.JPG","DJI_20260610110153_0256_D.JPG","DJI_20260610110154_0257_D.JPG","DJI_20260610110204_0258_D.JPG","DJI_20260610110556_0259_D.JPG","DJI_20260610160251_0260_D.JPG","DJI_20260610163242_0269_D.JPG","DJI_20260610163244_0270_D.JPG"],
  "2026-06-11": ["DJI_20260611085007_0272_D.JPG","DJI_20260611085025_0273_D.JPG","DJI_20260611085104_0274_D.JPG","DJI_20260611090018_0275_D.JPG","DJI_20260611090020_0276_D.JPG","DJI_20260611090150_0277_D.JPG","DJI_20260611090200_0278_D.JPG","DJI_20260611090225_0279_D.JPG","DJI_20260611091309_0280_D.JPG","DJI_20260611112905_0281_D.JPG","DJI_20260611114859_0282_D.JPG","DJI_20260611114910_0283_D.JPG","DJI_20260611114944_0284_D.JPG","DJI_20260611115019_0285_D.JPG","DJI_20260611115202_0286_D.JPG","DJI_20260611115711_0287_D.JPG","DJI_20260611131724_0288_D.JPG","DJI_20260611131748_0289_D.JPG","DJI_20260611132133_0290_D.JPG","DJI_20260611132359_0291_D.JPG","DJI_20260611143414_0293_D.JPG"],
  "2026-06-12": ["DJI_20260612055640_0297_D.JPG","DJI_20260612055656_0298_D.JPG"],
  "2026-06-14": ["DJI_20260614130433_0299_D.JPG","DJI_20260614130917_0301_D.JPG"]
};

// Flat list for lightbox navigation
const ALL_PHOTOS = [];
Object.entries(MANIFEST).forEach(([date, photos]) => {
  photos.forEach((f, i) => ALL_PHOTOS.push({ file: f, date, index: i }));
});

// ── THEME TOGGLE ──────────────────────────────────────────
(function () {
  const btn = document.querySelector('[data-theme-toggle]');
  const root = document.documentElement;
  let theme = root.getAttribute('data-theme') ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.setAttribute('data-theme', theme);
  updateIcon(btn, theme);
  if (btn) btn.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', theme);
    updateIcon(btn, theme);
  });
  function updateIcon(b, t) {
    if (!b) return;
    b.innerHTML = t === 'dark'
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }
})();

// ── TICKER TAPE ───────────────────────────────────────────
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.hero-tape').forEach((tape, i) => {
    const span = tape.querySelector('span');
    if (!span) return;
    const orig = span.textContent;
    span.textContent = orig + '   ' + orig + '   ' + orig;
    const dir = i === 0 ? -1 : 1;
    let pos = 0;
    (function tick() {
      pos += dir * 0.5;
      const w = span.scrollWidth / 3;
      if (Math.abs(pos) > w) pos = 0;
      span.style.transform = `translateX(${pos}px)`;
      requestAnimationFrame(tick);
    })();
  });
})();

// ── BUILD PHOTO GRIDS ─────────────────────────────────────
const DATE_TO_GRID = {
  '2026-06-06': 'grid-06-06',
  '2026-06-07': 'grid-06-07',
  '2026-06-08': 'grid-06-08',
  '2026-06-09': 'grid-06-09',
  '2026-06-10': 'grid-06-10',
  '2026-06-11': 'grid-06-11',
  '2026-06-12': 'grid-06-12',
  '2026-06-14': 'grid-06-14',
};

// Build a flat global index for lightbox
let globalIndex = 0;
const THUMB_MAP = {}; // globalIndex -> { file, date }

Object.entries(MANIFEST).forEach(([date, photos]) => {
  const gridId = DATE_TO_GRID[date];
  if (!gridId) return;
  const grid = document.getElementById(gridId);
  if (!grid) return;

  photos.forEach((fname, localIdx) => {
    const gi = globalIndex++;
    THUMB_MAP[gi] = { file: fname, date };

    const thumb = document.createElement('div');
    thumb.className = 'photo-thumb';
    thumb.dataset.gi = gi;
    thumb.setAttribute('role', 'button');
    thumb.setAttribute('tabindex', '0');
    thumb.setAttribute('aria-label', `Photo ${localIdx + 1} of ${photos.length}`);

    const img = document.createElement('img');
    img.alt = `${date} photo ${localIdx + 1}`;
    img.dataset.src = 'media/' + encodeURIComponent(fname);
    img.loading = 'lazy';

    const overlay = document.createElement('div');
    overlay.className = 'thumb-overlay';
    const idxLabel = document.createElement('span');
    idxLabel.className = 'thumb-index';
    idxLabel.textContent = `${localIdx + 1} / ${photos.length}`;
    overlay.appendChild(idxLabel);

    thumb.appendChild(img);
    thumb.appendChild(overlay);
    grid.appendChild(thumb);

    // Lazy load via IntersectionObserver
    if ('IntersectionObserver' in window) {
      imgObserver.observe(img);
    } else {
      img.src = img.dataset.src;
    }

    // Click to open lightbox
    thumb.addEventListener('click', () => openLightbox(gi));
    thumb.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openLightbox(gi); });
  });
});

// ── LAZY IMAGE OBSERVER ───────────────────────────────────
const imgObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.onload = () => {
        img.classList.add('loaded');
        img.closest('.photo-thumb')?.classList.add('img-loaded');
      };
      imgObserver.unobserve(img);
    }
  });
}, { rootMargin: '200px' });

// ── DAY SECTION COLLAPSE ──────────────────────────────────
document.querySelectorAll('.day-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;
    const grid = document.getElementById(targetId);
    if (!grid) return;
    const isCollapsed = grid.classList.toggle('collapsed');
    btn.classList.toggle('collapsed', isCollapsed);
    btn.setAttribute('aria-expanded', String(!isCollapsed));
  });
});

// ── LIGHTBOX ──────────────────────────────────────────────
const lightbox = document.getElementById('lightbox');
const overlay  = document.getElementById('lbOverlay');
const lbImg    = document.getElementById('lbImg');
const lbCaption = document.getElementById('lbCaption');
const lbCounter = document.getElementById('lbCounter');
let currentGi  = 0;
const totalPhotos = Object.values(MANIFEST).reduce((a, b) => a + b.length, 0);

function openLightbox(gi) {
  currentGi = gi;
  showPhoto(gi);
  lightbox.classList.add('active');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  lightbox.focus();
}
function closeLightbox() {
  lightbox.classList.remove('active');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}
function showPhoto(gi) {
  const info = THUMB_MAP[gi];
  if (!info) return;
  lbImg.classList.add('loading');
  const newImg = new Image();
  newImg.src = 'media/' + encodeURIComponent(info.file);
  newImg.onload = () => {
    lbImg.src = newImg.src;
    lbImg.alt = info.file;
    lbImg.classList.remove('loading');
  };
  const dateStr = new Date(info.date + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  lbCaption.textContent = dateStr;
  lbCounter.textContent = `${gi + 1} / ${totalPhotos}`;
}
function prevPhoto() {
  currentGi = (currentGi - 1 + totalPhotos) % totalPhotos;
  showPhoto(currentGi);
}
function nextPhoto() {
  currentGi = (currentGi + 1) % totalPhotos;
  showPhoto(currentGi);
}

document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbPrev').addEventListener('click', prevPhoto);
document.getElementById('lbNext').addEventListener('click', nextPhoto);
overlay.addEventListener('click', closeLightbox);

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') prevPhoto();
  if (e.key === 'ArrowRight') nextPhoto();
});

// Touch swipe support
let touchStartX = 0;
lightbox.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
lightbox.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) dx < 0 ? nextPhoto() : prevPhoto();
});

// ── ACTIVE DAY NAV ────────────────────────────────────────
const dayPills = document.querySelectorAll('.day-pill');
const daySections = document.querySelectorAll('.day-section');
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      dayPills.forEach(p => {
        p.classList.toggle('active', p.getAttribute('href') === '#' + id);
      });
    }
  });
}, { threshold: 0.25 });
daySections.forEach(s => navObserver.observe(s));
