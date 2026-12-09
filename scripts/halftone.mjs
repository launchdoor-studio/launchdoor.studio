// Turns a picture into an ordered-dither halftone in the Launchdoor palette.
//
//   node scripts/halftone.mjs <in> <out.webp> [cell=3] [width=2400]
//   e.g. node scripts/halftone.mjs assets/hero/doorway.webp public/hero/doorway.webp 4 2400
// The paintings in assets/hero/ were generated with Codex image generation.
//
// The source is shrunk to one sample per "cell", each sample is mapped onto
// the palette with an 8x8 Bayer matrix, and the result is scaled back up with
// hard pixel edges. Needs ffmpeg and cwebp on PATH.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [input, output, cellArg = "3", widthArg = "2400"] = process.argv.slice(2);
if (!input || !output) {
  console.error("usage: node scripts/halftone.mjs <in> <out.webp> [cell] [width]");
  process.exit(1);
}
const cell = Number(cellArg);
const W = Math.round(Number(widthArg) / cell);

// Dark to light. Deep shadows stay near-black so white text sits on them.
const PALETTE = [
  [11, 13, 16], // ink (matches the site's ink, so the image blends into dark panels)
  [12, 24, 74], // night
  [20, 93, 253], // brand
  [146, 176, 255], // brand-300
  [244, 247, 255], // paper
];

// Read the picture as grey levels at one sample per cell.
const size = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", input]).toString().trim().split(",").map(Number);
const H = Math.round((W * size[1]) / size[0]);
const grey = execFileSync("ffmpeg", ["-loglevel", "error", "-i", input, "-vf", `scale=${W}:${H}:flags=area,format=gray`, "-f", "rawvideo", "-"], { maxBuffer: 1 << 28 });

const bayer = (() => {
  const m = [[0]];
  let n = 1;
  while (n < 8) {
    const next = Array.from({ length: n * 2 }, () => new Array(n * 2));
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const v = m[y][x] * 4;
        next[y][x] = v;
        next[y][x + n] = v + 2;
        next[y + n][x] = v + 3;
        next[y + n][x + n] = v + 1;
      }
    m.splice(0, m.length, ...next);
    n *= 2;
  }
  return m.map((row) => row.map((v) => (v + 0.5) / 64));
})();

// Lift the shadows a little so dark areas keep some texture, then a gentle
// S-curve so the highlights still sparkle.
const curve = (t) => {
  const g = Math.pow(t, 0.8);
  return g * g * (3 - 2 * g) * 0.5 + g * 0.5;
};

const steps = PALETTE.length - 1;
const small = Buffer.alloc(W * H * 3);
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    const t = curve(grey[y * W + x] / 255) * steps;
    const lo = Math.min(steps - 1, Math.floor(t));
    const pick = t - lo > bayer[y & 7][x & 7] ? lo + 1 : lo;
    const c = PALETTE[pick];
    const o = (y * W + x) * 3;
    small[o] = c[0];
    small[o + 1] = c[1];
    small[o + 2] = c[2];
  }

const dir = mkdtempSync(join(tmpdir(), "halftone-"));
try {
  const raw = join(dir, "small.rgb");
  const png = join(dir, "big.png");
  writeFileSync(raw, small);
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", `${W}x${H}`, "-i", raw, "-vf", `scale=${W * cell}:${H * cell}:flags=neighbor`, png]);
  execFileSync("cwebp", ["-quiet", "-lossless", "-z", "9", png, "-o", output]);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
console.log(`${output}: ${W * cell}x${H * cell}, ${W}x${H} cells`);
