export interface ReleaseNote {
  version: string;
  date: string;
  added?: string[];
  changed?: string[];
  fixed?: string[];
  deleted?: string[];
}

export const releases: ReleaseNote[] = [
  {
    version: "0.2.0",
    date: "2026-12-15",
    added: [
      "Mini todo list on the Timer page.",
      "Option to keep the screen awake while the timer is running.",
      "Launch Pomint at system startup from Settings.",
      "Show/hide sidebar button on the Timer page.",
      "Loading states when opening the app and pages.",
    ],
    changed: [
      "Removed the sidebar collapse/expand button; the sidebar now stays in compact icon mode.",
    ],
  },
  {
    version: "0.1.0",
    date: "2026-11-27",
    added: [
      "Work, short break and long break sessions with Start/Pause, Skip and Reset controls.",
      "Three timer styles: Default, Digital and Split.",
      "Configurable session durations, long break interval and auto-start options.",
      "Settings and session progress are saved and restored after a restart.",
      "Desktop notifications with a separate alarm switch and volume control.",
      "Minimize to the system tray with status and controls in the tray menu.",
      "Light and dark themes.",
    ],
  },
];
