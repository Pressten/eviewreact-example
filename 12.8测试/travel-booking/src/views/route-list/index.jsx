import { useMemo, useState } from "react";
import dayjs from "dayjs";
import { Table, Input, Select, Tag, Tooltip, message } from "antd";
import { Icon } from "../../../public/shared/icon.jsx";
import SectionHead from "../../components/section-head/index.jsx";
import { ROUTES } from "../../mock/routes.js";
import { ROUTE_TYPE_COLOR, ROUTE_TYPES, TABLE_PAGINATION } from "../../constants/index.js";
import { formatWeekDate } from "../../utils/format.js";
import "./index.css";

const DEPARTURE_FILTERS = [...new Set(ROUTES.map((r) => r.departure))].map((c) => ({ text: c, value: c }));
const TYPE_FILTERS = ROUTE_TYPES.map((t) => ({ text: t, value: t }));

// 热门线路推荐（表格：搜索/筛选/排序/分页）
export default function RouteList() {
  const [keyword, setKeyword] = useState("");
  const [typeFilter, setTypeFilter] = useState("全部");
  const [collected, setCollected] = useState([]);

  const dataSource = useMemo(() => {
    return ROUTES.filter((r) => {
      const hitKw = !keyword || r.name.includes(keyword) || r.destination.includes(keyword) || r.departure.includes(keyword);
      const hitType = typeFilter === "全部" || r.type === typeFilter;
      return hitKw && hitType;
    });
  }, [keyword, typeFilter]);

  const toggleCollect = (r) => {
    const next = collected.includes(r.id) ? collected.filter((id) => id !== r.id) : [...collected, r.id];
    setCollected(next);
    message.success(next.includes(r.id) ? `已收藏「${r.name}」` : `已取消收藏「${r.name}」`);
  };

  const columns = [
    {
      title: "线路名称",
      dataIndex: "name",
      key: "name",
      render: (_, r) => (
        <span className="rl-name-cell">
          <a className="rl-name-link" onClick={() => message.info(`已打开「${r.name}」行程详情`)}>{r.name}</a>
          {r.hot && <Tag color="volcano">热销</Tag>}
        </span>
      ),
    },
    { title: "出发地", dataIndex: "departure", key: "departure", filters: DEPARTURE_FILTERS, onFilter: (value, r) => r.departure === value },
    { title: "目的地", dataIndex: "destination", key: "destination" },
    {
      title: "类型",
      dataIndex: "type",
      key: "type",
      filters: TYPE_FILTERS,
      onFilter: (value, r) => r.type === value,
      render: (t) => <Tag color={ROUTE_TYPE_COLOR[t]}>{t}</Tag>,
    },
    {
      title: "行程天数",
      dataIndex: "days",
      key: "days",
      align: "right",
      sorter: (a, b) => a.days - b.days,
      render: (d) => <span>{d} 天</span>,
    },
    {
      title: "近期出发",
      dataIndex: "departDate",
      key: "departDate",
      sorter: (a, b) => dayjs(a.departDate).valueOf() - dayjs(b.departDate).valueOf(),
      render: (d) => formatWeekDate(d),
    },
    {
      title: "余位",
      dataIndex: "seatsLeft",
      key: "seatsLeft",
      align: "right",
      sorter: (a, b) => a.seatsLeft - b.seatsLeft,
      render: (n) => {
        if (n <= 3) {
          return <Tooltip title="余位紧张，建议尽快下单"><span className="rl-seats rl-seats-low">{n}</span></Tooltip>;
        }
        if (n <= 8) return <span className="rl-seats rl-seats-mid">{n}</span>;
        return <span className="rl-seats">{n}</span>;
      },
    },
    {
      title: "价格",
      dataIndex: "price",
      key: "price",
      align: "right",
      sorter: (a, b) => a.price - b.price,
      render: (_, r) => (
        <span className="rl-price-cell">
          <span className="rl-price">¥{r.price.toLocaleString("zh-CN")}</span>
          <span className="rl-price-old">¥{r.originalPrice.toLocaleString("zh-CN")}</span>
        </span>
      ),
    },
    {
      title: "操作",
      key: "action",
      render: (_, r) => {
        const isCollected = collected.includes(r.id);
        return (
          <span className="rl-actions">
            <Icon
              name="heart"
              size="0.875rem"
              className={`rl-action-icon${isCollected ? " collected" : ""}`}
              title={isCollected ? "取消收藏" : "收藏线路"}
              onClick={() => toggleCollect(r)}
            />
            <Icon
              name="arrow-up-right"
              size="0.875rem"
              className="rl-action-icon"
              title="查看详情"
              onClick={() => message.info(`已打开「${r.name}」行程详情`)}
            />
          </span>
        );
      },
    },
  ];

  return (
    <section className="rl-section">
      <SectionHead
        icon="compass"
        title="热门线路推荐"
        subtitle="本周下单量 TOP 线路，支持按类型、出发地筛选与价格排序"
        action={{ label: "更多线路", onClick: () => message.info("线路库共收录 1,024 条在售线路") }}
      />
      <div className="rl-card">
        <div className="rl-toolbar">
          <Input
            className="rl-search"
            placeholder="搜索线路名称、目的地或出发地"
            allowClear
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            suffix={<Icon name="search" size="0.875rem" className="rl-search-icon" />}
          />
          <Select
            className="rl-type-select"
            value={typeFilter}
            onChange={setTypeFilter}
            options={[{ label: "全部类型", value: "全部" }, ...ROUTE_TYPES.map((t) => ({ label: t, value: t }))]}
          />
          <span className="rl-count">共 {dataSource.length} 条线路 · 今日新增特价 3 条</span>
        </div>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={dataSource}
          sortDirections={["ascend", "descend", "ascend"]}
          showSorterTooltip={false}
          pagination={TABLE_PAGINATION}
        />
      </div>
    </section>
  );
}
