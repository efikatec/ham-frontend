<script lang="ts">
  import favicon from "#lib/assets/favicon.svg";
  import type { LayoutProps } from "./$types";
  import { fetchRigList$ } from "#lib/store/connection.ts";
  import { rigListStore } from "#lib/store/rigList.store.ts";

  let { children }: LayoutProps = $props();
  const rigList$ = fetchRigList$().then((rigs) => rigListStore.setRigs(rigs));
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

{#await rigList$}
  <p>Loading rigs...</p>
{:then}
  {@render children()}
{:catch error}
  <div class="error-banner">Could not load rigs: {error.message}</div>
{/await}

<style>
  .error-banner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.875rem 1.25rem;
    margin: 1rem;
    background-color: #fef2f2;
    border: 1px solid #fecaca;
    border-left: 4px solid #dc2626;
    border-radius: 6px;
    color: #991b1b;
    font-size: 0.9375rem;
    font-weight: 500;
    line-height: 1.4;
  }

  /* Optional: if you add a retry or dismiss button inside the banner */
  /* .error-banner button {
    background: transparent;
    border: 1px solid #fca5a5;
    color: #991b1b;
    padding: 0.25rem 0.625rem;
    border-radius: 4px;
    font-size: 0.8125rem;
    cursor: pointer;
    white-space: nowrap;
  }

  .error-banner button:hover {
    background-color: #fee2e2;
  } */
</style>
