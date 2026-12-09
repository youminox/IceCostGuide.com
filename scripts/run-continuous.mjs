#!/usr/bin/env node
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const IMG_DIR = path.join(ROOT, "public", "images", "articles");

function getCounts() {
  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  const completed = plan.filter((x) => x.status === "completed").length;
  return { total: plan.length, completed, pending: plan.length - completed };
}

function verifyImagesUnder100KB() {
  if (!fs.existsSync(IMG_DIR)) return;
  for (const f of fs.readdirSync(IMG_DIR)) {
    if (!f.endsWith(".webp")) continue;
    const size = fs.statSync(path.join(IMG_DIR, f)).size;
    if (size === 0 || size >= 100 * 1024) {
      throw new Error(`Image size violation: ${f} is ${size} bytes`);
    }
  }
}

function gitCheckpoint(completed, total) {
  verifyImagesUnder100KB();
  execSync("git add -A", { cwd: ROOT, stdio: "inherit" });
  try {
    execSync(`git commit -m "Stage 2 progress: ${completed}/${total} articles"`, {
      cwd: ROOT,
      stdio: "inherit",
    });
    execSync("git push origin main", { cwd: ROOT, stdio: "inherit" });
    console.log(`[GIT] Pushed checkpoint ${completed}/${total} to origin main.`);
  } catch (err) {
    console.error("[GIT] Checkpoint commit/push warning:", err.message);
  }
}

let batchesSincePush = 0;
while (true) {
  const { total, completed, pending } = getCounts();
  if (pending === 0) {
    console.log(`ALL ${total} ARTICLES COMPLETED!`);
    gitCheckpoint(completed, total);
    break;
  }

  console.log(`\n>>> Starting batch (${completed}/${total} done, ${pending} pending)...`);
  try {
    execSync("node scripts/produce-batch.mjs --limit 25 --concurrency 8", {
      cwd: ROOT,
      stdio: "inherit",
    });
  } catch (err) {
    const after = getCounts();
    console.error(`Stopped at ${after.completed}/${after.total} due to batch error.`);
    if (after.completed > completed) {
      gitCheckpoint(after.completed, after.total);
    }
    process.exit(1);
  }

  batchesSincePush++;
  if (batchesSincePush >= 10) {
    const after = getCounts();
    gitCheckpoint(after.completed, after.total);
    batchesSincePush = 0;
  }
}
