// News image entry: copy the front-page PNG to the output directory.
// The grader runs `node main.ts` with MAKEFUN_OUTPUT_DIR set to /output.
// Paths resolve relative to this script, never the working directory.
// Revision: clarified the grader invocation in this comment; logic untouched.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
console.log("entry.png written to " + join(outDir, "entry.png"));
