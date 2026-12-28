# The header's glass material

For changes to the grid's floating chrome: `ui/src/lib/glass.js`, the glass tokens in
`ui/src/app.css`, and the `/tune` and `/glass` pages.

## Where it lives

- `ui/src/lib/glass.js` is the whole material. `STUDIO` holds the defaults of
  iyinchao/liquid-glass-studio, which it is a reduction of; `SHIPPED` holds what we use.
  `apply()` writes the settings onto `:root` as custom properties and `app.css` reads them.
- `refract()` builds a displacement map per pane, run once per colour channel as an SVG
  filter. Only the optical settings rebuild it; everything else is a custom property.
- `/tune` mounts sliders for every setting over the real grid. It remembers them in
  `localStorage` `photos.glass`, which only `/tune` reads. To ship a change, press Copy and
  paste the object into `SHIPPED`.
- `/glass` is a hand-written comparison of other implementations in
  `photolib/static/glass.{html,css,js}`. The build does not touch it and nothing links to it.
- The theme is `data-theme` on `<html>`, owned by `ui/src/lib/theme.js`, remembered under
  `photos.theme` and applied in `main.js` before the mount. Dark is the default; there is
  deliberately no `prefers-color-scheme` fallback.

## Things that will bite you

- **The bar is clear and the panels are frosted.** Panels and the stack overlay share the
  bar's rim, refraction and shadow but have their own tint (`sheet`), blur
  (`--glass-blur-sheet`) and corner. Deepening the bar's clear tint instead turns milky and
  makes the text unreadable over a bright sky.
- **The rim is white, so on a white page it is nothing.** The light palette draws the edge of
  a pane as a hairline of ink, `--glass-edge`, which is transparent in the dark one. On black
  it is a hard outline instead, so the dark palette draws less than half of it, `--glass-rim`.
- **White words on clear glass need the sky behind them shaded.** In the dark palette the bar's
  backdrop runs through `#glass-shade`, which lays black over it by its own luminance, so only
  near-white parts dim. `SHADE` is that curve; starting it lower takes the warmth out of tan
  and skin. `--glass-halo` is the soft shade each word carries. Frosted panels take neither.
- **`corner-shape: superellipse(x)` takes log2 of the exponent.** `apply()` writes the
  logarithm; the map's `sdf()` uses the exponent. Passing the exponent to CSS paints a square
  corner while the map refracts a round one.
- **Panels have Apple's corner, bars are pills.** `--corner-reach` and `--corner-round` are the
  radius's multiplier and the curve that match Apple's continuous corner to a tenth of a
  pixel, set only where the browser has `corner-shape`. On a pill they square off the ends.
- **`refract()` reads the painted radius and curve back off the pane**, so the map bends the
  corner that is painted. The glare is also laid out per pane, from the outline's normal rather than the
  angle from its centre, because those differ on a long thin bar.
- **The bar has no fixed height**: it grows when the filter chips wrap, and `--header-h` is
  measured from it so the photographs start below it. It never gets narrower than
  `--bar-min`; the side margin gives way first.
- **The shadow fades in on scroll** through `--glass-lift`, a scroll-driven CSS animation.
  The property has to stay `@property`-registered or it steps instead of interpolating, and
  the shadow's geometry and alpha have to stay separate properties for it to multiply.
