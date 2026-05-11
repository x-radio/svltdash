// src/lib/stores/uiStore.ts
import { writable } from 'svelte/store';

type ExtraMenuItem = {
  id: number;
  title: string;
};

type UiState = {
  extraMenuItems: ExtraMenuItem[];
  cycleIndex: number; // 0,1,2
};

function createUiStore() {
  const { subscribe, update } = writable<UiState>({
    extraMenuItems: [],
    cycleIndex: 0
  });

  let nextId = 1;

  /** Добавляет/удаляет пункты по циклу: 1 пункт -> 2 пункта -> 0 пунктов -> снова 1... */
  function addMenuItemCycled(title: string) {
    update((state) => {
      const idx = state.cycleIndex % 3;

      if (idx === 0) {
        // 0 -> 1 пункт (старые удаляем, добавляем один новый)
        return {
          extraMenuItems: [{ id: nextId++, title }],
          cycleIndex: 1
        };
      }

      if (idx === 1) {
        // 1 -> 2 пункта (добавляем ещё один)
        return {
          extraMenuItems: [
            ...state.extraMenuItems,
            { id: nextId++, title }
          ],
          cycleIndex: 2
        };
      }

      // 2 -> 0 пунктов (очистка)
      return {
        extraMenuItems: [],
        cycleIndex: 0
      };
    });
  }

  return {
    subscribe,
    addMenuItemCycled
  };
}

export const uiStore = createUiStore();