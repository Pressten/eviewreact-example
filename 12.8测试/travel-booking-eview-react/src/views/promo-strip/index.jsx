import { useEffect, useState } from "react";
import { IconPlusIcPublicCheckmark, IconPlusIcPublicFlash, IconPlusIcPublicGift, IconPlusIcPublicInfo } from '@hui/icon-plus';
import dayjs from "dayjs";
import Button from "@nce/eview-react/Button";
import DivMessage from "@nce/eview-react/DivMessage";
import Tag from "@/shared/Tag";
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

export default function PromoStrip() {
  const { h, m, s } = useCountdown();
  const [received, setReceived] = useState([]);
  const [notify, noticeNode] = useNotice();

  const receive = (c) => {
    if (received.includes(c.id)) return;
    setReceived((r) => [...r, c.id]);
    notify("success", `${c.amount} 元优惠券领取成功，已放入你的卡包`);
  };

  return (
    <section className="ps-section">
      {noticeNode}
      <SectionHead
        icon={<IconPlusIcPublicGift iconSize="1.25rem" iconColor={['currentcolor']} />}
        title="出行季 · 优惠专场"
        subtitle="12月会员日，先领券再出发，全场可叠加会员折扣"
        action={{ label: "领券中心", onClick: () => notify("default", "领券中心共 12 张可领优惠券") }}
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
            leftIcon={<IconPlusIcPublicFlash iconSize="0.875rem" iconColor={['currentcolor']} />}
            text="立即预约抢购"
            onClick={() => notify("success", "已加入抢购队列，开抢前 5 分钟提醒你")}
          />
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
                      <IconPlusIcPublicCheckmark iconSize="0.75rem" iconColor={['currentcolor']} />已领取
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
        <IconPlusIcPublicInfo iconSize="0.875rem" iconColor={['currentcolor']} className="ps-notice-icon" />
        <span>优惠券自领取之日起 7 天内有效，机票退改类产品不参与抵扣；秒杀库存有限，先到先得。</span>
        <Tag color="orange">活动最终解释权归平台所有</Tag>
      </div>
    </section>
  );
}
