// Layer 2: mock — 出行季优惠券（4 张）
export const COUPONS = [
  { id: "c1", amount: 50, threshold: 300, scope: "全部机票产品通用", validUntil: "2026-12-31", desc: "国内单程/往返均可抵扣" },
  { id: "c2", amount: 100, threshold: 800, scope: "酒店套餐专用", validUntil: "2027-01-15", desc: "特惠房型除外，可叠加会员折扣" },
  { id: "c3", amount: 30, threshold: 0, scope: "景点门票无门槛", validUntil: "2026-12-20", desc: "热门景区通用，每单限用一张" },
  { id: "c4", amount: 200, threshold: 1500, scope: "邮轮度假专线", validUntil: "2027-02-10", desc: "内舱/海景舱均可使用" },
];

// 限时秒杀场次
export const SECKILL = {
  title: "雪山温泉专场",
  subtitle: "长白山 / 哈尔滨 / 北海道线路 5 折起",
  startTip: "今晚 20:00 开抢",
};
