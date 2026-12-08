import { IconPlusIcPublicBuilding, IconPlusIcPublicTransverseRectangleTemplate } from '@hui/icon-plus';
// Layer 2: mock — 酒店特惠（6 家，分档位与权益）
export const HOTELS = [
  {
    id: "h01", hotelName: "三亚亚特兰蒂斯酒店", city: "三亚", area: "海棠湾", level: "5钻", icon: <IconPlusIcPublicBuilding iconSize="1.5rem" iconColor={['currentcolor']} />,
    gradient: ["var(--cyan-50)", "var(--blue-50)"], score: 4.9, comments: 12853,
    deal: "水底套房2晚 + 失落空间水族馆双人不限次", price: 3580, originalPrice: 4580,
    tags: ["亲子优选", "免费接送机", "含双早"],
  },
  {
    id: "h02", hotelName: "杭州西子湖四季酒店", city: "杭州", area: "西湖景区", level: "5钻", icon: <IconPlusIcPublicBuilding iconSize="1.5rem" iconColor={['currentcolor']} />,
    gradient: ["var(--mint-30)", "var(--blue-30)"], score: 4.9, comments: 8642,
    deal: "湖景房1晚 + 江南下午茶双人份", price: 2880, originalPrice: 3680,
    tags: ["湖景私享", "SPA礼券", "免费迷你吧"],
  },
  {
    id: "h03", hotelName: "成都博舍 The Temple House", city: "成都", area: "太古里商圈", level: "5钻", icon: <IconPlusIcPublicTransverseRectangleTemplate iconSize="1.5rem" iconColor={['currentcolor']} />,
    gradient: ["var(--green-10)", "var(--green-50)"], score: 4.8, comments: 6520,
    deal: "川西院落房2晚 + 地道火锅双人餐", price: 2280, originalPrice: 2980,
    tags: ["市中心", "含双早", "延迟退房"],
  },
  {
    id: "h04", hotelName: "丽江大研安缦酒店", city: "丽江", area: "大研古城", level: "5钻", icon: <IconPlusIcPublicTransverseRectangleTemplate iconSize="1.5rem" iconColor={['currentcolor']} />,
    gradient: ["var(--blue-50)", "var(--indigo-50)"], score: 4.8, comments: 4318,
    deal: "花园套房2晚 + 纳西族下午茶体验", price: 3180, originalPrice: 3980,
    tags: ["古城核心", "雪山景观", "接站服务"],
  },
  {
    id: "h05", hotelName: "哈尔滨松北香格里拉", city: "哈尔滨", area: "冰雪大世界", level: "5钻", icon: <IconPlusIcPublicTransverseRectangleTemplate iconSize="1.5rem" iconColor={['currentcolor']} />,
    gradient: ["var(--indigo-30)", "var(--blue-50)"], score: 4.7, comments: 5921,
    deal: "雾凇景观房2晚 + 冰雪大世界双人门票", price: 1980, originalPrice: 2680,
    tags: ["近冰雪大世界", "含双早", "温泉礼券"],
  },
  {
    id: "h06", hotelName: "厦门海悦山庄酒店", city: "厦门", area: "环岛路", level: "4钻", icon: <IconPlusIcPublicTransverseRectangleTemplate iconSize="1.5rem" iconColor={['currentcolor']} />,
    gradient: ["var(--blue-30)", "var(--cyan-50)"], score: 4.7, comments: 7350,
    deal: "山海景房2晚 + 双人环岛骑行券", price: 1280, originalPrice: 1680,
    tags: ["海滨步道", "亲子泳池", "免费停车"],
  },
];
