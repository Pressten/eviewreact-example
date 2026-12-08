import { Menu } from "antd";
import { Icon } from "../../../public/shared/icon.jsx";
import { NAV_MENU } from "../../constants/index.js";
import "./index.css";

// 左侧垂直导航 — 菜单数据由 NAV_MENU 常量驱动（key / label / icon）
export default function SideMenu({ activeKey, onSelect }) {
  return (
    <aside className="side-menu">
      <div className="side-menu-brand">
        <Icon name="router" size="1.25rem" className="side-menu-brand-icon" />
        <span className="side-menu-brand-title">网络设备管理</span>
      </div>
      <Menu
        mode="inline"
        selectedKeys={[activeKey]}
        onClick={({ key }) => onSelect(key)}
        items={NAV_MENU.map((item) => ({
          key: item.key,
          icon: <Icon name={item.icon} size="1rem" />,
          label: item.label,
        }))}
      />
    </aside>
  );
}
