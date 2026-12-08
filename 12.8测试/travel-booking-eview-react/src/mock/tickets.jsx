import { IconPlusIcBpitScenicSpot, IconPlusIcDigitalPowerPlantingTrees, IconPlusIcPetalMapAmusementPark, IconPlusIcPublicTransverseRectangleTemplate } from '@hui/icon-plus';
// Layer 2: mock — 门票精选（6 个景点票务）
export const TICKETS = [
  {
    id: "t01", scenicName: "故宫博物院·深度讲解一日票", city: "北京", ticketType: "预约票", icon: <IconPlusIcBpitScenicSpot iconSize="1.5rem" iconColor={['currentcolor']} />,
    gradient: ["var(--orange-50)", "var(--yellow-50)"], useTip: "提前1天18:00前预约，次日入园",
    price: 88, originalPrice: 108, monthlySales: 32100,
  },
  {
    id: "t02", scenicName: "上海迪士尼度假区·一日票", city: "上海", ticketType: "电子票", icon: <IconPlusIcPetalMapAmusementPark iconSize="1.5rem" iconColor={['currentcolor']} />,
    gradient: ["var(--rose-30)", "var(--orange-30)"], useTip: "即买即用，扫码入园",
    price: 599, originalPrice: 699, monthlySales: 58600,
  },
  {
    id: "t03", scenicName: "秦始皇帝陵博物院·通票", city: "西安", ticketType: "实体票", icon: <IconPlusIcBpitScenicSpot iconSize="1.5rem" iconColor={['currentcolor']} />,
    gradient: ["var(--yellow-50)", "var(--orange-50)"], useTip: "含兵马俑+丽山园，专业讲解",
    price: 120, originalPrice: 150, monthlySales: 21300,
  },
  {
    id: "t04", scenicName: "哈尔滨冰雪大世界·夜场票", city: "哈尔滨", ticketType: "电子票", icon: <IconPlusIcPublicTransverseRectangleTemplate iconSize="1.5rem" iconColor={['currentcolor']} />,
    gradient: ["var(--indigo-30)", "var(--blue-50)"], useTip: "12月22日开园，16:00后入园",
    price: 328, originalPrice: 398, monthlySales: 16400,
  },
  {
    id: "t05", scenicName: "九寨沟风景区·门票+观光车套票", city: "成都取票", ticketType: "实体票", icon: <IconPlusIcDigitalPowerPlantingTrees iconSize="1.5rem" iconColor={['currentcolor']} />,
    gradient: ["var(--green-10)", "var(--mint-30)"], useTip: "当日有效，限本人使用",
    price: 280, originalPrice: 310, monthlySales: 9800,
  },
  {
    id: "t06", scenicName: "杭州西湖游船+雷峰塔联票", city: "杭州", ticketType: "电子票", icon: <IconPlusIcPublicTransverseRectangleTemplate iconSize="1.5rem" iconColor={['currentcolor']} />,
    gradient: ["var(--mint-30)", "var(--blue-30)"], useTip: "购票后7日内有效，可退改",
    price: 150, originalPrice: 180, monthlySales: 12200,
  },
];
