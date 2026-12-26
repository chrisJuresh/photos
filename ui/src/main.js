import "./app.css";
import { mount } from "svelte";
import AddPhotos from "./add/AddPhotos.svelte";
import App from "./App.svelte";
import { apply } from "./lib/glass.js";
import { restore } from "./lib/theme.js";

// Both before the mount, so the first paint of the app is already the right
// palette and the right material. `apply` writes the shipped glass settings
// onto `:root`; app.css carries the same numbers as fallbacks, so a pane that
// paints before this has run is the same pane.
restore();
apply();
// PROTOTYPE
const pick = new URLSearchParams(location.search).get("dates") ?? localStorage.dates ?? "a";
document.documentElement.dataset.dates = localStorage.dates = pick;

mount(location.pathname === "/add" ? AddPhotos : App, { target: document.getElementById("app") });
