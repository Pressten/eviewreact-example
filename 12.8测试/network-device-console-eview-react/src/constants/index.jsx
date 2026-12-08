import { IconPlusIcHuaweiCloudNetwork, IconPlusIcIctBuiltServer, IconPlusIcPublicBellClock, IconPlusIcPublicSetting } from '@hui/icon-plus';
// 枚举与配置常量 — 网络设备管理控制台

// 左侧垂直导航菜单（key / label / icon 数据驱动渲染）
export const NAV_MENU = [
  { key: "overview", label: "设备总览", icon: <IconPlusIcIctBuiltServer iconSize="1rem" iconColor={['currentcolor']} /> },
  { key: "alarm", label: "告警中心", icon: <IconPlusIcPublicBellClock iconSize="1rem" iconColor={['currentcolor']} /> },
  { key: "topology", label: "拓扑图", icon: <IconPlusIcHuaweiCloudNetwork iconSize="1rem" iconColor={['currentcolor']} /> },
  { key: "config", label: "配置管理", icon: <IconPlusIcPublicSetting iconSize="1rem" iconColor={['currentcolor']} /> },
];

// 菜单项 → 主内容 Tabs 面板映射（含反向映射，Tabs 点击时同步菜单高亮）
export const MENU_TO_TAB = {
  overview: "devices",
  alarm: "dashboard",
  topology: "dashboard",
  config: "wizard",
};
export const TAB_TO_MENU = {
  devices: "overview",
  dashboard: "alarm",
  wizard: "config",
};

// 设备型号（Select 可搜索，8 项）
export const DEVICE_MODELS = [
  "CloudEngine S12700E-8",
  "CloudEngine S5735-L48T4X",
  "NetEngine 8000 M8",
  "NetEngine 40E-X8",
  "USG 6555E",
  "AR 6300",
  "AirEngine 6760-51EI",
  "AirEngine 9700-M1",
];

// 设备标签（Select 多选筛选）
export const DEVICE_TAGS = ["核心", "汇聚", "接入", "无线"];

// Segmented 状态分段器 → eview SelectCard（data=[{text,value}]）
export const STATUS_FILTER = [
  { label: "全部", value: "all" },
  { label: "在线", value: "online" },
  { label: "离线", value: "offline" },
  { label: "告警", value: "alarm" },
];

// 状态 → Tag 预设色（在线绿 / 离线灰 / 告警红）
export const STATUS_META = {
  online: { label: "在线", color: "success" },
  offline: { label: "离线", color: "default" },
  alarm: { label: "告警", color: "error" },
};

// 上报频率（eview RadioGroup，data=[{text,value}]）
export const REPORT_FREQ_OPTIONS = [
  { label: "5 秒", value: 5 },
  { label: "30 秒", value: 30 },
  { label: "60 秒", value: 60 },
];

// 部署方式（eview RadioGroup，data=[{text,value}]）
export const DEPLOY_MODES = [
  { label: "云上", value: "cloud" },
  { label: "本地", value: "local" },
  { label: "混合", value: "hybrid" },
];
export const DEPLOY_LABEL = { cloud: "云上", local: "本地", hybrid: "混合" };

// 接入协议（eview CheckboxGroup，data=[{text,value}]）
export const PROTOCOL_OPTIONS = ["SNMP", "NetConf", "SSH", "Telnet"];

// 表格分页
export const PAGE_SIZE = 10;

// 状态列可关闭告警 Tag 的设备（仅此一行 Tag 带 closable）
export const ACKABLE_DEVICE_ID = "dev-002";
