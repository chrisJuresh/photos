// Only for choosing between the slider's looks. Goes when one is chosen.
export const LOOKS = [
  { value: "filled", label: "Filled pill" },
  { value: "bead", label: "Line and bead" },
  { value: "marker", label: "Fine marker" },
  { value: "frames", label: "Growing frames" },
  { value: "tucked", label: "Tucked away" },
];
const KEY = "photos.sliderlook";
const asked = new URLSearchParams(location.search).get("look");
const kept = asked ?? localStorage.getItem(KEY);
export const chosen = $state({ look: LOOKS.some((one) => one.value === kept) ? kept : "filled" });
export function choose(look) {
  chosen.look = look;
  localStorage.setItem(KEY, look);
}
