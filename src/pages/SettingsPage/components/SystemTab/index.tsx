import { SwitchOption } from "@/components/SwitchOption";
import { useSettingsStore } from "@/stores";
import { Alert, Divider, Flex } from "antd";

interface SystemTabProps {
  isPortable: boolean;
}

export function SystemTab({ isPortable }: SystemTabProps) {
  const { enabledTray, launchOnStartup } = useSettingsStore(
    (state) => state.settings,
  );

  const { updateSettings } = useSettingsStore();

  return (
    <Flex vertical gap={16}>
      <Divider orientation="horizontal" plain titlePlacement="left">
        System tray
      </Divider>
      <SwitchOption
        label="Minimize to system tray when closing"
        checked={enabledTray}
        onChange={(value) => updateSettings({ enabledTray: value })}
      />
      <Divider orientation="horizontal" plain titlePlacement="left">
        Startup
      </Divider>
      <SwitchOption
        label="Launch at startup"
        checked={launchOnStartup}
        onChange={(value) => updateSettings({ launchOnStartup: value })}
      />
      {isPortable && (
        <Alert
          type="warning"
          showIcon
          title="Portable version"
          description="If you move or rename Pomint.exe, automatic startup is paused until you open it once from the new location."
        />
      )}
    </Flex>
  );
}
