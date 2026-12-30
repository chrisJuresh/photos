import "./app.css";
import { mount } from "svelte";
import Accounts from "./accounts/Accounts.svelte";
import AddPhotos from "./add/AddPhotos.svelte";
import App from "./App.svelte";
import Out from "./out/Out.svelte";
import People from "./people/People.svelte";
import { watch } from "./lib/ended.js";
import { apply } from "./lib/glass.js";
import { restore } from "./lib/theme.js";

// Both before the mount, so the first paint of the app is already the right
// palette and the right material. `apply` writes the shipped glass settings
// onto `:root`; app.css carries the same numbers as fallbacks, so a pane that
// paints before this has run is the same pane.
restore();
apply();

if (document.documentElement.dataset.hosted !== undefined) watch();

const pages = { "/accounts": Accounts, "/add": AddPhotos, "/people": People, "/out": Out };

mount(pages[location.pathname] ?? App, { target: document.getElementById("app") });
