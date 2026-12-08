import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { Button, Tag, message } from "antd";
import { Icon } from "../../../public/shared/icon.jsx";
import SectionHead from "../../components/section-head/index.jsx";
import { COUPONS, SECKILL } from "../../mock/promos.js";
import { formatCnDate } from "../../utils/format.js";
import "./index.css";

// 秒杀倒计时（目标：今晚 20:00）
function useCountdown() {
  const [now, setNow] = useState(() => dayjs());
  useEffect(() => {
    const timer = setInterval(() => setNow(dayjs()), 1000);
    return () => clearInterval(timer);
  }, []);
  let target = dayjs().hour(20).minute(0).second(0);
  if (now.isAfter(target)) target = target.add(1, "day");
  const diff = Math.max(0, target.diff(now, "second"));
  const pad = (n) => String(n).padStart(2, "0");
  return {
    h: pad(Math.floor(diff / 3600)),
    m: pad(Math.floor((diff % 3600) / 60)),
    s: pad(diff % 60),
  };
}

export default function PromoStrip() {
  const { h, m, s } = useCountdown();
  const [received, setReceived] = useState([]);

  const receive = (c) => {
    if (received.includes(c.id)) return;
    setReceived((r) => [...r, c.id]);
    message.success(`${c.amount} 元优惠券领取成功，已放入你的卡包`);
  };

  return (
    <section className="ps-section">
      <SectionHead
        icon="badge-percent"
        title="出行季 · 优惠专场"
        subtitle="12月会员日，先领券再出发，全场可叠加会员折扣"
        action={{ label: "领券中心", onClick: () => message.info("领券中心共 12 张可领优惠券") }}
      />
      <div className="ps-grid">
        <div className="ps-seckill">
          <div className="ps-seckill-tag">限时秒杀</div>
          <h3 className="ps-seckill-title">{SECKILL.title}</h3>
          <p className="ps-seckill-subtitle">{SECKILL.subtitle}</p>
          <div className="ps-seckill-count">
            <span className="ps-seckill-tip">{SECKILL.startTip}</span>
            <span className="ps-digit">{h}</span>
            <span className="ps-colon">:</span>
            <span className="ps-digit">{m}</span>
            <span className="ps-colon">:</span>
            <span className="ps-digit">{s}</span>
          </div>
          <Button
            className="ps-seckill-btn"
            icon={<Icon name="zap" size="0.875rem" />}
            onClick={() => message.success("已加入抢购队列，开抢前 5 分钟提醒你")}
          >
            立即预约抢购
          </Button>
        </div>
        {COUPONS.map((c) => {
          const got = received.includes(c.id);
          return (
            <div className="ps-coupon" key={c.id}>
              <div className="ps-coupon-amount">
                <span className="ps-coupon-cur">¥</span>
                <span className="ps-coupon-num">{c.amount}</span>
              </div>
              <div className="ps-coupon-info">
                <div className="ps-coupon-scope">{c.scope}</div>
                <div className="ps-coupon-desc">{c.desc}</div>
                <div className="ps-coupon-meta">
                  <span>{c.threshold > 0 ? `满 ${c.threshold} 元可用` : "无门槛"} · 有效期至 {formatCnDate(c.validUntil)}</span>
                  {got ? (
                    <span className="ps-coupon-received">
                      <Icon name="circle-check" size="0.75rem" />已领取
                    </span>
                  ) : (
                    <a className="ps-coupon-link" onClick={() => receive(c)}>立即领取</a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="ps-notice">
        <Icon name="info" size="0.875rem" className="ps-notice-icon" />
        <span>优惠券自领取之日起 7 天内有效，机票退改类产品不参与抵扣；秒杀库存有限，先到先得。</span>
        <Tag color="orange">活动最终解释权归平台所有</Tag>
      </div>
    </section>
  );
}
