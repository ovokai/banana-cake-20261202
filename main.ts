// One-Pound Banana Cake — make.fun entry generator.
// Zero-dependency Node program: reads no files, writes the recipe to
// /output/entry.txt (or $ENTRY_OUTPUT for local runs).

import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The complete recipe, written for this entry. Every amount is given in
// pounds and grams. Total length must stay within 1-1000 characters.
const RECIPE = `One-Pound Banana Cake

Cream 1 lb (454 g) soft butter with 1 lb (454 g) caster sugar until pale and fluffy, about 4 minutes. Beat in 4 large eggs (about 1 lb / 454 g), one at a time. Mash 1 lb (454 g) very ripe bananas, about 4, with 1 tbsp lemon juice. Fold in 1 lb (454 g) self-raising flour with 1 tsp baking soda and a pinch of salt, alternating with the mashed bananas.

Spoon into a greased and lined 9-inch (23 cm) round tin. Bake at 350 F (175 C) for 55-60 minutes, until a skewer comes out clean. Cool 15 minutes in the tin, then turn out onto a rack.

Variations: stir in 100 g dark chocolate chips before baking; or swirl 2 tbsp cocoa through the batter for a marble cake.

Tips: use black-spotted bananas for the strongest flavour; stop mixing as soon as the flour disappears so the crumb stays tender; bake on the middle shelf and trust the skewer - a few moist crumbs mean it is done.`;

// Step 1: validate the recipe before writing anything.
const text = RECIPE.trim();
if (text.length === 0) {
  throw new Error("Recipe is blank");
}
if (text.length > 1000) {
  throw new Error(`Recipe is ${text.length} characters, over the 1000 limit`);
}

// Step 2: decide the output path. The sandbox writes to /output/entry.txt;
// local runs override with $ENTRY_OUTPUT.
const outPath =
  process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const outDir = dirname(resolve(outPath));

// Step 3: create the output directory (recursive) WITHOUT deleting it or
// anything inside it. Never rm -rf the output directory itself.
if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}

// Step 4: write the recipe plus a trailing newline.
writeFileSync(outPath, text + "\n", "utf8");

// Step 5: read it back and verify it is byte-identical to what we wrote.
const written = readFileSync(outPath, "utf8");
if (written !== text + "\n") {
  throw new Error("Verification failed: file content does not match recipe");
}

// Step 6: report the character count so the run is auditable.
console.log(`Wrote ${outPath} (${text.length} characters, within the 1000 limit)`);
console.log("Recipe verified byte-identical.");
