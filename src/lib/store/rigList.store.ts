import { writable, derived, type Readable } from "svelte/store";
import { type IRig } from "#lib/models/rig.model.ts";

export interface IRigListState {
  rigs: Record<string, IRig>;
}

export interface IRigListStore extends Readable<IRigListState> {
  setRigs: (rigs: IRigListState["rigs"]) => void;
  addOrUpdateRig: (id: string, rig: IRig) => void;
  removeRig: (id: string) => void;
  nbrRigs: Readable<number>;
}

export function createRigListStore(): IRigListStore {
  const { subscribe, update } = writable<IRigListState>({
    rigs: {},
  });

  const nbrRigs = derived(
    { subscribe },
    ($state) => Object.keys($state.rigs).length,
  );

  return {
    subscribe,
    nbrRigs,
    setRigs: (rigs) => update((state) => ({ ...state, rigs })),

    addOrUpdateRig: (id, rig) =>
      update((state) => ({
        ...state,
        rigs: { ...state.rigs, [id]: rig },
      })),

    removeRig: (id) =>
      update((state) => {
        const remainingRigs = { ...state.rigs };
        delete remainingRigs[id];
        return { ...state, rigs: remainingRigs };
      }),
  };
}

export const rigListStore = createRigListStore();
