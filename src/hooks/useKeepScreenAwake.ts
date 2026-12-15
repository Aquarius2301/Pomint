import { useEffect } from "react";
import { setKeepScreenAwake } from "@/api";
import { useSettingsStore } from "@/stores";

export const useKeepScreenAwake = (running: boolean) => {
  const keepScreenAwakeDuringTimer = useSettingsStore(
    (state) => state.settings.keepScreenAwakeDuringTimer,
  );

  useEffect(() => {
    const shouldKeepAwake = keepScreenAwakeDuringTimer && running;

    void setKeepScreenAwake(shouldKeepAwake).catch((error: unknown) => {
      console.error("[screen-awake] failed to update screen awake state:", error);
    });

    return () => {
      if (shouldKeepAwake) {
        void setKeepScreenAwake(false).catch((error: unknown) => {
          console.error("[screen-awake] failed to release screen awake state:", error);
        });
      }
    };
  }, [keepScreenAwakeDuringTimer, running]);
};
