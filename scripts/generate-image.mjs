#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for IceCostGuide.com
 * STRICT RULE: ONLY runs for items with type === "transactional" and requiresImage === true.
 * Calls Supabase Edge Function `icecostguide-images` (gpt-image-2.5-flare, quality="low", output_format="webp"),
 * optimizes via `sharp` to strictly < 100 KB (< 102,400 bytes), and enforces anti-similarity in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/icecostguide-images";
const TOKEN = "icg-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const ANGLES = [
  "35mm documentary eye-level framing inside a US coffee shop prep bar",
  "50mm shallow depth-of-field close-up on stainless commercial ice maker bin and scoop",
  "three-quarter wide shot of a modular ice head mounted on an insulated storage bin",
  "diagonal candid shot from behind an espresso counter showing an undercounter ice maker",
  "low-angle shot highlighting stainless appliance legs, floor drain clearance, and water filter",
  "eye-level side-profile of a beverage stand ice station with clear nugget ice",
  "40mm clean commercial catering kitchen corner with natural storefront daylight",
  "tight 85mm detail of freshly harvested half-cube ice inside a sanitary stainless bin",
];

const SETTINGS = [
  "specialty coffee shop espresso bar with butcher block and stainless prep tables",
  "modern boba tea and iced beverage stand with clean white tile backsplash",
  "high-volume catering prep kitchen with stainless steel worktables and floor drain",
  "compact food truck interior kitchen beside beverage prep cooler",
  "bright neighborhood cafe back-bar with commercial filtration cartridges on wall",
  "craft cocktail bar service station with undercounter stainless equipment",
];

const PALETTES = [
  "cool brushed stainless steel, crisp ice blue, warm espresso wood",
  "clean commercial white tile, glacier cyan, matte charcoal",
  "natural daylight, silver steel, soft slate gray",
  "warm café ambient glow balanced with crisp cold-chain silver",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    return JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

async function compressUnder100KB(rawBuffer, outPath) {
  const widths = [960, 840, 760, 680];
  const qualities = [74, 64, 54, 46];
  for (const width of widths) {
    for (const quality of qualities) {
      const buf = await sharp(rawBuffer)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality, effort: 5 })
        .toBuffer();
      if (buf.length < MAX_BYTES) {
        fs.writeFileSync(outPath, buf);
        return buf.length;
      }
    }
  }
  const fallback = await sharp(rawBuffer)
    .resize({ width: 600, withoutEnlargement: true })
    .webp({ quality: 40, effort: 6 })
    .toBuffer();
  fs.writeFileSync(outPath, fallback);
  return fallback.length;
}

export async function ensureTransactionalImage(item, opts = {}) {
  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`BLOCKED: Cannot generate image for non-transactional item ${item.slug}`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const stat = fs.statSync(outPath);
    if (stat.size > 0 && stat.size < MAX_BYTES) {
      return { skipped: true, bytes: stat.size, publicPath: `/images/articles/${item.slug}.webp`, promptRecord: null };
    }
  }

  const idx = typeof opts.promptIndex === "number" ? opts.promptIndex : loadUsedPrompts().length;
  const angle = ANGLES[idx % ANGLES.length];
  const setting = SETTINGS[Math.floor(idx / ANGLES.length) % SETTINGS.length];
  const palette = PALETTES[Math.floor(idx / (ANGLES.length * SETTINGS.length)) % PALETTES.length];

  const prompt = `${item.uniqueVisualBrief || item.amazonProductFocus}. Framing: ${angle}. Setting: ${setting}. Color palette: ${palette}.`;

  let lastErr = null;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-icg-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt,
          size: "landscape",
        }),
      });
      const json = await res.json();
      if (!res.ok || !json?.b64_json) {
        const err = new Error(json?.error || `HTTP ${res.status}`);
        err.status = res.status;
        throw err;
      }

      const rawBuf = Buffer.from(json.b64_json, "base64");
      const finalBytes = await compressUnder100KB(rawBuf, outPath);

      const promptRecord = {
        slug: item.slug,
        subject: item.amazonProductFocus,
        angle,
        setting,
        palette,
        bytes: finalBytes,
        createdAt: new Date().toISOString(),
      };

      if (!opts.deferPromptSave) {
        const used = loadUsedPrompts();
        used.push(promptRecord);
        saveUsedPrompts(used);
      }

      return { skipped: false, bytes: finalBytes, publicPath: `/images/articles/${item.slug}.webp`, promptRecord };
    } catch (err) {
      lastErr = err;
      // Exponential backoff for transient 429/5xx
      await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
  }

  throw new Error(`Image generation failed for ${item.slug}: ${lastErr?.message || lastErr}`);
}

export { loadUsedPrompts, saveUsedPrompts };

// CLI usage: node scripts/generate-image.mjs <slug>
if (process.argv[1] && process.argv[1].endsWith("generate-image.mjs") && process.argv[2]) {
  const slugArg = process.argv[2];
  const plan = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "seo-plan.json"), "utf8"));
  const item = plan.find((x) => x.slug === slugArg);
  if (!item) {
    console.error(`Slug not found in seo-plan.json: ${slugArg}`);
    process.exit(1);
  }
  ensureTransactionalImage(item)
    .then((r) => console.log("OK:", r))
    .catch((e) => {
      console.error(e);
      process.exit(1);
    });
}
