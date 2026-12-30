<script>
  // One account: whose photographs it shows and its password. A new one where there is no `account`.
  import { api, count } from "../lib/api.js";
  import { tidy } from "../people/people.js";
  import { suggest } from "./accounts.js";

  let { account = null, people, shortest, busy = false, failed = "", onsave, oncancel } = $props();

  // svelte-ignore state_referenced_locally
  const was = account; // what is typed starts from this and is then the reader's own
  let name = $state(was?.name ?? "");
  // Somebody whose name was taken away since is not carried along.
  let chosen = $state(was?.people.filter((id) => people.some((one) => one.id === id)) ?? []);
  let unsure = $state(was?.unsure ?? false);
  let password = $state(was ? "" : suggest());
  let found = $state.raw(null); // how many photographs that is: `{sure, all}`

  const list = $derived(chosen.join(","));
  const short = $derived(password !== "" && password.length < shortest);
  const ready = $derived(tidy(name) && chosen.length && !short && (was || password));
  const photos = (n) => `${count(n)} ${n === 1 ? "photo" : "photos"}`;

  $effect(() => {
    const asked = list;
    found = null;
    if (!asked) return;
    let live = true;
    api.accountPhotos(asked).then(
      (counts) => live && (found = counts),
      () => {}, // the number is only not shown
    );
    return () => (live = false);
  });

  const press = (id) => (chosen = chosen.includes(id) ? chosen.filter((one) => one !== id) : [...chosen, id]);

  function submit(event) {
    event.preventDefault();
    if (!ready || busy) return;
    onsave({ ...(was && { id: was.id }), name: tidy(name), people: chosen, unsure, ...(password && { password }) });
  }
</script>

<form onsubmit={submit} autocomplete="off">
  <label class="field">
    <span>Name</span>
    <!-- svelte-ignore a11y_autofocus -->
    <input placeholder="Who it is for" maxlength="60" autocomplete="off" autofocus={!was} bind:value={name} />
  </label>

  <fieldset>
    <legend>Photos of</legend>
    <div class="people">
      {#each people as one (one.id)}
        {@const on = chosen.includes(one.id)}
        <button type="button" class:on aria-pressed={on} onclick={() => press(one.id)}>
          {one.name}<span>{count(unsure ? one.all : one.sure)}</span>
        </button>
      {/each}
    </div>
    <label class="check">
      <input type="checkbox" bind:checked={unsure} />
      <span>
        Include matches that are less sure{found && found.all > found.sure ? `, ${count(found.all - found.sure)} more` : ""}
        <small>Some of these can be photos of somebody else.</small>
      </span>
    </label>
    <p aria-live="polite">
      {#if !chosen.length}
        Choose one or more people. A photo is shown if any of them is in it.
      {:else if found}
        They will see {photos(unsure ? found.all : found.sure)}.
        <a href="/?person={list}" target="_blank" rel="noopener">Look through them</a>
      {:else}
        &nbsp;
      {/if}
    </p>
  </fieldset>

  <label class="field">
    <span>{was ? "New password" : "Password"}</span>
    <span class="with">
      <input
        class="mono"
        name="account-password"
        placeholder={was ? "Leave empty to keep the one they have" : ""}
        maxlength="1024"
        autocomplete="off"
        autocapitalize="none"
        spellcheck="false"
        aria-describedby="long"
        bind:value={password}
      />
      <button type="button" onclick={() => (password = suggest())}>Suggest</button>
    </span>
  </label>
  <p id="long" class:failed={short}>
    At least {shortest} characters{was && password ? ". It signs them out everywhere, until they use the new one" : ""}.
  </p>

  {#if failed}<p class="failed" role="alert">{failed}</p>{/if}
  <div class="row">
    <button class="go" disabled={!ready || busy}>{busy ? "Saving…" : was ? "Save" : "Create account"}</button>
    <button type="button" onclick={oncancel}>Cancel</button>
  </div>
</form>

<style>
  form {
    padding: var(--s-5) 0 var(--s-6);
  }

  .field {
    display: block;
    max-width: 440px;
  }

  .field > span:first-child,
  legend {
    display: block;
    margin-bottom: var(--s-2);
    padding: 0;
    font-weight: 600;
  }

  /* 16px or more, or an iPhone zooms the page in when it is tapped. */
  .field input {
    width: 100%;
    min-width: 0;
    min-height: 40px;
    padding: 0 var(--s-3);
    font-size: 16px;
  }

  .with {
    display: flex;
    gap: var(--s-2);
  }

  .with button {
    flex: none;
    min-height: 40px;
  }

  fieldset {
    margin: var(--s-5) 0;
    padding: 0;
    border: 0;
  }

  .people {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .people button {
    min-height: 36px;
    border-radius: var(--r-pill);
  }

  .people button span {
    font-weight: 400;
    font-variant-numeric: tabular-nums;
    color: var(--text-2);
  }

  .people .on,
  .people .on:hover:not(:disabled) {
    border-color: transparent;
    color: var(--accent-ink);
    background: var(--accent);
  }

  .people .on span {
    color: inherit;
  }

  .check {
    display: flex;
    align-items: flex-start;
    gap: var(--s-2);
    width: fit-content;
    margin-top: var(--s-4);
    line-height: 1.4;
  }

  .check input {
    flex: none;
    width: 18px;
    height: 18px;
    min-height: 0;
    margin: 0;
    accent-color: var(--accent);
  }

  small {
    display: block;
    font-size: var(--fs-200);
    color: var(--text-2);
  }

  p {
    margin: var(--s-3) 0 0;
    line-height: 1.5;
    color: var(--text-2);
  }

  #long {
    margin-top: var(--s-2);
  }

  a {
    color: var(--accent);
  }

  p.failed {
    color: var(--error);
  }

  .row {
    display: flex;
    gap: var(--s-2);
    margin-top: var(--s-5);
  }

  .row button {
    min-height: 40px;
    padding: 0 var(--s-4);
  }

  .go,
  .go:hover:not(:disabled) {
    border-color: transparent;
    color: var(--accent-ink);
    background: var(--accent);
  }
</style>
