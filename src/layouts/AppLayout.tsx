import type { ReactNode } from "react";
import { Button, Card, Image, Layout, Menu, Tooltip, theme } from "antd";
import type { MenuProps } from "antd";
import {
  ClockCircleOutlined,
  FileTextOutlined,
  InfoCircleOutlined,
  MoonOutlined,
  SettingOutlined,
  SunOutlined,
} from "@ant-design/icons";
import { useAppInfoStore, useLayoutStore } from "@/stores";
import { PageKey } from "@/routes";

const { Sider, Content } = Layout;

const HEADER_HEIGHT = 64;
const COLLAPSED_WIDTH = 50;

const menuItems: MenuProps["items"] = [
  { key: "timer", icon: <ClockCircleOutlined />, label: "Timer" },
  { key: "settings", icon: <SettingOutlined />, label: "Settings" },
  { key: "about", icon: <InfoCircleOutlined />, label: "About" },
  { key: "changelog", icon: <FileTextOutlined />, label: "Changelog" },
];

interface AppLayoutProps {
  activePage: PageKey;
  onNavigate: (page: PageKey) => void;
  children?: ReactNode;
}

export default function AppLayout({
  activePage,
  onNavigate,
  children,
}: AppLayoutProps) {
  const { displayMode, changeMode, sidebarHidden } = useLayoutStore();
  const { appName } = useAppInfoStore((state) => state.info);
  const { token } = theme.useToken();
  const isDark = displayMode === "dark";

  return (
    <Layout style={{ height: "100vh", background: token.colorBgLayout }}>
      {!sidebarHidden && (
        <Sider
          collapsed
          trigger={null}
          width={COLLAPSED_WIDTH}
          collapsedWidth={COLLAPSED_WIDTH}
          theme="light"
          style={{
            height: "100vh",
            background: token.colorBgContainer,
            borderRight: `1px solid ${token.colorBorderSecondary}`,
          }}
          styles={{ body: { display: "flex", flexDirection: "column" } }}
        >
          <div
            style={{
              height: HEADER_HEIGHT,
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              padding: "0 12px",
              borderBottom: `1px solid ${token.colorBorderSecondary}`,
              overflow: "hidden",
            }}
          >
            <Image
              aria-disabled
              src="/icon.png"
              alt={appName}
              preview={false}
              width={44}
              height={44}
              style={{ objectFit: "contain" }}
            />
          </div>

          <Menu
            mode="inline"
            selectedKeys={[activePage]}
            items={menuItems}
            onClick={({ key }) => onNavigate(key as PageKey)}
            style={{
              flex: 1,
              minHeight: 0,
              overflowY: "auto",
              borderInlineEnd: "none",
              background: "transparent",
            }}
          />

          <div
            style={{
              flexShrink: 0,
              padding: 12,
              borderTop: `1px solid ${token.colorBorderSecondary}`,
              display: "flex",
              flexDirection: "column",
              gap: 8,
              alignItems: "center",
            }}
          >
            <Tooltip
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              placement="right"
            >
              <Button
                type="text"
                icon={isDark ? <MoonOutlined /> : <SunOutlined />}
                onClick={changeMode}
                style={{ width: "100%", textAlign: "left" }}
              />
            </Tooltip>
          </div>
        </Sider>
      )}

      <Content
        style={{
          flex: 1,
          minWidth: 0,
          overflowY: "auto",
          padding: 16,
        }}
      >
        <Card
          style={{
            minHeight: "100%",
            display: "flex",
            flexDirection: "column",
          }}
          styles={{
            body: { flex: 1, display: "flex", flexDirection: "column" },
          }}
        >
          {children}
        </Card>
      </Content>
    </Layout>
  );
}
