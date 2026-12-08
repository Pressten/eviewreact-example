import { IconPlusIcBpitScenicSpot, IconPlusIcIctLeaf, IconPlusIcPetalMapPark, IconPlusIcPublicSun, IconPlusIcPublicTransverseRectangleTemplate } from '@hui/icon-plus';
// Layer 2: mock — 热门目的地精选（8 个，本月搜索热度排序）
export const DESTINATIONS = [
  {
    id: "d-sanya", name: "三亚", province: "海南省", icon: <IconPlusIcPublicSun iconSize="2.25rem" iconColor={['currentcolor']} className="dst-cover-icon" />, heatRank: 1,
    gradient: ["var(--cyan-50)", "var(--mint-50)"],
    tags: ["海岛度假", "免税购物", "亲子游"], rating: 98.6, heat: 96200, sales: 128460, price: 1299,
    desc: "亚龙湾碧海银滩，海棠湾免税城一站式购齐，冬季避寒首选。",
  },
  {
    id: "d-harbin", name: "哈尔滨", province: "黑龙江省", icon: <IconPlusIcPublicTransverseRectangleTemplate iconSize="2.25rem" iconColor={['currentcolor']} className="dst-cover-icon" />, heatRank: 2,
    gradient: ["var(--indigo-30)", "var(--blue-50)"],
    tags: ["冰雪世界", "俄式风情", "温泉滑雪"], rating: 98.1, heat: 88400, sales: 86530, price: 1580,
    desc: "冰雪大世界流光溢彩，中央大街马迭尔冰棍配红肠，暖锅更配雪夜。",
  },
  {
    id: "d-chengdu", name: "成都", province: "四川省", icon: <IconPlusIcIctLeaf iconSize="2.25rem" iconColor={['currentcolor']} className="dst-cover-icon" />, heatRank: 3,
    gradient: ["var(--green-10)", "var(--green-50)"],
    tags: ["美食之都", "大熊猫", "休闲慢游"], rating: 99.0, heat: 76900, sales: 102340, price: 899,
    desc: "宽窄巷子盖碗茶，熊猫基地滚滚营业，一日三餐吃到扶墙出。",
  },
  {
    id: "d-xian", name: "西安", province: "陕西省", icon: <IconPlusIcBpitScenicSpot iconSize="2.25rem" iconColor={['currentcolor']} className="dst-cover-icon" />, heatRank: 4,
    gradient: ["var(--orange-50)", "var(--yellow-50)"],
    tags: ["历史古都", "夜游大唐", "面食天堂"], rating: 98.8, heat: 65300, sales: 92180, price: 780,
    desc: "城墙骑行、大唐不夜城华灯初上，一碗羊肉泡馍穿越十三朝。",
  },
  {
    id: "d-hangzhou", name: "杭州", province: "浙江省", icon: <IconPlusIcPetalMapPark iconSize="2.25rem" iconColor={['currentcolor']} className="dst-cover-icon" />, heatRank: 5,
    gradient: ["var(--mint-30)", "var(--blue-30)"],
    tags: ["西湖山水", "茶文化", "江南园林"], rating: 98.9, heat: 58700, sales: 76450, price: 660,
    desc: "苏堤春晓、雷峰夕照，龙井村喝一杯明前茶，慢游江南烟火。",
  },
  {
    id: "d-lijiang", name: "丽江", province: "云南省", icon: <IconPlusIcPublicTransverseRectangleTemplate iconSize="2.25rem" iconColor={['currentcolor']} className="dst-cover-icon" />, heatRank: 6,
    gradient: ["var(--blue-50)", "var(--indigo-50)"],
    tags: ["古镇民宿", "雪山冰川", "民族文化"], rating: 97.8, heat: 52100, sales: 68210, price: 1180,
    desc: "大研古城小桥流水，玉龙雪山4680米冰川公园，纳西篝火晚会。",
  },
  {
    id: "d-xiamen", name: "厦门", province: "福建省", icon: <IconPlusIcPublicTransverseRectangleTemplate iconSize="2.25rem" iconColor={['currentcolor']} className="dst-cover-icon" />, heatRank: 7,
    gradient: ["var(--blue-30)", "var(--cyan-50)"],
    tags: ["海滨文艺", "鼓浪屿", "闽南美食"], rating: 98.2, heat: 45600, sales: 59870, price: 880,
    desc: "鼓浪屿万国建筑漫步，环岛路骑行看海，沙茶面配海蛎煎。",
  },
  {
    id: "d-qingdao", name: "青岛", province: "山东省", icon: <IconPlusIcPublicTransverseRectangleTemplate iconSize="2.25rem" iconColor={['currentcolor']} className="dst-cover-icon" />, heatRank: 8,
    gradient: ["var(--blue-50)", "var(--blue-30)"],
    tags: ["啤酒之城", "红瓦绿树", "滨海栈道"], rating: 97.5, heat: 39800, sales: 43260, price: 720,
    desc: "八大关落叶与海风同框，栈桥回澜阁看日出，袋装啤酒走街串巷。",
  },
];
