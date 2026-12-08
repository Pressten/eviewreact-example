import { useState } from "react";
import { Badge, Input } from "antd";
import { Icon } from "../../../public/shared/icon.jsx";
import { useApp } from "../../context.jsx";
import "./index.css";

const NAV_ITEMS = [
  { key: "home", label: "首页" },
  { key: "flight", label: "机票" },
  { key: "hotel", label: "酒店" },
  { key: "ticket", label: "门票" },
  { key: "route", label: "度假线路" },
  { key: "cruise", label: "邮轮" },
];

// 顶部导航（自写原生 nav，选中项品牌色 + 2px 下划线）
export default function HeaderBar() {
  const { isDark, toggleDark } = useApp();
  const [active, setActive] = useState("home");
  const [keyword, setKeyword] = useState("");

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="site-brand" onClick={() => setActive("home")}>
          <span className="site-brand-logo">
            <Icon name="plane-takeoff" size="1.25rem" color="#FFFFFF" />
          </span>
          <span className="site-brand-name">趣途旅行</span>
        </a>
        <nav className="site-nav">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.key}
              className={`site-nav-item${active === item.key ? " active" : ""}`}
              onClick={() => setActive(item.key)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="site-header-tools">
          <Input
            className="site-search"
            placeholder="搜索目的地 / 酒店 / 景点"
            allowClear
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            suffix={<Icon name="search" size="0.875rem" className="site-search-icon" />}
          />
          <Icon
            name={isDark ? "sun" : "moon"}
            size="1.25rem"
            className="header-tool-icon"
            title="切换深浅模式"
            onClick={toggleDark}
          />
          <span className="header-bell">
            <Badge dot>
              <Icon name="bell" size="1.25rem" className="header-tool-icon" title="行程通知" />
            </Badge>
          </span>
          <div className="header-user">
            <img className="header-user-avatar" src="./public/uploads/user.png" alt="用户头像" />
            <span className="header-user-name">旅行家·阿程</span>
          </div>
        </div>
      </div>
    </header>
  );
}
