import { useState } from "react";
import DivMessage from "@nce/eview-react/DivMessage";
import Tag from "@/shared/Tag";
import { IconPlusIcPublicClock, IconPlusIcPublicGift, IconPlusIcPublicStar } from '@hui/icon-plus';
import SectionHead from "../../components/section-head/index.jsx";
import PriceDisplay from "../../components/price-display/index.jsx";
import { HOTELS } from "../../mock/hotels.jsx";
import { TICKETS } from "../../mock/tickets.jsx";
import { HOTEL_LEVEL_COLOR } from "../../constants/index.js";
import { formatCount } from "../../utils/format.js";
import "./index.css";

// message.xxx() 命令式提示的渲染式替代：eview DivMessage 无命令式 API，
// 外层 fixed 居中复刻 antd message 顶部浮层（DivMessage 不脱离文档流，定位由包裹元素承接）
function useNotice() {
  const [notice, setNotice] = useState(null);
  const notify = (type, text) => setNotice({ type, text, key: Date.now() });
  const noticeNode = notice ? (
    <div style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 1050 }}>
      <DivMessage key={notice.key} display type={notice.type} text={notice.text} onClose={() => setNotice(null)} />
    </div>
  ) : null;
  return [notify, noticeNode];
}

// 酒店特惠 + 门票精选（双栏）
export default function DealsPanel() {
  const [notify, noticeNode] = useNotice();
  return (
    <section className="dp-section">
      {noticeNode}
      <SectionHead
        icon={<IconPlusIcPublicGift iconSize="1.25rem" iconColor={['currentcolor']} />}
        title="本周特惠直降"
        subtitle="酒店套餐与景区门票限时直降，会员再享 95 折叠加优惠"
      />
      <div className="dp-grid">
        <div className="dp-card">
          <div className="dp-card-head">
            <h3 className="dp-card-title">酒店特惠</h3>
            <a className="dp-more" onClick={() => notify("default", "酒店专区今日上新 46 家")}>更多酒店</a>
          </div>
          <div className="dp-list">
            {HOTELS.map((h) => (
              <div className="dp-item" key={h.id}>
                <div className="dp-cover" style={{ background: `linear-gradient(135deg, ${h.gradient[0]}, ${h.gradient[1]})` }}>
                  {h.icon}
                </div>
                <div className="dp-main">
                  <div className="dp-name-row">
                    <a className="dp-name" onClick={() => notify("default", `已打开「${h.hotelName}」房型列表`)}>{h.hotelName}</a>
                    <Tag color={HOTEL_LEVEL_COLOR[h.level]}>{h.level}</Tag>
                  </div>
                  <div className="dp-meta">
                    <span className="dp-score"><IconPlusIcPublicStar iconSize="0.75rem" iconColor={['currentcolor']} className="dp-score-icon" />{h.score}</span>
                    <span>{h.comments.toLocaleString("zh-CN")} 条点评</span>
                    <span className="dp-dot">·</span>
                    <span>{h.city} {h.area}</span>
                  </div>
                  <div className="dp-deal"><IconPlusIcPublicGift iconSize="0.75rem" iconColor={['currentcolor']} className="dp-deal-icon" />{h.deal}</div>
                </div>
                <div className="dp-side">
                  <PriceDisplay value={h.price} suffix="/套" size="md" />
                  <span className="dp-price-old">¥{h.originalPrice.toLocaleString("zh-CN")}</span>
                  <a className="dp-book" onClick={() => notify("success", `已加入预订清单：${h.hotelName}`)}>立即预订</a>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="dp-card">
          <div className="dp-card-head">
            <h3 className="dp-card-title">门票精选</h3>
            <a className="dp-more" onClick={() => notify("default", "门票专区共 1,200+ 景区在售")}>更多门票</a>
          </div>
          <div className="dp-list">
            {TICKETS.map((t) => (
              <div className="dp-item" key={t.id}>
                <div className="dp-cover" style={{ background: `linear-gradient(135deg, ${t.gradient[0]}, ${t.gradient[1]})` }}>
                  {t.icon}
                </div>
                <div className="dp-main">
                  <div className="dp-name-row">
                    <a className="dp-name" onClick={() => notify("default", `已打开「${t.scenicName}」购票页`)}>{t.scenicName}</a>
                    <Tag color="cyan">{t.ticketType}</Tag>
                  </div>
                  <div className="dp-meta">
                    <span>{t.city}</span>
                    <span className="dp-dot">·</span>
                    <span>月销 {formatCount(t.monthlySales)}</span>
                  </div>
                  <div className="dp-deal"><IconPlusIcPublicClock iconSize="0.75rem" iconColor={['currentcolor']} className="dp-deal-icon" />{t.useTip}</div>
                </div>
                <div className="dp-side">
                  <PriceDisplay value={t.price} suffix="/人" size="md" />
                  <span className="dp-price-old">¥{t.originalPrice.toLocaleString("zh-CN")}</span>
                  <a className="dp-book" onClick={() => notify("success", `已加入购票清单：${t.scenicName}`)}>立即购买</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
