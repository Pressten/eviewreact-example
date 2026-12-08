import "./index.css";

// 通用表单字段骨架（纯 H5：label + 控件 + 校验文案，不使用 antd Form/Form.Item）
// - required 星号绝对定位悬挂在标签左侧，垂直居中，不占排版空间
// - 校验文案绝对定位在控件正下方，显示/隐藏不改变布局高度
export default function FormField({ label, required, error, htmlFor, className = "", children }) {
  return (
    <div className={`form-field ${className}`.trim()}>
      <label className={`form-field-label${required ? " required" : ""}`} htmlFor={htmlFor}>
        {label}
      </label>
      <div className="form-field-control">
        {children}
        {error ? <div className="form-field-error">{error}</div> : null}
      </div>
    </div>
  );
}
