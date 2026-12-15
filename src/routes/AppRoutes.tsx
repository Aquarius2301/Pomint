import { AppLayout } from "@/layouts";
import { TimerPage, AboutPage, ChangelogPage, SettingsPage } from "@/pages";
import {
  useAutoStart,
  useKeepScreenAwake,
  usePomodoro,
  useSystemTray,
  type PomodoroProps,
} from "@/hooks";
import { type ReactNode, Suspense, useState } from "react";
import { PageLoading } from "@/components";

export type PageKey = "timer" | "settings" | "about" | "changelog";

function renderPage(page: PageKey, pomodoro: PomodoroProps): ReactNode {
  switch (page) {
    case "timer":
      return <TimerPage {...pomodoro} />;
    case "about":
      return <AboutPage />;
    case "changelog":
      return <ChangelogPage />;
    case "settings":
      return <SettingsPage />;
    default:
      return null;
  }
}

export default function AppRoutes() {
  const [activePage, setActivePage] = useState<PageKey>("timer");
  const pomodoro = usePomodoro();

  useSystemTray(pomodoro);
  useAutoStart();
  useKeepScreenAwake(pomodoro.running);

  return (
    <AppLayout activePage={activePage} onNavigate={setActivePage}>
      <Suspense fallback={<PageLoading />}>
        {renderPage(activePage, pomodoro)}
      </Suspense>
    </AppLayout>
  );
}
