// What the sign-in page has besides its form, which works without any of this: a photograph behind it
// that gives way to another now and then, the app's glass, and a wrong password that leaves both alone.
import "../app.css";
import "./login.css";
import { apply, refract } from "../lib/glass.js";
import { deter, framed, load } from "./photos.js";

const HELD = 10000; // ms for each
const FADE = 2000; // and for the next to come in over it, as in login.css
const MOST = 2560; // pixels across, which is as large as they are lent

const root = document.documentElement;
const stage = /** @type {HTMLElement} */ (document.querySelector(".photos"));
const form = document.querySelector("form");
const bar = /** @type {HTMLElement} */ (form.querySelector(".bar"));
const password = /** @type {HTMLInputElement} */ (form.querySelector("[type=password]"));
const button = form.querySelector("button");
const alert = form.querySelector("[role=alert]");
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

apply();
refract(bar);
deter();

// ------------------------------------------------------------------ the photographs

// A phone's keyboard makes the window shorter, and the photograph must not jump when it does.
let across = 0;
let high = 0;
function measure() {
  high = innerWidth === across ? Math.max(high, innerHeight) : innerHeight;
  across = innerWidth;
  stage.style.setProperty("--high", `${high}px`);
}
measure();
addEventListener("resize", measure);

/** How light a colour is, from 0 to 1. @param {string} colour */
const light = (colour) => [1, 3, 5].reduce((sum, at, i) => sum + parseInt(colour.slice(at, at + 2), 16) * [0.3, 0.59, 0.11][i], 0) / 255;

async function play() {
  const { saveData = false, type = "" } = /** @type {any} */ (navigator).connection ?? {};
  const still = saveData || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const count = still ? 1 : type === "cellular" ? 3 : 6;
  const photos = await load(stage.dataset.from, innerWidth > innerHeight ? "wide" : "upright", count);
  const drawn = [];
  const draw = async (at) => {
    const { w, h } = photos[at];
    const width = Math.max(innerWidth, (high * w) / h) * Math.min(devicePixelRatio, 2);
    return (drawn[at] ??= await photos[at].draw(Math.min(MOST, Math.round(width))));
  };
  stage.style.setProperty("--colour", photos[0].colour);
  let last;
  for (let n = 0; ; n++) {
    const at = n % photos.length;
    const layer = framed(await draw(at));
    layer.className = n % 2 ? "photo back" : "photo";
    stage.append(layer);
    layer.getBoundingClientRect(); // or it would be there at once
    layer.classList.add("in");
    root.style.setProperty("--light", light(photos[at].colour).toFixed(3));
    await sleep(FADE);
    last?.remove();
    last = layer;
    if (photos.length < 2) return;
    // If it fails, the one there stays and no more are fetched.
    await Promise.all([sleep(HELD - FADE), draw((n + 1) % photos.length)]);
    while (document.hidden || password.value) await sleep(300); // it rests while somebody types
  }
}

play().catch((error) => {
  console.warn("No more photographs this time:", error);
  root.classList.toggle("alone", !stage.firstChild);
});

// ------------------------------------------------------------------ signing in

function busy(on) {
  form.classList.toggle("busy", on);
  button.disabled = on;
  password.readOnly = on;
}

function refused(said) {
  busy(false);
  alert.textContent = said;
  password.value = "";
  password.focus();
  bar.classList.remove("no");
  bar.getBoundingClientRect();
  bar.classList.add("no");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (button.disabled) return;
  busy(true);
  alert.textContent = "";
  let answer;
  try {
    answer = await fetch(form.action, { method: "POST", body: new URLSearchParams(/** @type {any} */ (new FormData(form))), redirect: "manual" });
  } catch {
    return form.submit(); // as it would be without this script, so that the browser says what is wrong
  }
  if (answer.type === "opaqueredirect") {
    root.classList.add("open");
    return location.replace("/");
  }
  const page = new DOMParser().parseFromString(await answer.text(), "text/html");
  refused(page.querySelector("[role=alert]")?.textContent.trim() || "That did not work. Try again.");
});

password.addEventListener("input", () => (alert.textContent = ""));
for (const kind of ["keydown", "keyup"]) {
  password.addEventListener(kind, (event) => {
    /** @type {HTMLElement} */ (form.querySelector(".caps")).hidden = !(/** @type {KeyboardEvent} */ (event).getModifierState?.("CapsLock"));
  });
}
// Come back to with the browser's own button, as it was left.
addEventListener("pageshow", (event) => {
  if (!event.persisted) return;
  root.classList.remove("open");
  password.value = "";
  busy(false);
});
