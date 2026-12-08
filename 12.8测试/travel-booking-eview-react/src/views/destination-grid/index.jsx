import { useState } from "react";
import { IconPlusIcPublicHeart, IconPlusIcPublicMappinOnMap, IconPlusIcPublicStar } from '@hui/icon-plus';
import DivMessage from "@nce/eview-react/DivMessage";
import Tag from "@/shared/Tag";
import SectionHead from "../../components/section-head/index.jsx";
import PriceDisplay from "../../components/price-display/index.jsx";
import { DESTINATIONS } from "../../mock/destinations.jsx";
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

// 热门目的地精选（8 个）
export default function DestinationGrid() {
  const [liked, setLiked] = useState([]);
  const [notify, noticeNode] = useNotice();

  const toggleLike = (d) => {
    const next = liked.includes(d.id) ? liked.filter((id) => id !== d.id) : [...liked, d.id];
    setLiked(next);
    notify("success", next.includes(d.id) ? `已收藏「${d.name}」的目的地灵感清单` : `已取消收藏「${d.name}」`);
  };

  return (
    <section className="dst-section">
      {noticeNode}
      <SectionHead
        icon={<IconPlusIcPublicMappinOnMap iconSize="1.25rem" iconColor={['currentcolor']} />}
        title="热门目的地精选"
        subtitle="本月搜索热度最高的 8 个目的地，覆盖海岛、冰雪、古都与美食"
        action={{ label: "查看全部目的地", onClick: () => notify("default", "目的地大全共覆盖 286 个城市") }}
      />
      <div className="dst-grid">
        {DESTINATIONS.map((d) => {
          const isLiked = liked.includes(d.id);
          return (
            <div className="dst-card" key={d.id}>
              <div className="dst-cover" style={{ background: `linear-gradient(135deg, ${d.gradient[0]}, ${d.gradient[1]})` }}>
                <span className="dst-heat"><Tag color="volcano">热度 TOP{d.heatRank}</Tag></span>
                {d.icon}
                <div>
                  <div className="dst-cover-name">{d.name}</div>
                  <div className="dst-cover-province">{d.province}</div>
                </div>
              </div>
              <div className="dst-body">
                <div className="dst-tags">
                  {d.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                </div>
                <p className="dst-desc">{d.desc}</p>
                <div className="dst-rating">
                  <IconPlusIcPublicStar iconSize="0.875rem" iconColor={['currentcolor']} className="dst-rating-icon" />
                  <span>{d.rating}% 好评</span>
                  <span className="dst-sales">月售 {d.sales.toLocaleString("zh-CN")}</span>
                </div>
                <div className="dst-foot">
                  <PriceDisplay value={d.price} suffix="起" />
                  <IconPlusIcPublicHeart iconSize="1.25rem" iconColor={['currentcolor']} className={`dst-like${isLiked ? " liked" : ""}`} title={isLiked ? "取消收藏" : "收藏目的地"} onClick={() => toggleLike(d)} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
