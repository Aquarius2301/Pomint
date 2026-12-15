import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { LayoutStore } from "./types";

const LAYOUT_STORE_KEY = "pomint-layout-store";
const LEGACY_THEME_STORE_KEY = "pomint-theme-store";

function migrateLegacyThemeStore() {
  if (typeof localStorage === "undefined") return;

  try {
    const legacyValue = localStorage.getItem(LEGACY_THEME_STORE_KEY);
    if (!legacyValue) return;

    const parsed = JSON.parse(legacyValue);
    if (!parsed?.state) return;

    if (!localStorage.getItem(LAYOUT_STORE_KEY)) {
      localStorage.setItem(LAYOUT_STORE_KEY, legacyValue);
    }
    localStorage.removeItem(LEGACY_THEME_STORE_KEY);
  } catch {
    return;
  }
}

migrateLegacyThemeStore();

export const useLayoutStore = create<LayoutStore>()(
  persist(
    (set) => ({
      displayMode: "light",
      changeMode: () => {
        set((state) => ({
          displayMode: state.displayMode === "dark" ? "light" : "dark",
        }));
      },
      sidebarHidden: false,
      toggleSidebarHidden: () => {
        set((state) => ({ sidebarHidden: !state.sidebarHidden }));
      },
    }),
    {
      name: LAYOUT_STORE_KEY,
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
