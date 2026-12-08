import { useMemo, useState } from "react";
import { IconPlusIcIctGuide, IconPlusIcIctOpenInNewTab, IconPlusIcPublicHeart, IconPlusIcPublicSearch } from '@hui/icon-plus';
import Table from "@/shared/Table";
import TextField from "@/shared/TextField";
import Select from "@/shared/Select";
import Tag from "@/shared/Tag";
import TipBox from "@nce/eview-react/TipBox";
import DivMessage from "@nce/eview-react/DivMessage";
import SectionHead from "../../components/section-head/index.jsx";
import { ROUTES } from "../../mock/routes.js";
import { ROUTE_TYPE_COLOR, ROUTE_TYPES } from "../../constants/index.js";
import { formatWeekDate } from "../../utils/format.js";
import "./index.css";

// message.xxx() 命令式提示的渲染式替代：eview DivMessage 无命令式 API，
// 外层 fixed 居中复刻 antd message 顶部浮层（DivMessage 不脱离文档流，定位由包裹元素承接）
function useNotice() {
  const [notice, setNotice] = useState(null);
  const notify = (type, text) => setNotice({ type, text, key: Date.now() });
  const clearNotice = () => setNotice(null);
  const noticeNode = notice ? (
    <div style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 1050 }}>
      <DivMessage key={notice.key} display type={notice.type} text={notice.text} onClose={() => setNotice(null)} />
    </div>
  ) : null;
  return [notify, clearNotice, noticeNode];
}

// TODO(eview-react): antd 列级 filters/onFilter（出发地/类型表头筛选）无 eview 对等，已丢弃——
// 业务侧工具栏已有关键词搜索 + 类型下拉（typeFilter）承担筛选，departure 列筛选能力丢失需业务自行补。
// TODO(eview-react): antd sortDirections（升→降→升循环）/ showSorterTooltip / pagination.showQuickJumper /
// showTotal 无 eview 对等，已丢弃；分页改 eview 前台分页（enableAutoPaging + pageSizeOptions）。
// 热门线路推荐（表格：搜索/筛选/排序/分页）
export default function RouteList() {
  const [keyword, setKeyword] = useState("");
  const [typeFilter, setTypeFilter] = useState("全部");
  const [collected, setCollected] = useState([]);
  const [notify, clearNotice, noticeNode] = useNotice();

  const dataSource = useMemo(() => {
    return ROUTES.filter((r) => {
      const hitKw = !keyword || r.name.includes(keyword) || r.destination.includes(keyword) || r.departure.includes(keyword);
      const hitType = typeFilter === "全部" || r.type === typeFilter;
      return hitKw && hitType;
    });
  }, [keyword, typeFilter]);

  // eview render 的行数据在第 4 参 row.rawData（可能 undefined，且不保证含未定义为列 key 的字段），
  // 需要完整行时从 dataset 源数组按 id 回查
  const getRow = (row) => {
    const raw = row?.rawData;
    return raw ? dataSource.find((d) => d.id === raw.id) || raw : null;
  };

  const toggleCollect = (r) => {
    const next = collected.includes(r.id) ? collected.filter((id) => id !== r.id) : [...collected, r.id];
    setCollected(next);
    notify("success", next.includes(r.id) ? `已收藏「${r.name}」` : `已取消收藏「${r.name}」`);
  };

  const columns = [
    {
      title: "线路名称",
      key: "name",
      allowSort: false,
      render: (_, rowData, options, row) => {
        const r = getRow(row);
        return (
          <span className="rl-name-cell">
            <a className="rl-name-link" onClick={() => notify("default", `已打开「${r?.name}」行程详情`)}>{r?.name}</a>
            {r?.hot && <Tag color="volcano">热销</Tag>}
          </span>
        );
      },
    },
    { title: "出发地", key: "departure", allowSort: false },
    { title: "目的地", key: "destination", allowSort: false },
    {
      title: "类型",
      key: "type",
      allowSort: false,
      render: (t) => <Tag color={ROUTE_TYPE_COLOR[t]}>{t}</Tag>,
    },
    {
      title: "行程天数",
      key: "days",
      align: "right",
      render: (d) => <span>{d} 天</span>,
    },
    {
      title: "近期出发",
      key: "departDate",
      render: (d) => formatWeekDate(d),
    },
    {
      title: "余位",
      key: "seatsLeft",
      align: "right",
      render: (n) => {
        if (n <= 3) {
          return (
            <TipBox type="simple" content="余位紧张，建议尽快下单" direction="top">
              <span className="rl-seats rl-seats-low">{n}</span>
            </TipBox>
          );
        }
        if (n <= 8) return <span className="rl-seats rl-seats-mid">{n}</span>;
        return <span className="rl-seats">{n}</span>;
      },
    },
    {
      title: "价格",
      key: "price",
      align: "right",
      render: (_, rowData, options, row) => {
        const r = getRow(row);
        return (
          <span className="rl-price-cell">
            <span className="rl-price">¥{r?.price?.toLocaleString("zh-CN")}</span>
            <span className="rl-price-old">¥{r?.originalPrice?.toLocaleString("zh-CN")}</span>
          </span>
        );
      },
    },
    {
      title: "操作",
      key: "action",
      allowSort: false,
      render: (_, rowData, options, row) => {
        const r = getRow(row);
        const isCollected = collected.includes(r?.id);
        return (
          <span className="rl-actions">
            <IconPlusIcPublicHeart iconSize="0.875rem" iconColor={['currentcolor']} className={`rl-action-icon${isCollected ? " collected" : ""}`} title={isCollected ? "取消收藏" : "收藏线路"} onClick={() => r && toggleCollect(r)} />
            <IconPlusIcIctOpenInNewTab
              iconSize="0.875rem" iconColor={['currentcolor']}
              className="rl-action-icon"
              title="查看详情"
              onClick={() => notify("default", `已打开「${r?.name}」行程详情`)}
            />
          </span>
        );
      },
    },
  ];

  return (
    <section className="rl-section">
      {noticeNode}
      <SectionHead
        icon={<IconPlusIcIctGuide iconSize="1.25rem" iconColor={['currentcolor']} />}
        title="热门线路推荐"
        subtitle="本周下单量 TOP 线路，支持按类型、出发地筛选与价格排序"
        action={{ label: "更多线路", onClick: () => notify("default", "线路库共收录 1,024 条在售线路") }}
      />
      <div className="rl-card">
        <div className="rl-toolbar">
          <TextField
            className="rl-search"
            placeholder="搜索线路名称、目的地或出发地"
            value={keyword}
            onChange={(v) => { clearNotice(); setKeyword(v); }}
            suffix={<IconPlusIcPublicSearch iconSize="0.875rem" iconColor={['currentcolor']} className="rl-search-icon" />}
          />
          <Select
            className="rl-type-select"
            value={typeFilter}
            onChange={setTypeFilter}
            options={[{ text: "全部类型", value: "全部" }, ...ROUTE_TYPES.map((t) => ({ text: t, value: t }))]}
          />
          <span className="rl-count">共 {dataSource.length} 条线路 · 今日新增特价 3 条</span>
        </div>
        {/* 源 antd Table 未开斑马纹（无 rowClassName 偶数行逻辑/对应 CSS）→ 显式关掉 eview 默认斑马纹；
            源无显式容器宽度 → width="unset" 重置 eview 默认行内 100% 宽；
            columns 每次渲染重建（render 闭包引用最新 state）→ 显式开 enableColumnCompareUpdate；
            days/departDate/seatsLeft/price 源有 sorter 保留默认 allowSort，其余列显式 allowSort:false */}
        <Table
          columns={columns}
          dataset={dataSource}
          enablePagination
          enableAutoPaging
          pageSize={10}
          pageSizeOptions={[10, 20, 50]}
          enableZebraCrossing={false}
          width="unset"
          enableColumnCompareUpdate={true}
        />
      </div>
    </section>
  );
}
