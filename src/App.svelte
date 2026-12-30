<script>
  import SearchBar from "./lib/SearchBar.svelte";
  import GifGrid from "./lib/GifGrid.svelte";
  import Spinner from "./lib/Spinner.svelte";
  import { getCurrentWindow } from "@tauri-apps/api/window";
  import { invoke } from "@tauri-apps/api/core";
  import { listen } from "@tauri-apps/api/event";
  import { check } from "@tauri-apps/plugin-updater";
  import { trending, search } from "./lib/gif-api.js";

  const COPIED_HIDE_DELAY_MS = 400;
  const UP_TO_DATE_HIDE_DELAY_MS = 3000;

  let gifs = $state([]);
  let loading = $state(true);
  let copiedId = $state(null);
  let error = $state(null);
  let latestLoad = 0;
  let copiedTimer;
  let update = $state(null);
  let updateMessage = $state(null);
  let installing = $state(false);
  let upToDateTimer;

  // The API client throws rather than swallowing failures, so the one place
  // that can actually show the user something is here.
  async function load(fetcher) {
    const id = ++latestLoad;
    loading = true;
    error = null;
    try {
      const result = await fetcher();
      if (id === latestLoad) gifs = result;
    } catch (e) {
      if (id !== latestLoad) return;
      console.error(e);
      gifs = [];
      error = "Couldn't reach the GIF service. Check your connection.";
    } finally {
      if (id === latestLoad) loading = false;
    }
  }

  const loadTrending = () => load(() => trending());
  const handleSearch = (query) => load(() => search(query));

  function handleCopied(id) {
    copiedId = id;
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => {
      getCurrentWindow().hide();
      copiedId = null;
    }, COPIED_HIDE_DELAY_MS);
  }

  function handleKeydown(event) {
    if (event.key === "Escape") getCurrentWindow().hide();
  }

  const failureMessage = (e) => `Update failed: ${e?.message ?? e}`;

  async function checkForUpdates(manual) {
    clearTimeout(upToDateTimer);
    try {
      update = await check();
      updateMessage = null;
      if (!update && manual) {
        updateMessage = "You're up to date";
        upToDateTimer = setTimeout(() => (updateMessage = null), UP_TO_DATE_HIDE_DELAY_MS);
      }
    } catch (e) {
      updateMessage = failureMessage(e);
    }
  }

  async function installUpdate() {
    installing = true;
    try {
      await update.downloadAndInstall();
      await invoke("restart");
    } catch (e) {
      updateMessage = failureMessage(e);
      installing = false;
    }
  }

  loadTrending();
  checkForUpdates(false);
  listen("check-updates", () => checkForUpdates(true));
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="container">
  {#if updateMessage}
    <div class="update">{updateMessage}</div>
  {:else if update}
    <div class="update">
      <span>GifBar {update.version} is available</span>
      <button onclick={installUpdate} disabled={installing}>Install & restart</button>
    </div>
  {/if}

  <SearchBar onsearch={handleSearch} />

  {#if loading}
    <Spinner />
  {:else if error}
    <div class="empty error">{error}</div>
  {:else if gifs.length === 0}
    <div class="empty">No GIFs found. Try a different search!</div>
  {:else}
    <GifGrid {gifs} {copiedId} oncopied={handleCopied} />
  {/if}

  <footer class="attribution">Powered by GIPHY & Tenor</footer>
</div>

<style>
  .container {
    display: flex;
    flex-direction: column;
    height: 100vh;
    padding: 8px;
    gap: 8px;
  }

  .empty {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #888;
    font-size: 14px;
  }

  .error {
    color: #ff8a80;
    padding: 0 16px;
    text-align: center;
  }

  .update {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 12px;
    color: #ccc;
    flex-shrink: 0;
  }

  .update button {
    font-size: 12px;
    padding: 2px 8px;
  }

  .attribution {
    text-align: center;
    font-size: 10px;
    color: #666;
    padding: 4px 0;
    flex-shrink: 0;
  }
</style>
