// What the sign-in page has besides its form, which works without any of this: one photograph behind
// it, another each time the page is loaded, the app's glass, and a wrong password that leaves both alone.
import "../app.css";
import "./login.css";
import { apply, refract } from "../lib/glass.js";
import { deter, framed, load, sharper } from "./photos.js";

const root = document.documentElement;
const stage = /** @type {HTMLElement} */ (document.querySelector(".photos"));
const form = document.querySelector("form");
const bar = /** @type {HTMLElement} */ (form.querySelector(".bar"));
const password = /** @type {HTMLInputElement} */ (form.querySelector("[type=password]"));
const button = form.querySelector("button");
const alert = form.querySelector("[role=alert]");

// What a session that ran out left in the browser goes, before somebody else can be let in.
const forgotten = fetch("/forget").catch(() => {});

apply();
refract(bar, true);
deter();

// ------------------------------------------------------------------ the photograph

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

async function show() {
  const dots = Math.min(devicePixelRatio, 2);
  const size = /** @type {[number, number]} */ ([innerWidth * dots, high * dots]);
  const { w, h, colour, first, again } = await load(stage.dataset.from, ...size);
  stage.style.setProperty("--colour", colour);
  const { canvas, tint } = await first();
  const layer = framed(canvas);
  layer.className = "photo";
  if (CSS.supports("color", tint)) form.style.setProperty("--tint", tint);
  stage.append(layer);
  const width = sharper(w, h, ...size, canvas.width);
  if (!width || !matchMedia("(pointer: fine)").matches) return; // nobody can tell on a phone, and it is their data
  // The same one again, as sharp as the screen, in its place. Without it, it stays as it is.
  const better = await again(width).catch(() => null);
  if (!better) return;
  const over = framed(better.canvas);
  over.className = "photo sharper";
  layer.replaceWith(over);
}

show().catch((error) => {
  console.warn("No photograph this time:", error);
  root.classList.add("alone");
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
  await forgotten;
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
