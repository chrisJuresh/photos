<script>
  // Who else may see some of the photographs, on the hosted site: each has a password of their own
  // and is shown the photographs of the people chosen here, and nothing else. And who is signed in
  // where, the owner included, each of which can be ended from here.
  import { onMount } from "svelte";
  import TopBar from "../add/TopBar.svelte";
  import { api, count } from "../lib/api.js";
  import { invitation, namesOf, why } from "./accounts.js";
  import Devices from "./Devices.svelte";
  import Edit from "./Edit.svelte";

  let data = $state.raw(null);
  let failed = $state("");
  let busy = $state(false);
  let editing = $state(null); // an account's id, or "new"
  let made = $state.raw(null); // `{name, password}`, just now: it is not to be had again
  let copied = $state(false);
  let ended = $state.raw(null); // whose session was just ended, and what to say of it: `{id, said}`

  const photos = (n) => `${count(n)} ${n === 1 ? "photo" : "photos"}`;
  const origin = location.origin;

  onMount(async () => {
    try {
      data = await api.accounts();
    } catch (err) {
      failed = why(err, 0);
    }
  });

  async function send(payload) {
    if (busy) return false;
    busy = true;
    failed = "";
    try {
      data = await api.account(payload);
      return true;
    } catch (err) {
      failed = why(err, data.shortest);
      return false;
    } finally {
      busy = false;
    }
  }

  async function save(account) {
    if (!(await send({ action: "save", ...account }))) return;
    editing = null;
    copied = false;
    made = account.password ? { name: account.name, password: account.password } : null;
    scrollTo(0, 0);
  }

  function open(id) {
    failed = "";
    ended = null;
    made = null;
    editing = id;
  }

  async function remove(account) {
    if (!confirm(`Remove ${account.name}? They are signed out and their password stops working.`)) return;
    made = null;
    ended = null;
    await send({ action: "remove", id: account.id });
  }

  /** One `device` of theirs, or all. The owner is no `account`. */
  async function signOut(account, device) {
    ended = null;
    if (!(await send({ action: "sign-out", ...(device ? { session: device.id } : account && { id: account.id }) }))) return;
    const who = device ? device.device || "The device" : account ? `${account.name}, on every device,` : "Every other device";
    const next = account
      ? "Their password still works. To keep them out, change it or remove the account."
      : "Your password still works. If somebody else may know it, change it on your computer.";
    ended = { id: account?.id ?? "", said: `${who} is signed out. ${next}` };
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(invitation(origin, made.password));
      copied = true;
    } catch {
      failed = "It could not be copied. Select the password and copy it yourself.";
    }
  }

  document.title = "Accounts";
</script>

{#snippet said(id)}
  <div role="status">{#if ended?.id === id}<p class="ended">{ended.said}</p>{/if}</div>
{/snippet}

<TopBar title="Accounts" />

<main>
  {#if failed && !editing}<p class="failed" role="alert">{failed}</p>{/if}

  {#if made}
    <section class="made" role="status">
      <h2>{made.name} can sign in now</h2>
      <p>Send them this. The password is not kept anywhere you can read it, so copy it before you leave this page.</p>
      <dl>
        <dt>Address</dt>
        <dd>{origin}</dd>
        <dt>Password</dt>
        <dd class="mono">{made.password}</dd>
      </dl>
      <div class="row">
        <button class="go" onclick={copy}>{copied ? "Copied" : "Copy both"}</button>
        <button onclick={() => (made = null)}>Done</button>
      </div>
      <p class="quiet">To see what they see, press View beside their name. There is no need to sign in as them, which would remove the photos kept on this device.</p>
    </section>
  {/if}

  {#if data === null}
    {#if !failed}<p>Loading…</p>{/if}
  {:else}
    {#if !data.people.length}
      <h1>Nobody has a name yet</h1>
      <p>Name the people in your photos on your computer, under People. They are here after the next backup.</p>
    {:else}
      <header>
        <h1>Who can see your photos</h1>
        {#if editing !== "new"}<button onclick={() => open("new")}>New account</button>{/if}
      </header>
      <p>Each account has its own password and shows only the photos of the people you choose. New photos of them appear automatically.</p>

      {#if editing === "new"}
        <Edit people={data.people} shortest={data.shortest} {busy} {failed} onsave={save} oncancel={() => (editing = null)} />
      {/if}
    {/if}

    <ul>
      <li>
        <div class="account">
          <div class="about"><strong>You</strong><span>All your photos</span></div>
        </div>
        <Devices
          devices={data.devices}
          {busy}
          onend={(device) => signOut(null, device)}
          onendall={() => signOut(null, null)}
        />
        {@render said("")}
      </li>
      {#each data.accounts as account (account.id)}
        <li>
          {#if editing === account.id}
            <Edit {account} people={data.people} shortest={data.shortest} {busy} {failed} onsave={save} oncancel={() => (editing = null)} />
          {:else}
            <div class="account">
              <div class="about">
                <strong>{account.name}</strong>
                <span>{namesOf(account.people, data.people) || "Nobody who is still named"} · {photos(account.photos)}</span>
              </div>
              <button onclick={() => location.assign(`/as/${account.id}/`)}>View</button>
              <button disabled={busy} onclick={() => open(account.id)}>Change</button>
              <button disabled={busy} onclick={() => remove(account)}>Remove</button>
            </div>
            <Devices
              devices={account.devices}
              {busy}
              onend={(device) => signOut(account, device)}
              onendall={() => signOut(account, null)}
            />
            {@render said(account.id)}
          {/if}
        </li>
      {/each}
    </ul>
    <p class="after">
      A device you sign out can no longer load anything from the gallery. The photos it keeps are locked the next
      time it reaches the gallery. Until then, someone who can unlock the device can still see those.
    </p>
  {/if}
</main>

<style>
  main {
    width: min(720px, 100% - 2 * var(--s-4));
    margin: 0 auto;
    padding: calc(var(--header-top) + var(--header-h) + var(--s-6)) 0 110px;
  }

  header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--s-2) var(--s-3);
  }

  h1 {
    margin: 0;
    font-size: 26px;
    letter-spacing: -0.02em;
  }

  h2 {
    margin: 0;
    font-size: var(--fs-500);
  }

  p {
    margin: var(--s-2) 0 var(--s-5);
    line-height: 1.5;
    color: var(--text-2);
  }

  .failed {
    color: var(--error);
  }

  .made {
    margin-bottom: var(--s-7);
    padding: var(--s-5);
    border: 1px solid var(--line);
    border-radius: var(--r-3, 14px);
    background: var(--raised);
  }

  .made p {
    margin-bottom: var(--s-4);
  }

  .made .quiet {
    margin: var(--s-4) 0 0;
    font-size: var(--fs-200);
  }

  dl {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: var(--s-2) var(--s-4);
    margin: 0 0 var(--s-4);
  }

  dt {
    color: var(--text-2);
  }

  dd {
    margin: 0;
    overflow-wrap: anywhere;
    user-select: all;
  }

  dd.mono {
    font-size: var(--fs-400);
  }

  .row {
    display: flex;
    gap: var(--s-2);
  }

  .go,
  .go:hover:not(:disabled) {
    border-color: transparent;
    color: var(--accent-ink);
    background: var(--accent);
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  main > ul > li {
    padding-bottom: var(--s-4);
    border-top: 1px solid var(--line);
  }

  .ended {
    margin: var(--s-3) 0 0;
    padding: var(--s-3) var(--s-4);
    border: 1px solid var(--line);
    border-radius: var(--r-3, 14px);
    color: var(--text);
    background: var(--raised);
  }

  .after {
    margin-top: var(--s-5);
    font-size: var(--fs-200);
  }

  .account {
    display: flex;
    align-items: center;
    gap: var(--s-2);
    padding: var(--s-4) 0 var(--s-2);
  }

  .about {
    flex: 1;
    min-width: 0;
    line-height: 1.45;
  }

  .about strong {
    display: block;
    font-size: var(--fs-400);
    overflow-wrap: anywhere;
  }

  .about span {
    color: var(--text-2);
  }
</style>
