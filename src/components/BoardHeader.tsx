import {
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { Avatar, Button, Dropdown, Layout, Tag, Typography } from "antd";
import type React from "react";
import { useAuth } from "../context/AuthContext";

const { Header } = Layout;
const { Text } = Typography;

interface BoardHeaderProps {
  collapsed: boolean;
  boardName?: string;
  onToggleCollapse: () => void;
  onOpenCreateModal: () => void;
}

const BoardHeader: React.FC<BoardHeaderProps> = ({
  collapsed,
  boardName,
  onToggleCollapse,
  onOpenCreateModal,
}) => {
  const { user, logout } = useAuth();

  const initials = user
    ? user.displayName
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? "")
        .join("") || user.username[0]?.toUpperCase() || "U"
    : "U";

  return (
    <Header
      style={{
        padding: "0 24px 0 8px",
        background: "#ffffff",
        borderBottom: "1px solid #e5e5e5",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        height: 64,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <Button
          type="text"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={onToggleCollapse}
          style={{
            fontSize: 16,
            width: 48,
            height: 48,
            color: "#0a0a0a",
          }}
        />
        {boardName && (
          <Text
            style={{
              fontSize: 14,
              color: "#737373",
              fontWeight: 500,
            }}
          >
            Workspace /{" "}
            <span style={{ color: "#0a0a0a", fontWeight: 600 }}>
              {boardName}
            </span>
          </Text>
        )}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={onOpenCreateModal}>
          Create Board
        </Button>

        {user && (
          <Dropdown
            trigger={["click"]}
            menu={{
              items: [
                {
                  key: "profile",
                  disabled: true,
                  label: (
                    <div style={{ lineHeight: 1.4 }}>
                      <div style={{ fontWeight: 600, color: "#0a0a0a" }}>
                        {user.displayName}
                      </div>
                      <div style={{ fontSize: 12, color: "#737373" }}>
                        @{user.username} · {user.email}
                      </div>
                    </div>
                  ),
                },
                { type: "divider" },
                {
                  key: "logout",
                  icon: <LogoutOutlined />,
                  label: "Sign Out",
                  danger: true,
                },
              ],
              onClick: ({ key }) => {
                if (key === "logout") {
                  void logout();
                }
              },
            }}
          >
            <Button
              type="text"
              style={{
                height: 40,
                padding: "4px 8px",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <Avatar
                size={28}
                style={{
                  backgroundColor: user.avatarColor || "#171717",
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                {initials}
              </Avatar>
              <span style={{ fontWeight: 500, color: "#0a0a0a", fontSize: 13 }}>
                {user.displayName}
              </span>
              <Tag
                style={{
                  margin: 0,
                  fontSize: 11,
                  borderRadius: 999,
                  background: user.role === "SUPER_ADMIN" ? "#0a0a0a" : "#f5f5f5",
                  color: user.role === "SUPER_ADMIN" ? "#ffffff" : "#525252",
                  border: "none",
                }}
              >
                {user.role === "SUPER_ADMIN" ? "Super Admin" : "User"}
              </Tag>
            </Button>
          </Dropdown>
        )}
      </div>
    </Header>
  );
};

export default BoardHeader;
