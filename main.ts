// Pitch the 1 kg High-Protein Pizza
// Writes one short pitch text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).

const ENTRY_TEXT =
  "A whole kilo of pizza that still hits your protein goal? Start with a protein dough: strong flour kneaded with fat-free Greek yoghurt and a scoop of unflavoured whey — crisp, chewy, and already carrying 60 g of protein before a topping lands. Add rich tomato sauce, 250 g of shredded chicken breast and 150 g of low-fat mozzarella, with mushrooms and peppers for colour. The maths is the magic: lean protein at every layer means 130 g of protein across the kilo — a third of every slice working for your muscles, not against them. Slice it hot, share it, finish the lot. No guilt, just gains.";

// The gate: entry.txt must be UTF-8 text of 1 to 600 characters,
// and not only whitespace.
function validate(text) {
  if (typeof text !== "string") {
    throw new Error("entry text must be a string");
  }
  if (text.trim().length === 0) {
    throw new Error("entry text must not be only whitespace");
  }
  if (text.length < 1 || text.length > 600) {
    throw new Error("entry text must be 1 to 600 characters, got " + text.length);
  }
  return true;
}

// Output directory: $MAKEFUN_OUTPUT_DIR if set, else /output.
function main() {
  validate(ENTRY_TEXT);
  const fs = require("node:fs");
  const path = require("node:path");
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, ENTRY_TEXT, "utf8");
}

main();
