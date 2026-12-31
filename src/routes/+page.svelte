<script lang="ts">
  //  import { onMount } from "svelte";
  import { rigListStore } from "#lib/store/rigList.store.ts";

  // const rigs = $derived($rigListStore.rigs);
  const { nbrRigs } = rigListStore;

  // onMount(() => {
  //   const unsubscribe = rigListStore.subscribe(() => {});
  //   return unsubscribe;
  // });

  // // eslint-disable-next-line svelte/no-inspect
  // $inspect(rigs).with(console.log);

  // const hostname = window.location.hostname;
  // const protocol = window.location.protocol;
  // const port = window.location.port;
  // console.log(hostname);
  // console.log(protocol);
  // console.log(port);
</script>

<span> {$nbrRigs} </span>

<style>
  span {
    background-color: black;
    color: white;
  }
</style>
