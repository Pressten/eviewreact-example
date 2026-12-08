import { Breadcrumb, Badge, Dropdown, message } from "antd";
import { Icon } from "../../../public/shared/icon.jsx";
import { useApp } from "../../context.jsx";
import "./index.css";

// 顶部栏 — 面包屑（左）+ 主题切换 / 消息通知 / 用户菜单（右）
export default function HeaderBar() {
  const { isDark, toggleDark } = useApp();

  const userMenuItems = [
    { key: "profile", icon: <Icon name="user-round" size="0.875rem" />, label: "个人设置" },
    { type: "divider" },
    { key: "logout", icon: <Icon name="log-out" size="0.875rem" />, label: "退出登录" },
  ];

  const handleUserMenuClick = ({ key }) => {
    if (key === "profile") message.info("打开个人设置（原型演示）");
    if (key === "logout") message.info("退出登录（原型演示）");
  };

  return (
    <header className="header-bar">
      <div className="header-left">
        <Breadcrumb items={[{ title: "首页" }, { title: "网络设备" }, { title: "管理控制台" }]} />
      </div>
      <div className="header-right">
        <span
          className="header-icon-btn"
          title={isDark ? "切换到亮色模式" : "切换到暗色模式"}
          onClick={toggleDark}
        >
          <Icon name={isDark ? "sun" : "moon"} size="1rem" />
        </span>
        <Badge count={7} overflowCount={99}>
          <span className="header-icon-btn" title="消息通知">
            <Icon name="bell" size="1rem" />
          </span>
        </Badge>
        <Dropdown
          menu={{ items: userMenuItems, onClick: handleUserMenuClick }}
          trigger={["click"]}
          placement="bottomRight"
        >
          <span className="header-user">
            <Icon name="user-round" size="1.25rem" />
            <span className="header-user-name">管理员</span>
            <Icon name="chevron-down" size="0.875rem" className="header-user-arrow" />
          </span>
        </Dropdown>
      </div>
    </header>
  );
}
