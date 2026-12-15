import { useEffect } from "react";
import { setLaunchOnStartup } from "@/api";
import { useSettingsStore } from "@/stores";

export const useAutoStart = () => {
  const launchOnStartup = useSettingsStore(
    (state) => state.settings.launchOnStartup,
  );

  useEffect(() => {
    void setLaunchOnStartup(launchOnStartup).catch((error: unknown) => {
      console.error("[autostart] failed to update startup setting:", error);
    });
  }, [launchOnStartup]);
};
