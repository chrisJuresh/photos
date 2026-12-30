// On the hosted site: an open page that finds out that its session was ended from elsewhere, though it
// has nothing to ask the server for. `sw.js` then forgets the key to what the phone keeps.

const EVERY = 60_000; // ms, while somebody can see it

async function ended() {
  const got = await fetch("/api/here", { cache: "no-store" }).catch(() => null); // no connection
  return got?.status === 401;
}

/** `sw.js` asks the server itself, and locks. It is not asked each time, as it tells its news only once. */
function lock(worker) {
  return new Promise((done) => {
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = done;
    setTimeout(done, 5000);
    worker.postMessage({ ask: "check" }, [port2]);
  });
}

export function watch() {
  async function look() {
    if (document.hidden || !navigator.onLine || !(await ended())) return;
    const worker = navigator.serviceWorker?.controller;
    if (worker) await lock(worker);
    location.replace("/login");
  }
  setInterval(look, EVERY);
  document.addEventListener("visibilitychange", look);
  window.addEventListener("online", look);
}
