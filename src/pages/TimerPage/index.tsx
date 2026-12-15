import { EyeInvisibleOutlined, EyeOutlined } from "@ant-design/icons";
import { Button, Flex, Tooltip, Typography, theme } from "antd";
import { useEffect } from "react";
import {
  DefaultTimer,
  DigitalTimer,
  type PomodoroTimerProps,
  SplitTimer,
  TodoSidebar,
} from "./components";
import { type PomodoroProps } from "@/hooks";
import { playClick } from "@/utils/sound";
import { useAppInfoStore, useLayoutStore, useSettingsStore } from "@/stores";

export default function TimerPage(props: PomodoroProps) {
  const {
    mode,
    running,
    remaining,
    cycleCount,
    cycleTarget,
    timerStyle,
    start,
    pause,
    skip,
    reset,
  } = props;

  const { enableSound, soundVolume } = useSettingsStore(
    (state) => state.settings,
  );
  const { sidebarHidden, toggleSidebarHidden } = useLayoutStore();
  const version = useAppInfoStore((state) => state.info.version);
  const { token } = theme.useToken();

  const handleClick = (onClick: () => void) => {
    playClick();

    onClick();
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code !== "Space" || event.repeat) return;
      const target = event.target as HTMLElement | null;
      if (
        target?.isContentEditable ||
        target?.closest("input, textarea, select, button, [role='button']")
      ) {
        return;
      }

      event.preventDefault();
      handleClick(running ? pause : start);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [running, start, pause, enableSound, soundVolume]);

  const renderTimer = () => {
    const props = {
      mode,
      running,
      remaining,
      cycleCount,
      cycleTarget,
      onStart: () => handleClick(start),
      onPause: () => handleClick(pause),
      onSkip: () => handleClick(skip),
      onReset: () => handleClick(reset),
    } as PomodoroTimerProps;

    switch (timerStyle) {
      case "default":
        return <DefaultTimer {...props} />;
      case "digital":
        return <DigitalTimer {...props} />;
      case "split":
        return <SplitTimer {...props} />;
      default:
        return null;
    }
  };

  return (
    <Flex
      justify="center"
      align={timerStyle === "split" ? "stretch" : "center"}
      flex={1}
      style={{
        minHeight: "100%",
        height: "100%",
        width: "100%",
        position: "relative",
      }}
    >
      {renderTimer()}

      <TodoSidebar />

      <Typography.Text
        type="secondary"
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          fontSize: 12,
          lineHeight: 1,
          userSelect: "none",
        }}
      >
        {version}
      </Typography.Text>

      <Tooltip title={sidebarHidden ? "Show sidebar" : "Hide sidebar"}>
        <Button
          type="text"
          shape="circle"
          aria-label={sidebarHidden ? "Show sidebar" : "Hide sidebar"}
          icon={sidebarHidden ? <EyeOutlined /> : <EyeInvisibleOutlined />}
          onClick={() => handleClick(toggleSidebarHidden)}
          style={{
            position: "fixed",
            right: 24,
            bottom: 24,
            zIndex: 10,
            width: 40,
            height: 40,
            fontSize: 18,
            background: token.colorBgContainer,
            boxShadow: token.boxShadowSecondary,
          }}
        />
      </Tooltip>
    </Flex>
  );
}
