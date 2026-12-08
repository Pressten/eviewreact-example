import { useState } from "react";
import { Tag, message } from "antd";
import { Icon } from "../../../public/shared/icon.jsx";
import SectionHead from "../../components/section-head/index.jsx";
import PriceDisplay from "../../components/price-display/index.jsx";
import { DESTINATIONS } from "../../mock/destinations.js";
import "./index.css";

// 热门目的地精选（8 个）
export default function DestinationGrid() {
  const [liked, setLiked] = useState([]);

  const toggleLike = (d) => {
    const next = liked.includes(d.id) ? liked.filter((id) => id !== d.id) : [...liked, d.id];
    setLiked(next);
    message.success(next.includes(d.id) ? `已收藏「${d.name}」的目的地灵感清单` : `已取消收藏「${d.name}」`);
  };

  return (
    <section className="dst-section">
      <SectionHead
        icon="map-pin"
        title="热门目的地精选"
        subtitle="本月搜索热度最高的 8 个目的地，覆盖海岛、冰雪、古都与美食"
        action={{ label: "查看全部目的地", onClick: () => message.info("目的地大全共覆盖 286 个城市") }}
      />
      <div className="dst-grid">
        {DESTINATIONS.map((d) => {
          const isLiked = liked.includes(d.id);
          return (
            <div className="dst-card" key={d.id}>
              <div className="dst-cover" style={{ background: `linear-gradient(135deg, ${d.gradient[0]}, ${d.gradient[1]})` }}>
                <span className="dst-heat"><Tag color="volcano">热度 TOP{d.heatRank}</Tag></span>
                <Icon name={d.icon} size="2.25rem" className="dst-cover-icon" />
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
                  <Icon name="star" size="0.875rem" className="dst-rating-icon" />
                  <span>{d.rating}% 好评</span>
                  <span className="dst-sales">月售 {d.sales.toLocaleString("zh-CN")}</span>
                </div>
                <div className="dst-foot">
                  <PriceDisplay value={d.price} suffix="起" />
                  <Icon
                    name="heart"
                    size="1.25rem"
                    className={`dst-like${isLiked ? " liked" : ""}`}
                    title={isLiked ? "取消收藏" : "收藏目的地"}
                    onClick={() => toggleLike(d)}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
