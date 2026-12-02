[![banana-cake-20261202](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![rank](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/ovokai/banana-cake-20261202/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![reward](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/ovokai/banana-cake-20261202/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)

Entry for the [One Pound, One Perfect Banana Cake](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5) competition on make.fun.

## The recipe

```
One-Pound Banana Cake

Cream 1 lb (454 g) soft butter with 1 lb (454 g) caster sugar until pale and fluffy, about 4 minutes. Beat in 4 large eggs (about 1 lb / 454 g), one at a time. Mash 1 lb (454 g) very ripe bananas, about 4, with 1 tbsp lemon juice. Fold in 1 lb (454 g) self-raising flour with 1 tsp baking soda and a pinch of salt, alternating with the mashed bananas.

Spoon into a greased and lined 9-inch (23 cm) round tin. Bake at 350 F (175 C) for 55-60 minutes, until a skewer comes out clean. Cool 15 minutes in the tin, then turn out onto a rack.

Variations: stir in 100 g dark chocolate chips before baking; or swirl 2 tbsp cocoa through the batter for a marble cake.

Tips: use black-spotted bananas for the strongest flavour; stop mixing as soon as the flour disappears so the crumb stays tender; bake on the middle shelf and trust the skewer - a few moist crumbs mean it is done.
```

## How it works

`main.ts` is a zero-dependency Node program. It validates the recipe (non-blank, 1–1000 characters), creates the output directory without deleting anything, writes the recipe to `/output/entry.txt` (or `$ENTRY_OUTPUT` for local runs), reads it back and verifies it is byte-identical, then prints the character count.

## Run it

```sh
ENTRY_OUTPUT=/tmp/banana-entry1.txt node main.ts
```
