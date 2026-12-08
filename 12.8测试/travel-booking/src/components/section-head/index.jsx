import { Icon } from "../../../public/shared/icon.jsx";
import "./index.css";

// 区块标题：左侧图标 + 标题/副标题，右侧链接操作
export default function SectionHead({ icon, title, subtitle, action }) {
  return (
    <div className="section-head">
      <div className="section-head-left">
        {icon && (
          <span className="section-head-icon">
            <Icon name={icon} size="1.25rem" />
          </span>
        )}
        <div>
          <h2 className="section-head-title">{title}</h2>
          {subtitle && <p className="section-head-subtitle">{subtitle}</p>}
        </div>
      </div>
      {action && (
        <a className="section-head-action" onClick={action.onClick}>
          {action.label}
          <Icon name="chevron-right" size="0.875rem" />
        </a>
      )}
    </div>
  );
}
