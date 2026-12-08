import { useState } from "react";
import { IconPlusIcPublicHeadphones, IconPlusIcPublicPlaneTakeoff } from '@hui/icon-plus';
import DivMessage from "@nce/eview-react/DivMessage";
import "./index.css";

const LINK_COLUMNS = [
  { title: "产品服务", links: ["机票预订", "酒店预订", "景点门票", "度假线路", "邮轮航线"] },
  { title: "帮助支持", links: ["常见问题", "退改签规则", "发票帮助", "出行保险", "联系客服"] },
  { title: "关于我们", links: ["公司介绍", "加入我们", "合作伙伴", "隐私政策", "服务协议"] },
];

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

// 页脚
export default function FooterBar() {
  const [notify, noticeNode] = useNotice();
  return (
    <footer className="site-footer">
      {noticeNode}
      <div className="site-footer-inner">
        <div className="f-brand">
          <div className="f-brand-row">
            <span className="f-brand-logo"><IconPlusIcPublicPlaneTakeoff iconSize="1.25rem" iconColor={['#FFFFFF']} /></span>
            <span className="f-brand-name">趣途旅行</span>
          </div>
          <p className="f-brand-slogan">让每一次出发，都有确定的美好。机票、酒店、门票、跟团游一站式预订平台。</p>
          <div className="f-hotline">
            <IconPlusIcPublicHeadphones iconSize="1.25rem" iconColor={['currentcolor']} className="f-hotline-icon" />
            <div>
              <div className="f-hotline-num">400-880-1234</div>
              <div className="f-hotline-label">7×24 小时旅行管家在线</div>
            </div>
          </div>
        </div>
        {LINK_COLUMNS.map((col) => (
          <div className="f-col" key={col.title}>
            <h4 className="f-col-title">{col.title}</h4>
            {col.links.map((l) => (
              <a className="f-link" key={l} onClick={() => notify("default", `已打开「${l}」页面`)}>{l}</a>
            ))}
          </div>
        ))}
      </div>
      <div className="f-bottom">
        <div className="f-bottom-inner">
          <span>© 2026 趣途旅行 Qutu Travel · 京ICP备20261234号-1 · 京公网安备 11010502088888号</span>
          <span>示例演示页面，页面数据均为模拟数据</span>
        </div>
      </div>
    </footer>
  );
}
