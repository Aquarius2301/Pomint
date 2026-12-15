/**
 * DisplayMode represents the two possible display modes for the application: dark mode and light mode.
 */
export type DisplayMode = "dark" | "light";

export interface LayoutStore {
  /**
   * Whether the application is in dark mode or light mode.
   */
  displayMode: DisplayMode;

  /**
   * Toggles the theme of the application between dark and light mode.
   * This function updates the `displayMode` state in the store.
   */
  changeMode: () => void;

  sidebarHidden: boolean;

  toggleSidebarHidden: () => void;
}
