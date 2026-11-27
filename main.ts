// Entry program for news-image-20261127: copies the entry image to /output/entry.png.
// The image is drawn by the agent's own markup and rendered in-session; this program
// only copies the finished file so both grader runs write the same bytes.
// Revision note: paths resolve from the script's own directory, never the CWD,
// so the program works from any working directory.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
