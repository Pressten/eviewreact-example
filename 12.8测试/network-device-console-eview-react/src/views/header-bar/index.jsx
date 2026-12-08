import { useState } from "react";
import Crumbs from "@/shared/Crumbs";
import Badge from "@nce/eview-react/Badge";
import DropDown from "@nce/eview-react/DropDown";
import DivMessage from "@nce/eview-react/DivMessage";
import { IconPlusIcCarUser, IconPlusIcIctLogOut, IconPlusIcPublicBellClock, IconPlusIcPublicChevronDown, IconPlusIcPublicMoon, IconPlusIcPublicSun } from '@hui/icon-plus';
import { useApp } from "../../context.jsx";
import "./index.css";

// 顶部栏 — 面包屑（左）+ 主题切换 / 消息通知 / 用户菜单（右）
export default function HeaderBar() {
  const { isDark, toggleDark } = useApp();
  const [notice, setNotice] = useState(null);
  const notify = (type, text) => setNotice({ type, text, key: Date.now() });

  // antd menu.items → DropDown data（key→value，label→text）；divider 拍平为 label:true 分割行
  const userMenuData = [
    { value: "profile", text: "个人设置", icon: <IconPlusIcCarUser iconSize="0.875rem" iconColor={['currentcolor']} /> },
    { label: true },
    { value: "logout", text: "退出登录", icon: <IconPlusIcIctLogOut iconSize="0.875rem" iconColor={['currentcolor']} /> },
  ];

  const handleUserMenuClick = (item) => {
    if (item.value === "profile") notify("default", "打开个人设置（原型演示）");
    if (item.value === "logout") notify("default", "退出登录（原型演示）");
  };

  return (
    <header className="header-bar">
      <div className="header-left">
        <Crumbs data={[{ title: "首页" }, { title: "网络设备" }, { title: "管理控制台" }]} />
      </div>
      <div className="header-right">
        <span
          className="header-icon-btn"
          title={isDark ? "切换到亮色模式" : "切换到暗色模式"}
          onClick={toggleDark}
        >
          {isDark ? <IconPlusIcPublicSun iconSize="1rem" iconColor={['currentcolor']} /> : <IconPlusIcPublicMoon iconSize="1rem" iconColor={['currentcolor']} />}
        </span>
        <Badge content={7} max={99}>
          <span className="header-icon-btn" title="消息通知">
            <IconPlusIcPublicBellClock iconSize="1rem" iconColor={['currentcolor']} />
          </span>
        </Badge>
        <DropDown
          data={userMenuData}
          onItemClick={handleUserMenuClick}
          trigger="click"
          popupDirection="bottom"
          position="right"
          itemStyle={{ width: "8rem" }}
        >
          <span className="header-user">
            <IconPlusIcCarUser iconSize="1.25rem" iconColor={['currentcolor']} />
            <span className="header-user-name">管理员</span>
            <IconPlusIcPublicChevronDown iconSize="0.875rem" iconColor={['currentcolor']} className="header-user-arrow" />
          </span>
        </DropDown>
      </div>
      {notice ? (
        <div
          style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 1050 }}
        >
          <DivMessage
            key={notice.key}
            display
            type={notice.type}
            text={notice.text}
            onClose={() => setNotice(null)}
          />
        </div>
      ) : null}
    </header>
  );
}
