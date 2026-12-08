// Layer: constants — 业务枚举与选项配置

// 出发城市候选（eview Select/InputSelect 选项字段为 text）
export const DEPART_CITIES = ["北京", "上海", "广州", "深圳", "成都", "杭州", "重庆", "西安"].map((c) => ({ text: c, value: c }));

// 目的地城市候选
export const DEST_CITIES = ["三亚", "成都", "丽江", "西安", "杭州", "厦门", "哈尔滨", "桂林", "敦煌", "北海", "长白山", "昆明"].map((c) => ({ text: c, value: c }));

// 门票景点所在城市
export const TICKET_CITIES = ["北京", "上海", "西安", "哈尔滨", "成都", "杭州"].map((c) => ({ text: c, value: c }));

// 线路类型 → Tag 预设色
export const ROUTE_TYPE_COLOR = {
  "跟团游": "blue",
  "自由行": "green",
  "自驾游": "orange",
  "邮轮": "geekblue",
};

export const ROUTE_TYPES = Object.keys(ROUTE_TYPE_COLOR);

// 酒店星级 → Tag 预设色
export const HOTEL_LEVEL_COLOR = { "5钻": "gold", "4钻": "cyan", "3钻": "default" };

// 星期标签（dayjs.day() 下标）
export const WEEK_LABELS = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

// 表格分页统一配置
export const TABLE_PAGINATION = {
  pageSize: 10,
  showSizeChanger: true,
  showQuickJumper: { goButton: "跳转" },
  showTotal: (total) => `总记录数：${total}`,
};
