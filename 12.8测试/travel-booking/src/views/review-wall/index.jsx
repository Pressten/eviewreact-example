import { useState } from "react";
import { Rate, Tag, message } from "antd";
import { Icon } from "../../../public/shared/icon.jsx";
import SectionHead from "../../components/section-head/index.jsx";
import { REVIEWS } from "../../mock/reviews.js";
import "./index.css";

// 用户评价墙（8 条真实出行评价）
export default function ReviewWall() {
  const [liked, setLiked] = useState([]);

  const toggleLike = (v) => {
    const next = liked.includes(v.id) ? liked.filter((id) => id !== v.id) : [...liked, v.id];
    setLiked(next);
    if (next.includes(v.id)) message.success("已点赞这条评价，感谢你的反馈");
  };

  return (
    <section className="rv-section">
      <SectionHead
        icon="message-circle"
        title="出行者真实评价"
        subtitle="来自近 30 天完成订单的实名评价，好评率 98.2%"
        action={{ label: "查看全部 12,860 条评价", onClick: () => message.info("评价广场共 12,860 条真实出行评价") }}
      />
      <div className="rv-grid">
        {REVIEWS.map((v) => {
          const isLiked = liked.includes(v.id);
          return (
            <div className="rv-card" key={v.id}>
              <div className="rv-head">
                <img className="rv-avatar" src="./public/uploads/user.png" alt={v.userName} />
                <div className="rv-head-info">
                  <span className="rv-name">{v.userName}</span>
                  <span className="rv-date">{v.date} 出行</span>
                </div>
                <Rate disabled allowHalf value={v.rating} className="rv-rate" />
              </div>
              <span className="rv-route"><Icon name="map-pin" size="0.75rem" />{v.route}</span>
              <p className="rv-content">{v.content}</p>
              <div className="rv-foot">
                <span
                  className={`rv-like${isLiked ? " liked" : ""}`}
                  onClick={() => toggleLike(v)}
                  title={isLiked ? "取消点赞" : "点赞这条评价"}
                >
                  <Icon name="thumbs-up" size="0.875rem" />
                  <span>{v.likes + (isLiked ? 1 : 0)}</span>
                </span>
                <span className="rv-tags">
                  {v.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
