// 价格展示：¥ + 千分位整数 + 后缀
export default function PriceDisplay({ value, suffix = "起", size = "md" }) {
  return (
    <span className={`price-display price-display-${size}`}>
      <span className="price-display-cur">¥</span>
      <span className="price-display-int">{Number(value).toLocaleString("zh-CN")}</span>
      {suffix && <span className="price-display-suffix">{suffix}</span>}
    </span>
  );
}
