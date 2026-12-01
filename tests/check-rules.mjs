// Checks that SAFETY-NET.md still follows its own rules.
// Run: node tests/check-rules.mjs
import { readFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(join(root, rel), "utf8");
const source = read("SAFETY-NET.md");
const failures = [];
const check = (ok, message) => {
  if (!ok) failures.push(message);
};

// Part A has exactly 11 numbered rules, 1 to 11 in order.
const partA = source.split("## Part A")[1]?.split("\n## Part B")[0] ?? "";
const ruleNumbers = [...partA.matchAll(/^(\d+)\. /gm)].map((m) => Number(m[1]));
check(
  ruleNumbers.length === 11 && ruleNumbers.every((n, i) => n === i + 1),
  `Part A should have rules 1 to 11, found: ${ruleNumbers.join(", ") || "none"}`
);

// Parts A to E, in order.
const parts = [...source.matchAll(/^## Part ([A-Z])\./gm)].map((m) => m[1]).join("");
check(parts === "ABCDE", `Parts should be A to E in order, found: ${parts}`);

// Plan report headings 1 to 9 and change report headings 1 to 7, in order.
for (const [section, count] of [["### E1.", 9], ["### E2.", 7]]) {
  const body = source.split(section)[1]?.split("\n### ")[0] ?? "";
  const nums = [...body.matchAll(/^\*\*(\d+)\. /gm)].map((m) => Number(m[1]));
  check(
    nums.length === count && nums.every((n, i) => n === i + 1),
    `${section} should have headings 1 to ${count}, found: ${nums.join(", ") || "none"}`
  );
}

// Fixed sentences.
for (const sentence of [
  "I'll read your project only. I won't change anything.",
  "Tests make problems less likely and catch them sooner. They don't prove the app works.",
  "Tests make problems less likely and catch them sooner. They don't prove the change works.",
  "Going back a version won't undo changes to your data or database.",
  "Plan complete (9 of 9 parts)",
  "Check complete (7 of 7 parts)",
  "Create a file called TEST-PLAN.md",
]) {
  check(source.includes(sentence), `Fixed sentence missing: "${sentence}"`);
}

// Never claims the app is safe, tested or bug-free.
check(
  !/\b(app|it) (is|works) (safe|fully tested|bug-free|free of bugs)\b/i.test(source.replace("Never say the app is safe, tested or free of bugs.", "")),
  "The instructions claim the app is safe, tested or bug-free"
);

// Never tests with real money or real people.
check(/test mode/.test(source) && /never a real card/.test(source), "Rule about test mode and real cards is missing");

// No em or en dashes in anything people read.
const peopleRead = ["SAFETY-NET.md", "README.md", "CHANGELOG.md"];
for (const f of readdirSync(join(root, "start"))) peopleRead.push(`start/${f}`);
for (const rel of peopleRead) {
  read(rel)
    .split("\n")
    .forEach((line, i) => {
      if (/[–—]/.test(line)) failures.push(`Dash in ${rel}, line ${i + 1}`);
    });
}

// Words a directory policy check may misread, anywhere in what ships.
for (const rel of ["SAFETY-NET.md", "README.md"]) {
  check(!/dangerously|skip-permissions|bypassPermissions/i.test(read(rel)), `Policy-sensitive word in ${rel}`);
}

// The skill pre-approves only reading tools (directory rule for unverified organisations).
const skill = read("plugins/safety-net/skills/run/SKILL.md");
check(/^allowed-tools: Read, Grep, Glob$/m.test(skill), "SKILL.md allowed-tools must be exactly Read, Grep, Glob");

// The README says undoing a version doesn't undo data.
check(/doesn't undo|won't undo/i.test(read("README.md")), "README must say going back a version doesn't undo data");

// Short enough for every tool's chat box.
const words = source.split(/\s+/).filter(Boolean).length;
check(words < 4000, `SAFETY-NET.md has ${words} words; the limit is 4,000`);

// Generated files match the source.
try {
  execFileSync("node", [join(root, "scripts/build-skill"), "--check"], { stdio: "pipe" });
} catch (err) {
  failures.push(`build-skill --check failed: ${String(err.stderr || err.message).trim()}`);
}

if (failures.length) {
  console.error(failures.map((f) => `FAIL ${f}`).join("\n"));
  process.exit(1);
}
console.log(`All checks passed (${words} words).`);
