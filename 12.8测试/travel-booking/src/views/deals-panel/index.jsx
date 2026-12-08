import { Tag, message } from "antd";
import { Icon } from "../../../public/shared/icon.jsx";
import SectionHead from "../../components/section-head/index.jsx";
import PriceDisplay from "../../components/price-display/index.jsx";
import { HOTELS } from "../../mock/hotels.js";
import { TICKETS } from "../../mock/tickets.js";
import { HOTEL_LEVEL_COLOR } from "../../constants/index.js";
import { formatCount } from "../../utils/format.js";
import "./index.css";

// 酒店特惠 + 门票精选（双栏）
export default function DealsPanel() {
  return (
    <section className="dp-section">
      <SectionHead
        icon="badge-percent"
        title="本周特惠直降"
        subtitle="酒店套餐与景区门票限时直降，会员再享 95 折叠加优惠"
      />
      <div className="dp-grid">
        <div className="dp-card">
          <div className="dp-card-head">
            <h3 className="dp-card-title">酒店特惠</h3>
            <a className="dp-more" onClick={() => message.info("酒店专区今日上新 46 家")}>更多酒店</a>
          </div>
          <div className="dp-list">
            {HOTELS.map((h) => (
              <div className="dp-item" key={h.id}>
                <div className="dp-cover" style={{ background: `linear-gradient(135deg, ${h.gradient[0]}, ${h.gradient[1]})` }}>
                  <Icon name={h.icon} size="1.5rem" />
                </div>
                <div className="dp-main">
                  <div className="dp-name-row">
                    <a className="dp-name" onClick={() => message.info(`已打开「${h.hotelName}」房型列表`)}>{h.hotelName}</a>
                    <Tag color={HOTEL_LEVEL_COLOR[h.level]}>{h.level}</Tag>
                  </div>
                  <div className="dp-meta">
                    <span className="dp-score"><Icon name="star" size="0.75rem" className="dp-score-icon" />{h.score}</span>
                    <span>{h.comments.toLocaleString("zh-CN")} 条点评</span>
                    <span className="dp-dot">·</span>
                    <span>{h.city} {h.area}</span>
                  </div>
                  <div className="dp-deal"><Icon name="gift" size="0.75rem" className="dp-deal-icon" />{h.deal}</div>
                </div>
                <div className="dp-side">
                  <PriceDisplay value={h.price} suffix="/套" size="md" />
                  <span className="dp-price-old">¥{h.originalPrice.toLocaleString("zh-CN")}</span>
                  <a className="dp-book" onClick={() => message.success(`已加入预订清单：${h.hotelName}`)}>立即预订</a>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="dp-card">
          <div className="dp-card-head">
            <h3 className="dp-card-title">门票精选</h3>
            <a className="dp-more" onClick={() => message.info("门票专区共 1,200+ 景区在售")}>更多门票</a>
          </div>
          <div className="dp-list">
            {TICKETS.map((t) => (
              <div className="dp-item" key={t.id}>
                <div className="dp-cover" style={{ background: `linear-gradient(135deg, ${t.gradient[0]}, ${t.gradient[1]})` }}>
                  <Icon name={t.icon} size="1.5rem" />
                </div>
                <div className="dp-main">
                  <div className="dp-name-row">
                    <a className="dp-name" onClick={() => message.info(`已打开「${t.scenicName}」购票页`)}>{t.scenicName}</a>
                    <Tag color="cyan">{t.ticketType}</Tag>
                  </div>
                  <div className="dp-meta">
                    <span>{t.city}</span>
                    <span className="dp-dot">·</span>
                    <span>月销 {formatCount(t.monthlySales)}</span>
                  </div>
                  <div className="dp-deal"><Icon name="clock" size="0.75rem" className="dp-deal-icon" />{t.useTip}</div>
                </div>
                <div className="dp-side">
                  <PriceDisplay value={t.price} suffix="/人" size="md" />
                  <span className="dp-price-old">¥{t.originalPrice.toLocaleString("zh-CN")}</span>
                  <a className="dp-book" onClick={() => message.success(`已加入购票清单：${t.scenicName}`)}>立即购买</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
