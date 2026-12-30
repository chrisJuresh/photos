<script>
  // Where somebody is signed in, each of which can be signed out from here.
  import { ago } from "./accounts.js";

  let { devices, busy = false, onend, onendall } = $props();

  const now = Date.now() / 1000;
  const others = $derived(devices.filter((one) => !one.here));
  const listed = $derived([...devices.filter((one) => one.here), ...others]);
  const day = (seconds) => new Date(seconds * 1000).toLocaleDateString("en-GB", { day: "numeric", month: "long" });
</script>

{#if devices.length}
  <ul>
    {#each listed as one (one.id)}
      <li>
        <span>
          {one.device || "Unknown device"}
          <small>{one.here ? "This device" : `Last used ${ago(one.used, now)}`} · signed in {day(one.started)}</small>
        </span>
        {#if !one.here}
          <button disabled={busy} aria-label="Sign out {one.device || "the unknown device"}" onclick={() => onend(one)}>Sign out</button>
        {/if}
      </li>
    {/each}
  </ul>
  {#if others.length > 1}
    <button class="all" disabled={busy} onclick={onendall}>
      {others.length < devices.length ? "Sign out all other devices" : "Sign out everywhere"}
    </button>
  {/if}
{:else}
  <p>Not signed in anywhere.</p>
{/if}

<style>
  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: flex;
    align-items: center;
    gap: var(--s-3);
    padding: var(--s-2) 0;
  }

  li span {
    flex: 1;
    min-width: 0;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }

  small {
    display: block;
    font-size: var(--fs-200);
    color: var(--text-2);
  }

  .all {
    margin-top: var(--s-2);
  }

  p {
    margin: 0;
    font-size: var(--fs-200);
    color: var(--text-2);
  }
</style>
