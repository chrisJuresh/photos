// How much each style counts in Best photos. What sliders there are comes from `/api/facets`;
// a mix holds only the ones that have been moved from where they start.

const KEY = "photolib.mix";

export function valueOf(mix, slider) {
  return mix[slider.name] ?? slider.start;
}

/** The mix with one slider moved. Back where it starts, it is not in the mix at all. */
export function moved(mix, slider, value) {
  const { [slider.name]: _, ...rest } = mix;
  return value === slider.start ? rest : { ...rest, [slider.name]: value };
}

export function changed(mix) {
  return Object.keys(mix).length > 0;
}

/** The mix without any slider the server no longer has. */
export function known(mix, groups) {
  const names = new Set(groups.flatMap((group) => group.sliders.map((slider) => slider.name)));
  return Object.fromEntries(Object.entries(mix).filter(([name]) => names.has(name)));
}

/** The mix as the server reads it, or undefined where nothing has been moved. */
export function mixParam(mix) {
  const parts = Object.keys(mix).sort().map((name) => `${name}:${mix[name]}`);
  return parts.length ? parts.join(",") : undefined;
}

/** Good photographs in two or three styles picked by lot, whatever has been posted before. */
export function shuffled(sliders, random = Math.random) {
  const styles = sliders.filter((slider) => slider.style);
  const mix = {};
  for (const slider of sliders) {
    if (slider.name === "insta") mix.insta = 0;
    if (slider.name === "quality") mix.quality = 100;
  }
  for (let left = random() < 0.5 ? 2 : 3; left > 0 && styles.length; left--) {
    const [slider] = styles.splice(Math.floor(random() * styles.length), 1);
    mix[slider.name] = 40 + 5 * Math.floor(random() * 13);
  }
  return mix;
}

export function restoreMix() {
  try {
    const stored = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    const entries = Object.entries(stored ?? {}).filter(([, value]) => Number.isInteger(value));
    return Object.fromEntries(entries);
  } catch {
    return {};
  }
}

export function rememberMix(mix) {
  try {
    localStorage.setItem(KEY, JSON.stringify(mix));
  } catch {
    // Private browsing. The mix still holds until the page is closed.
  }
  return mix;
}
