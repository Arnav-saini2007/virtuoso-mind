import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STORAGE_DIR = path.join(__dirname, "..", "storage");
const FILE = path.join(STORAGE_DIR, "submissions.json");

// Serialize writes so two requests at once can't corrupt the file.
let queue = Promise.resolve();

async function append(type, payload) {
  await fs.mkdir(STORAGE_DIR, { recursive: true });

  let items = [];
  try {
    items = JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
  }

  const record = {
    id: randomUUID(),
    type,
    createdAt: new Date().toISOString(),
    ...payload,
  };

  items.push(record);
  await fs.writeFile(FILE, JSON.stringify(items, null, 2));
  return record;
}

export function saveSubmission(type, payload) {
  const result = queue.then(() => append(type, payload));
  queue = result.catch(() => {});
  return result;
}