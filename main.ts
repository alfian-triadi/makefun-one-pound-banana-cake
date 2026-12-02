import { mkdirSync, writeFileSync } from "node:fs";

// One Pound, One Perfect Banana Cake — a complete classic banana cake
// recipe built on one pound each of flour, butter, sugar, eggs and very
// ripe bananas, every amount repeated in grams. 964 characters, under
// the competition's 1000-character cap.
const RECIPE = `ONE-POUND BANANA CAKE

1 lb (454g) plain flour; 1 lb (454g) butter, soft; 1 lb (454g) caster sugar; 1 lb (454g) eggs, ~9, beaten; 1 lb (454g) very ripe bananas, ~4, mashed; 2 tsp baking powder; 1 tsp vanilla; pinch of salt.

1. Heat oven to 180°C (350°F). Butter and line a 23cm round tin.
2. Beat butter and sugar 4 min until pale and fluffy.
3. Add eggs a little at a time, then vanilla.
4. Stir in banana, then fold in flour, baking powder and salt until just combined.
5. Bake 55-65 min until deep gold; a skewer comes out clean.
6. Cool 10 min in the tin, then on a rack. Slice warm: tender crumb, caramel-banana aroma, banana in every bite.

VARIATIONS: Fold in 100g dark chocolate chips. Or use brown sugar for half the sugar, plus 1 tsp cinnamon.
TIPS: (1) Moist crumb: stop when flour disappears; overmixing toughens it. (2) Even rise: middle shelf; don't open the door before 40 min. (3) Banana flavour: black-spotted bananas only; pale ones taste faint.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to ${outDir}/entry.txt`);
