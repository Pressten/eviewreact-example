import { useState } from "react";
import { IconPlusIcBpitMessageCircle, IconPlusIcPublicHandThumbsup, IconPlusIcPublicMappinOnMap } from '@hui/icon-plus';
import Rating from "@nce/eview-react/Rating";
import DivMessage from "@nce/eview-react/DivMessage";
import Tag from "@/shared/Tag";
import SectionHead from "../../components/section-head/index.jsx";
import { REVIEWS } from "../../mock/reviews.js";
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

// 用户评价墙（8 条真实出行评价）
export default function ReviewWall() {
  const [liked, setLiked] = useState([]);
  const [notify, noticeNode] = useNotice();

  const toggleLike = (v) => {
    const next = liked.includes(v.id) ? liked.filter((id) => id !== v.id) : [...liked, v.id];
    setLiked(next);
    if (next.includes(v.id)) notify("success", "已点赞这条评价，感谢你的反馈");
  };

  return (
    <section className="rv-section">
      {noticeNode}
      <SectionHead
        icon={<IconPlusIcBpitMessageCircle iconSize="1.25rem" iconColor={['currentcolor']} />}
        title="出行者真实评价"
        subtitle="来自近 30 天完成订单的实名评价，好评率 98.2%"
        action={{ label: "查看全部 12,860 条评价", onClick: () => notify("default", "评价广场共 12,860 条真实出行评价") }}
      />
      <div className="rv-grid">
        {REVIEWS.map((v) => {
          const isLiked = liked.includes(v.id);
          return (
            <div className="rv-card" key={v.id}>
              <div className="rv-head">
                <img className="rv-avatar" src="/uploads/user.png" alt={v.userName} />
                <div className="rv-head-info">
                  <span className="rv-name">{v.userName}</span>
                  <span className="rv-date">{v.date} 出行</span>
                </div>
                <Rating disabled half value={v.rating} className="rv-rate" />
              </div>
              <span className="rv-route"><IconPlusIcPublicMappinOnMap iconSize="0.75rem" iconColor={['currentcolor']} />{v.route}</span>
              <p className="rv-content">{v.content}</p>
              <div className="rv-foot">
                <span
                  className={`rv-like${isLiked ? " liked" : ""}`}
                  onClick={() => toggleLike(v)}
                  title={isLiked ? "取消点赞" : "点赞这条评价"}
                >
                  <IconPlusIcPublicHandThumbsup iconSize="0.875rem" iconColor={['currentcolor']} />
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
