import Accordion from "@/shared/Accordion";
import { IconPlusIcIctLteLogicalRouter } from '@hui/icon-plus';
import { NAV_MENU } from "../../constants/index.jsx";
import "./index.css";

// 左侧垂直导航 — 菜单数据由 NAV_MENU 常量驱动（value / title / icon）
// antd Menu mode="inline" 单层平铺 → Accordion：key→value、label→title；固定导航形态
export default function SideMenu({ activeKey, onSelect }) {
  const menuData = NAV_MENU.map((item) => ({
    value: item.key,
    title: item.label,
    icon: item.icon,
  }));

  return (
    <aside className="side-menu">
      <div className="side-menu-brand">
        <IconPlusIcIctLteLogicalRouter iconSize="1.25rem" iconColor={['currentcolor']} className="side-menu-brand-icon" />
        <span className="side-menu-brand-title">网络设备管理</span>
      </div>
      <Accordion
        data={menuData}
        selectedValue={activeKey}
        onClick={(node) => node?.value && onSelect(node.value)}
        hideTitleBar
        enableExpand={false}
        hideIcons={true}
      />
    </aside>
  );
}
