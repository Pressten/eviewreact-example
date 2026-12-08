import { useState } from "react";
import { IconPlusIcPublicChart, IconPlusIcPublicEllipsis, IconPlusIcPublicRefreshClockwise, IconPlusIcPublicSetting } from '@hui/icon-plus';
import SelectCard from "@nce/eview-react/SelectCard";
import Chart from "@nce/eview-react/Chart";
import SectionHead from "../../components/section-head/index.jsx";
import { useApp } from "../../context.jsx";
import { TREND_DATES, FLIGHT_TREND_SERIES, FLIGHT_ROUTES, DEST_HEAT } from "../../mock/trend.js";
import { formatPrice } from "../../utils/format.js";
import "./index.css";

// 价格趋势面板：航线低价走势（折线）+ 目的地热度（条形）
export default function TrendPanel() {
  const { isDark } = useApp();
  const [route, setRoute] = useState(FLIGHT_ROUTES[0]);
  const series = FLIGHT_TREND_SERIES[route];

  // 源 Chart 套壳自动注入 theme + a2ui 的行为不随包导入保留，必须显式补进 option；
  // theme 引用 isDark 响应式派生，暗色切换时组件 re-render → option 重建 → 图表跟随
  const chartBase = { a2ui: true, theme: isDark ? "hdesign-dark" : "hdesign-light" };

  const lineOption = {
    ...chartBase,
    data: TREND_DATES.map((d, i) => ({ 日期: d, 票价: series[i] })),
    xAxis: { data: "日期", name: "未来 14 天" },
    yAxisTitle: "票价 (元)",
    smooth: true,
  };

  const barOption = {
    ...chartBase,
    data: DEST_HEAT.map((d) => ({ 目的地: d.name, 搜索量: d.value })),
    xAxis: { data: "目的地" },
    yAxisTitle: "搜索量 (次)",
    direction: "horizontal",
  };

  const lowest = Math.min(...series);

  return (
    <section className="tp-section">
      <SectionHead
        icon={<IconPlusIcPublicChart iconSize="1.25rem" iconColor={['currentcolor']} />}
        title="价格与出行洞察"
        subtitle="基于近 30 天全网报价与搜索行为生成，低价提前 7 天锁定最划算"
      />
      <div className="tp-grid">
        <div className="tp-card">
          <div className="tp-card-head">
            <div>
              <h3 className="tp-card-title">机票低价走势（未来 14 天）</h3>
              <p className="tp-card-subtitle">
                当前周期最低价 <span className="tp-lowest">¥{formatPrice(lowest)}</span>，建议避开周末高峰出行
              </p>
            </div>
            <SelectCard data={FLIGHT_ROUTES.map((r) => ({ text: r, value: r }))} value={route} onChange={setRoute} />
          </div>
          <Chart name="LineChart" option={lineOption} style={{ height: "16rem" }} />
        </div>
        <div className="tp-card">
          <div className="tp-card-head">
            <div>
              <h3 className="tp-card-title">目的地热度 TOP 8</h3>
              <p className="tp-card-subtitle">本周搜索量统计，三亚连续 6 周蝉联榜首</p>
            </div>
            <span className="tp-refresh">
              <IconPlusIcPublicRefreshClockwise iconSize="1rem" iconColor={['currentcolor']} className="tp-tool-icon" title="刷新数据" onClick={() => {}} />
              <IconPlusIcPublicSetting iconSize="1rem" iconColor={['currentcolor']} className="tp-tool-icon" title="指标设置" onClick={() => {}} />
              <IconPlusIcPublicEllipsis iconSize="1rem" iconColor={['currentcolor']} className="tp-tool-icon" title="更多操作" onClick={() => {}} />
            </span>
          </div>
          <Chart name="BarChart" option={barOption} style={{ height: "16rem" }} />
        </div>
      </div>
    </section>
  );
}
