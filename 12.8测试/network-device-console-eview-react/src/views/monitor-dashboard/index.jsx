import Chart from "@nce/eview-react/Chart";
import { useApp } from "../../context.jsx";
import { TRAFFIC_TREND, ALARM_SEVERITY, DEVICE_TYPE_SHARE, DEVICE_INFO } from "../../mock/dashboard.js";
import "./index.css";

// 面板三「监控大盘」— 左列（流量趋势折线图 + 告警级别柱状图），右列（设备类型占比饼图），
// 下方 H5 设备信息描述区（label / value 两列自定义定义列表）
export default function MonitorDashboard() {
  const { isDark } = useApp();
  // 每个图表 option 必须显式携带 a2ui + theme（源套壳自动注入行为已随包导入丢失）
  // chartBase 引用 isDark → 暗色切换时组件 re-render → option 重建 → 图表主题跟随
  const chartBase = {
    a2ui: true,
    theme: isDark ? "hdesign-dark" : "hdesign-light",
  };

  const trafficOption = {
    ...chartBase,
    data: TRAFFIC_TREND,
    xAxis: { data: "时间" },
    yAxisTitle: "流量 (Mbps)",
    smooth: true,
  };

  const alarmOption = {
    ...chartBase,
    data: ALARM_SEVERITY,
    xAxis: { data: "级别" },
    yAxisTitle: "告警数 (条)",
  };

  const pieOption = {
    ...chartBase,
    data: DEVICE_TYPE_SHARE,
    title: { text: "设备类型", subtext: "共 62 台" },
    legendPosition: "bottomCenter",
  };

  return (
    <div className="dashboard">
      <div className="dashboard-charts">
        <div className="dashboard-left">
          <div className="chart-card">
            <div className="chart-card-title">流量趋势（近 12 小时）</div>
            <Chart name="LineChart" option={trafficOption} className="chart-fill" />
          </div>
          <div className="chart-card">
            <div className="chart-card-title">各严重级别告警数</div>
            <Chart name="BarChart" option={alarmOption} className="chart-fill" />
          </div>
        </div>
        <div className="dashboard-right">
          <div className="chart-card chart-card-pie">
            <div className="chart-card-title">设备类型占比</div>
            <Chart name="PieChart" option={pieOption} className="chart-fill" />
          </div>
        </div>
      </div>

      <div className="info-card">
        <div className="info-card-title">设备信息</div>
        <dl className="info-grid">
          {DEVICE_INFO.map((item) => (
            <div className="info-item" key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
