/* Генератор иконки приложения: башня Torre Moya на фоне солнца и волн.
   Чистый Node + zlib (без внешних зависимостей): пишет PNG RGBA вручную.
   Запуск: node tools/gen-icon.mjs <resDir>
   Кладёт в resDir/mipmap-{mdpi,hdpi,xhdpi,xxhdpi,xxxhdpi}:
   ic_launcher.png, ic_launcher_round.png, ic_launcher_foreground.png */
import { deflateSync } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

/* ---------- минимальный PNG-энкодер ---------- */
const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();
function crc32(buf) {
  let c = -1;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function encodePNG(width, height, rgba) {
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  const raw = Buffer.alloc(height * (1 + width * 4));
  for (let y = 0; y < height; y++) {
    raw[y * (1 + width * 4)] = 0;
    rgba.copy(raw, y * (1 + width * 4) + 1, y * width * 4, (y + 1) * width * 4);
  }
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

/* ---------- рисование иконки ---------- */
const lerp = (a, b, t) => a + (b - a) * t;
function mix(c1, c2, t) { return [lerp(c1[0], c2[0], t), lerp(c1[1], c2[1], t), lerp(c1[2], c2[2], t)]; }
const SKY_TOP = [18, 58, 102], SKY_HORIZON = [242, 166, 90];
const SEA_TOP = [13, 58, 99], SEA_BOT = [8, 32, 54];
const SUN = [255, 209, 102];
const TOWER = [26, 18, 8];
const WAVE = [76, 195, 255];

function drawIcon(S, round) {
  const buf = Buffer.alloc(S * S * 4);
  const horizon = 0.62 * S;
  const sunX = 0.70 * S, sunY = 0.26 * S, sunR = 0.14 * S;
  const twX0 = 0.30 * S, twX1 = 0.50 * S, twY0 = 0.30 * S;
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      let col, alpha = 1;
      if (y < horizon) {
        col = mix(SKY_TOP, SKY_HORIZON, Math.pow(y / horizon, 1.25));
      } else {
        col = mix(SEA_TOP, SEA_BOT, (y - horizon) / (S - horizon));
      }
      /* солнце с мягким гало */
      const dSun = Math.hypot(x - sunX, y - sunY);
      if (dSun < sunR * 2.4) {
        const t = clamp01(1 - (dSun - sunR) / (sunR * 1.4));
        col = mix(col, SUN, t * 0.55);
        if (dSun <= sunR) col = SUN;
      }
      /* башня Torre Moya: корпус + 4 бойницы + холм */
      const inTowerX = x >= twX0 && x <= twX1;
      const inBody = inTowerX && y >= twY0 && y <= horizon + 0.04 * S;
      const merlonBand = y >= twY0 && y < twY0 + 0.07 * S;
      const gapW = (twX1 - twX0) / 8;
      const inGap = merlonBand && (() => {
        const f = (x - twX0) / gapW;           /* 0..8 */
        const k = Math.floor(f);
        return k === 0 || k === 2 || k === 4 || k === 6; /* просветы между бойницами */
      })();
      const hill = y > horizon - 0.02 * S && y <= horizon + 0.06 * S &&
        x >= twX0 - 0.05 * S && x <= twX1 + 0.05 * S &&
        (y - (horizon - 0.02 * S)) <= 0.08 * S * (1 - Math.abs((x - (twX0 + twX1) / 2) / (0.15 * S)));
      if ((inBody && !inGap) || hill) col = TOWER;
      /* волны: три синусоидальные полосы */
      for (let w = 0; w < 3; w++) {
        const y0 = 0.70 * S + w * 0.10 * S;
        const amp = 0.022 * S, lam = 0.24 * S, thick = 0.030 * S;
        const yy = y0 + amp * Math.sin((2 * Math.PI * x) / lam + w * 1.3);
        if (Math.abs(y - yy) < thick && y > horizon) {
          col = mix(col, WAVE, 0.85 - w * 0.22);
        }
      }
      const o = (y * S + x) * 4;
      buf[o] = col[0]; buf[o + 1] = col[1]; buf[o + 2] = col[2]; buf[o + 3] = alpha * 255;
    }
  }
  if (round) {
    const cx = S / 2, cy = S / 2, r = S / 2;
    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const d = Math.hypot(x - cx + 0.5, y - cy + 0.5);
        const o = (y * S + x) * 4 + 3;
        buf[o] = d <= r - 1 ? 255 : d <= r ? Math.round(255 * (r - d)) : 0;
      }
    }
  }
  return buf;
}
function clamp01(v) { return Math.max(0, Math.min(1, v)); }

const DENSITIES = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
const resDir = process.argv[2] || 'android/app/src/main/res';
for (const [name, S] of Object.entries(DENSITIES)) {
  const dir = join(resDir, 'mipmap-' + name);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'ic_launcher.png'), encodePNG(S, S, drawIcon(S, false)));
  writeFileSync(join(dir, 'ic_launcher_round.png'), encodePNG(S, S, drawIcon(S, true)));
  /* adaptive foreground: то же искусство, но в масштабе 108/72 = 1.5× базового размера */
  const SF = Math.round(S * 1.5);
  writeFileSync(join(dir, 'ic_launcher_foreground.png'), encodePNG(SF, SF, drawIcon(SF, false)));
  console.log('mipmap-' + name + ':', S + 'px (+foreground ' + SF + 'px)');
}
console.log('icons written to', resDir);