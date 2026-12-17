// Подготовка изображений сайта из оригинальных файлов заказчика.
// Запуск: npm run images
// - вырезает 6 тарелок из фото меню (круглая маска, прозрачный фон)
// - убирает подпись Instagram поверх мантов (подставляет соседний мант, повернутый на 72°)
// - вырезает круглый логотип и делает favicon / apple-touch-icon / og-image
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const SRC_MENU = 'assets-src/menu-source.jpg';
const SRC_LOGO = 'assets-src/logo-source.jpg';
const OUT = 'public/images';
await mkdir(OUT, { recursive: true });

// Центры тарелок на фото меню (920×2000) и радиус выреза
const R = 142;
const dishes = [
  { id: 'manty', cx: 235, cy: 385 },
  { id: 'makarony', cx: 683, cy: 385 },
  { id: 'kotlet', cx: 233, cy: 916 },
  { id: 'podzharka', cx: 683, cy: 916 },
  { id: 'zhiz', cx: 233, cy: 1447 },
  { id: 'lyulya', cx: 683, cy: 1447 },
];

const circleMask = (size, r, feather = 1.5) =>
  Buffer.from(
    `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="g" cx="50%" cy="50%" r="50%">
        <stop offset="${((r - feather) / (size / 2)) * 100}%" stop-color="#fff" stop-opacity="1"/>
        <stop offset="${(r / (size / 2)) * 100}%" stop-color="#fff" stop-opacity="0"/>
      </radialGradient></defs>
      <rect width="100%" height="100%" fill="url(#g)"/>
    </svg>`,
  );

// Клин (сектор) с мягкими краями для замены верхнего манта
const wedgeMask = (size, fromDeg, toDeg) => {
  const c = size / 2;
  const pt = (deg) => {
    const a = (deg * Math.PI) / 180;
    return `${c + Math.cos(a) * size},${c + Math.sin(a) * size}`;
  };
  return Buffer.from(
    `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <defs><filter id="b"><feGaussianBlur stdDeviation="7"/></filter></defs>
      <path d="M${c},${c - 62} L${pt(fromDeg)} L${pt(toDeg)} Z" fill="#fff" filter="url(#b)"/>
    </svg>`,
  );
};

const S = R * 2;
for (const d of dishes) {
  let img = sharp(SRC_MENU).extract({ left: d.cx - R, top: d.cy - R, width: S, height: S });
  let buf = await img.png().toBuffer();

  if (d.id === 'manty') {
    // Поворачиваем тарелку на -72°: правый мант переходит на место верхнего
    const big = await sharp(buf).rotate(-72, { background: '#ffffff' }).png().toBuffer();
    const meta = await sharp(big).metadata();
    const rotated = await sharp(big)
      .extract({
        left: Math.round((meta.width - S) / 2),
        top: Math.round((meta.height - S) / 2),
        width: S,
        height: S,
      })
      .png()
      .toBuffer();
    const patch = await sharp(rotated)
      .composite([{ input: wedgeMask(S, -128, -52), blend: 'dest-in' }])
      .png()
      .toBuffer();
    buf = await sharp(buf).composite([{ input: patch }]).png().toBuffer();
  }

  const masked = await sharp(buf)
    .modulate({ saturation: 1.06 })
    .composite([{ input: circleMask(S, R - 1, 7), blend: 'dest-in' }])
    .png()
    .toBuffer();

  // Чуть увеличиваем исходник: 2x для retina, без лишней резкости
  await sharp(masked).resize(640, 640, { kernel: 'lanczos3' }).webp({ quality: 88, alphaQuality: 90 }).toFile(`${OUT}/${d.id}.webp`);
  if (['podzharka', 'lyulya'].includes(d.id)) await sharp(masked).resize(640, 640).png().toFile(`assets-src/${d.id}.png`);
  console.log('dish', d.id);
}

// Логотип: круг на скриншоте 920×2000, центр ~ (460, 893), радиус ~ 303
const L = { cx: 460, cy: 893, r: 302 };
const LS = L.r * 2;
const logo = await sharp(SRC_LOGO)
  .extract({ left: L.cx - L.r, top: L.cy - L.r, width: LS, height: LS })
  .composite([{ input: circleMask(LS, L.r - 1, 2), blend: 'dest-in' }])
  .png()
  .toBuffer();
await sharp(logo).resize(512, 512).webp({ quality: 90 }).toFile(`${OUT}/logo.webp`);
await sharp(logo).resize(512, 512).png().toFile(`${OUT}/logo.png`);
await sharp(logo).resize(32, 32).png().toFile('public/favicon-32.png');
await sharp(logo).resize(192, 192).png().toFile('public/icon-192.png');
await sharp(logo)
  .resize(180, 180)
  .flatten({ background: '#2b2a28' })
  .png()
  .toFile('public/apple-touch-icon.png');

// OG-картинка 1200×630
const ogLogo = await sharp(logo).resize(420, 420).png().toBuffer();
const plates = await Promise.all(
  ['podzharka', 'lyulya'].map((id) => sharp(`assets-src/${id}.png`).resize(380, 380).png().toBuffer()),
);
await sharp({
  create: { width: 1200, height: 630, channels: 4, background: '#262523' },
})
  .composite([
    { input: plates[0], left: -60, top: 300 },
    { input: plates[1], left: 880, top: -90 },
    { input: ogLogo, left: 390, top: 105 },
  ])
  .jpeg({ quality: 86 })
  .toFile('public/og-image.jpg');
console.log('logo + icons done');
