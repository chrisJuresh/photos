// The sign-in button's colour: the photograph's own main one, made light enough for dark words. What
// it is given is a few pixels for each tile of a photograph that is still scrambled, since where a
// colour is does not matter.

const STEP = 10; // degrees of hue that are counted together

/** In OKLCH, where equal steps look equal. */
function oklch(r, g, b) {
  const [x, y, z] = [r, g, b].map((v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  const l = Math.cbrt(0.4122214708 * x + 0.5363325363 * y + 0.0514459929 * z);
  const m = Math.cbrt(0.2119034982 * x + 0.6806995451 * y + 0.1073969566 * z);
  const s = Math.cbrt(0.0883024619 * x + 0.2817188376 * y + 0.6299787005 * z);
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const c = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, Math.hypot(a, c), ((Math.atan2(c, a) * 180) / Math.PI + 360) % 360];
}

/** @param {Uint8ClampedArray} pixels four numbers for each, as a canvas gives them
 * @returns {string} a CSS colour, nearly white for a photograph that has next to none */
export function tint(pixels) {
  const seen = [];
  const hues = new Float64Array(360 / STEP);
  for (let i = 0; i < pixels.length; i += 4) {
    const [light, chroma, hue] = oklch(pixels[i], pixels[i + 1], pixels[i + 2]);
    if (light < 0.2 || light > 0.97) continue; // noise and glare have a hue, which nobody sees
    const weight = chroma * chroma;
    hues[Math.floor(hue / STEP) % hues.length] += weight;
    seen.push([chroma, hue, weight]);
  }
  const around = hues.map((v, i) => v + hues.at(i - 1) + hues[(i + 1) % hues.length]);
  const main = (around.indexOf(Math.max(...around)) + 0.5) * STEP;
  let [x, y, much, all] = [0, 0, 0, 0];
  for (const [chroma, hue, weight] of seen) {
    if (Math.abs(((hue - main + 540) % 360) - 180) > 1.5 * STEP) continue;
    x += weight * Math.cos((hue * Math.PI) / 180);
    y += weight * Math.sin((hue * Math.PI) / 180);
    much += weight * chroma;
    all += weight;
  }
  const own = all ? much / all : 0;
  const chroma = Math.min(0.13, Math.max(own, Math.min(0.075, own * 2)));
  const light = 0.94 - 0.1 * Math.min(1, chroma / 0.075);
  const hue = ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
  return `oklch(${light.toFixed(3)} ${chroma.toFixed(3)} ${hue.toFixed(1)})`;
}
