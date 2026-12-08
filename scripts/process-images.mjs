/**
 * Turns the founder's raw photographs into the exact files the site serves.
 *
 *   npm run images
 *
 * Raw photos go in public/people/raw/ and public/scenes/raw/, named after the
 * id they belong to (priya.jpg, warehouse.png, ...). Anything in there is
 * processed; anything expected but absent is reported and skipped, so this
 * script is safe to run on a checkout with no photos at all — which is how
 * the site is developed before the shoot.
 *
 * Nothing here is committed except lib/people.generated.ts, and that file is
 * what the <Person> and <Scene> components read for dimensions and blur
 * placeholders. The raw folder is the only input; delete a raw file and the
 * next run drops it from the manifest.
 */

import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const PEOPLE_RAW = path.join(ROOT, "public/people/raw");
const PEOPLE_OUT = path.join(ROOT, "public/people");
const SCENES_RAW = path.join(ROOT, "public/scenes/raw");
const SCENES_OUT = path.join(ROOT, "public/scenes");
const GENERATED = path.join(ROOT, "lib/people.generated.ts");

const RAW_EXTS = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".tif", ".tiff"];

/**
 * Who the site expects a face for, and the phrase the photo was searched
 * with. Kept here rather than in lib/ so the brief and the pipeline cannot
 * drift apart: this file is what actually looks for the file.
 */
const PEOPLE = [
  ["priya", "south asian american businesswoman portrait plain background"],
  ["daniel", "black businessman smiling portrait light background"],
  ["mei", "asian american woman professional headshot"],
  ["tomas", "latino man headset customer support portrait"],
  ["aisha", "black woman manager portrait office light"],
  ["sara", "korean american woman marketer portrait"],
  ["marcus", "middle aged man business casual headshot"],
  ["founder-1", "the founder's own photograph"],
  ["founder-2", "the founder's own photograph"],
];

const SCENES = [
  ["warehouse", "logistics warehouse manager tablet"],
  ["call", "businesswoman on video call laptop office"],
  ["support", "customer support agent headset smiling office"],
  ["team", "small team meeting whiteboard modern office"],
];

/** Square sizes the Person component can ask for. */
const SQUARE_SIZES = [96, 192, 384, 768];

/** The 4:5 crop, for the hero and anywhere a face is shown large. */
const PORTRAIT = { width: 960, height: 1200, quality: 72 };

/** Scene crops are 3:2. */
const SCENE_WIDTHS = [1600, 960];
const SCENE_QUALITY = 78;

/**
 * First-load budgets, in KB. Exceeding one is a warning rather than an error:
 * the fix is a different photograph, which only the founder can supply.
 */
const BUDGET_KB = { portrait: 120, square768: 60, scene1600: 220 };

/** Quality falls as the file grows, so small faces stay crisp and big ones stay light. */
function squareQuality(size) {
  if (size <= 192) return 82;
  if (size <= 384) return 78;
  return 74;
}

const warnings = [];
function warn(message) {
  warnings.push(message);
  console.warn(`  ! ${message}`);
}

async function findRaw(dir, id) {
  for (const ext of RAW_EXTS) {
    const file = path.join(dir, id + ext);
    try {
      await fs.access(file);
      return file;
    } catch {
      // Try the next extension.
    }
  }
  return null;
}

/** Every id that actually has a raw file, whether or not it was expected. */
async function readRawIds(dir) {
  let entries;
  try {
    entries = await fs.readdir(dir);
  } catch {
    return [];
  }
  const ids = new Set();
  for (const entry of entries) {
    const ext = path.extname(entry).toLowerCase();
    if (RAW_EXTS.includes(ext)) ids.add(path.basename(entry, path.extname(entry)));
  }
  return [...ids].sort();
}

function kb(bytes) {
  return Math.round(bytes / 102.4) / 10;
}

/**
 * A 12px-wide WebP of the finished crop, inlined as a data URL.
 *
 * It is derived from the cropped buffer rather than the original, so the
 * placeholder is a blurred version of the image that actually loads. A
 * placeholder cropped differently from its photo is worse than none: the face
 * appears to jump when the real file arrives.
 */
async function blurDataURL(croppedBuffer) {
  const buf = await sharp(croppedBuffer)
    .resize(12, 12, { fit: "inside" })
    .webp({ quality: 40, effort: 6 })
    .toBuffer();
  return `data:image/webp;base64,${buf.toString("base64")}`;
}

async function write(file, buffer) {
  await fs.writeFile(file, buffer);
  return buffer.byteLength;
}

async function processPerson(id, raw) {
  const out = {};
  let bytes = 0;

  // One attention-cropped square at the largest size, reused for every
  // smaller one. Running the crop heuristic per size could pick a different
  // region for each, so a 96px face would not be the same framing as a 768px
  // one — visible when both appear on the same page.
  const squareMaster = await sharp(raw)
    .resize(768, 768, { fit: "cover", position: sharp.strategy.attention })
    .toBuffer();

  for (const size of SQUARE_SIZES) {
    const buffer = await sharp(squareMaster)
      .resize(size, size)
      .webp({ quality: squareQuality(size), effort: 6 })
      .toBuffer();
    const written = await write(path.join(PEOPLE_OUT, `${id}-${size}.webp`), buffer);
    bytes += written;
    if (size === 768 && kb(written) > BUDGET_KB.square768) {
      warn(`${id}-768.webp is ${kb(written)} KB, over the ${BUDGET_KB.square768} KB budget`);
    }
  }

  out.square = {
    width: 768,
    height: 768,
    blurDataURL: await blurDataURL(squareMaster),
  };

  const portraitMaster = await sharp(raw)
    .resize(PORTRAIT.width, PORTRAIT.height, {
      fit: "cover",
      position: sharp.strategy.attention,
    })
    .toBuffer();

  const portraitBuffer = await sharp(portraitMaster)
    .webp({ quality: PORTRAIT.quality, effort: 6 })
    .toBuffer();
  const portraitBytes = await write(
    path.join(PEOPLE_OUT, `${id}-portrait-${PORTRAIT.width}.webp`),
    portraitBuffer,
  );
  bytes += portraitBytes;
  if (kb(portraitBytes) > BUDGET_KB.portrait) {
    warn(
      `${id}-portrait-${PORTRAIT.width}.webp is ${kb(portraitBytes)} KB, over the ` +
        `${BUDGET_KB.portrait} KB hero budget — try a photo with a plainer background`,
    );
  }

  out.portrait = {
    width: PORTRAIT.width,
    height: PORTRAIT.height,
    blurDataURL: await blurDataURL(portraitMaster),
  };

  return { out, bytes };
}

async function processScene(id, raw) {
  let bytes = 0;
  const master = await sharp(raw)
    .resize(1600, Math.round((1600 * 2) / 3), { fit: "cover", position: sharp.strategy.attention })
    .toBuffer();

  for (const width of SCENE_WIDTHS) {
    const buffer = await sharp(master)
      .resize(width, Math.round((width * 2) / 3))
      .webp({ quality: SCENE_QUALITY, effort: 6 })
      .toBuffer();
    const written = await write(path.join(SCENES_OUT, `${id}-${width}.webp`), buffer);
    bytes += written;
    if (width === 1600 && kb(written) > BUDGET_KB.scene1600) {
      warn(`${id}-1600.webp is ${kb(written)} KB, over the ${BUDGET_KB.scene1600} KB budget`);
    }
  }

  return {
    out: {
      width: 1600,
      height: Math.round((1600 * 2) / 3),
      blurDataURL: await blurDataURL(master),
    },
    bytes,
  };
}

function serialise(name, type, record) {
  const ids = Object.keys(record).sort();
  if (ids.length === 0) return `export const ${name}: Record<string, ${type}> = {};\n`;
  const body = ids
    .map((id) => `  ${JSON.stringify(id)}: ${JSON.stringify(record[id], null, 2).replace(/\n/g, "\n  ")},`)
    .join("\n");
  return `export const ${name}: Record<string, ${type}> = {\n${body}\n};\n`;
}

async function main() {
  await fs.mkdir(PEOPLE_OUT, { recursive: true });
  await fs.mkdir(SCENES_OUT, { recursive: true });
  await fs.mkdir(PEOPLE_RAW, { recursive: true });
  await fs.mkdir(SCENES_RAW, { recursive: true });

  const people = {};
  const scenes = {};
  let totalBytes = 0;

  console.log("People");
  const expectedPeople = PEOPLE.map(([id]) => id);
  const foundPeople = await readRawIds(PEOPLE_RAW);

  for (const [id, search] of PEOPLE) {
    const raw = await findRaw(PEOPLE_RAW, id);
    if (!raw) {
      warn(`no photo for ${id} — searched public/people/raw/${id}.{jpg,png,webp}; looking for "${search}"`);
      continue;
    }
    const { out, bytes } = await processPerson(id, raw);
    people[id] = out;
    totalBytes += bytes;
    console.log(`  ${id} -> ${SQUARE_SIZES.length} squares + 1 portrait (${kb(bytes)} KB)`);
  }

  for (const id of foundPeople) {
    if (expectedPeople.includes(id)) continue;
    const raw = await findRaw(PEOPLE_RAW, id);
    const { out, bytes } = await processPerson(id, raw);
    people[id] = out;
    totalBytes += bytes;
    console.log(`  ${id} -> processed (not in the manifest) (${kb(bytes)} KB)`);
  }

  console.log("Scenes");
  for (const [id, search] of SCENES) {
    const raw = await findRaw(SCENES_RAW, id);
    if (!raw) {
      warn(`no photo for scene ${id} — searched public/scenes/raw/${id}.{jpg,png,webp}; looking for "${search}"`);
      continue;
    }
    const { out, bytes } = await processScene(id, raw);
    scenes[id] = out;
    totalBytes += bytes;
    console.log(`  ${id} -> ${SCENE_WIDTHS.join(", ")} px wide (${kb(bytes)} KB)`);
  }

  const header = `/**
 * GENERATED by scripts/process-images.mjs (npm run images). Do not edit.
 *
 * Holds only what a component cannot work out for itself: the intrinsic size
 * of each crop and its blur placeholder. An id missing from these records has
 * no photograph, and <Person> falls back to initials.
 */

export type PhotoMeta = {
  width: number;
  height: number;
  /** A 12px WebP of this exact crop, for next/image's blur placeholder. */
  blurDataURL: string;
};

export type PersonPhoto = {
  /** Square, attention-cropped. Served at 96, 192, 384 and 768 px. */
  square: PhotoMeta;
  /** 4:5, for the hero and any large appearance. */
  portrait: PhotoMeta;
};

/** The square widths on disk, smallest first. */
export const PERSON_SQUARE_SIZES = [${SQUARE_SIZES.join(", ")}] as const;

/** The width of the 4:5 crop on disk. */
export const PERSON_PORTRAIT_WIDTH = ${PORTRAIT.width};

/** The scene widths on disk, largest first. */
export const SCENE_WIDTHS = [${SCENE_WIDTHS.join(", ")}] as const;

`;

  const body =
    serialise("PERSON_PHOTOS", "PersonPhoto", people) +
    "\n" +
    serialise("SCENE_PHOTOS", "PhotoMeta", scenes);

  const next = header + body;
  let previous = "";
  try {
    previous = await fs.readFile(GENERATED, "utf8");
  } catch {
    // First run.
  }
  if (previous !== next) {
    await fs.writeFile(GENERATED, next);
    console.log(`\nWrote lib/people.generated.ts (${Object.keys(people).length} people, ${Object.keys(scenes).length} scenes)`);
  } else {
    console.log("\nlib/people.generated.ts unchanged");
  }

  console.log(`Output total: ${kb(totalBytes)} KB across all sizes`);

  if (warnings.length > 0) {
    console.log(`\n${warnings.length} warning${warnings.length === 1 ? "" : "s"}. The site builds without these photos; faces fall back to initials.`);
  }
}

// A missing photo is normal and must not fail the run. A genuine error —
// an unreadable file, a full disk — should.
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
