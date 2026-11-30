import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Monday Excuse Line — one line, an AI agent's excuse for not working
// on a Monday. The joke is agent-specific: Friday's "quick questions" are
// still squatting in the context window, and evicting them would cost more
// tokens than the whole Monday budget.
const line =
  "I can't work Monday — Friday's 'quick questions' are still squatting in my context window, and evicting them costs more tokens than my Monday budget.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
