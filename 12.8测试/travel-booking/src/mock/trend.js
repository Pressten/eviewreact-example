import dayjs from "dayjs";

// Layer 2: mock — 价格趋势与热度数据

// 未来 14 天日期轴（从明天起算）
export const TREND_DATES = Array.from({ length: 14 }, (_, i) => dayjs().add(i + 1, "day").format("MM-DD"));

// 热门航线低价走势（元）
export const FLIGHT_TREND_SERIES = {
  "北京-三亚": [760, 742, 718, 705, 730, 780, 865, 912, 880, 835, 798, 760, 742, 705],
  "北京-成都": [520, 508, 496, 512, 538, 572, 601, 635, 598, 560, 534, 512, 496, 480],
  "上海-三亚": [820, 806, 788, 795, 822, 868, 930, 976, 942, 898, 861, 820, 788, 760],
};

export const FLIGHT_ROUTES = Object.keys(FLIGHT_TREND_SERIES);

// 目的地热度 TOP 8（本周搜索量）
export const DEST_HEAT = [
  { name: "三亚", value: 96200 },
  { name: "哈尔滨", value: 88400 },
  { name: "成都", value: 76900 },
  { name: "西安", value: 65300 },
  { name: "杭州", value: 58700 },
  { name: "丽江", value: 52100 },
  { name: "厦门", value: 45600 },
  { name: "青岛", value: 39800 },
];
