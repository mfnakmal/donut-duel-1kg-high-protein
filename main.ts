import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `1000 g high-protein bread flour (~13%), 11 g instant yeast, 120 g sugar, 2 large eggs (~100 g), 500 ml warm whole milk (35-38 C), 80 g soft unsalted butter, 12 g fine salt (1.2%), 1 tsp vanilla.
1) Bloom yeast in milk+1 tbsp sugar 10 min until foamy.
2) Mix in flour, remaining sugar, salt, eggs, vanilla; autolyse 20 min: flour hydrates; gluten relaxes for easy kneading.
3) Knead 10-12 min, adding butter pieces, until smooth; pass windowpane test.
4) Proof 60-90 min at 28-30 C to doubled.
5) Roll 1.5 cm; cut rings; proof 30-45 min until puffy.
6) Fry in oil 170-175 C, 60-90 sec/side to deep golden; drain wire rack.
Vanilla glaze:150 g icing sugar+3 tbsp milk+1/2 tsp vanilla; dip warm. Or dip melted dark chocolate.
Keep oil at 170-175 C (thermometer): too cool soaks oil, greasy; too hot burns outside, raw inside. No second over-proof: rings collapse/fry flat. Autolyse+windowpane; rack, not paper: tender, pillowy, well-risen, crisp golden outside, soft fluffy inside, not greasy.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
