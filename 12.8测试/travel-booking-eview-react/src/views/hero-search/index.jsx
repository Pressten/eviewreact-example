import { useState } from "react";
import { IconPlusIcBpitTicket, IconPlusIcCarMap, IconPlusIcIctFromLeftToRight, IconPlusIcPublicBuilding, IconPlusIcPublicPlane, IconPlusIcPublicSearch } from '@hui/icon-plus';
import dayjs from "dayjs";
import Tab, { TabItem } from "@nce/eview-react/Tab";
import Button from "@nce/eview-react/Button";
import SelectCard from "@nce/eview-react/SelectCard";
import DivMessage from "@nce/eview-react/DivMessage";
import Select from "@/shared/Select";
import InputSelect from "@/shared/InputSelect";
import TextField from "@/shared/TextField";
import DatePicker from "@/shared/DatePicker";
import Spinner from "@/shared/Spinner";
import { DEPART_CITIES, DEST_CITIES, TICKET_CITIES } from "../../constants/index.js";
import "./index.css";

const HERO_STATS = [
  { value: "286", label: "覆盖目的地" },
  { value: "1,240万", label: "累计服务出行人次" },
  { value: "98.2%", label: "用户好评率" },
];

const ROOM_OPTIONS = ["全部房型", "大床房", "双床房", "亲子套房", "湖景房", "海景房"].map((r) => ({ text: r, value: r }));
const SCENIC_OPTIONS = ["故宫博物院", "上海迪士尼度假区", "秦始皇帝陵博物院", "哈尔滨冰雪大世界", "九寨沟风景区", "杭州西湖游船"].map((s) => ({ text: s, value: s }));
const TICKET_TYPE_OPTIONS = ["成人票", "儿童票", "优待票（老人/学生）", "家庭套票"].map((t) => ({ text: t, value: t }));
const TOUR_DAYS_OPTIONS = ["3天2晚", "4天3晚", "5天4晚", "6天5晚", "7天6晚"].map((d) => ({ text: d, value: d }));
const TRIP_TYPE_OPTIONS = ["单程", "往返"].map((t) => ({ text: t, value: t }));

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

// 表单字段骨架：标签在上 + 校验文案绝对定位不占位
function Field({ label, required, error, htmlFor, children }) {
  return (
    <div className="bf-field">
      <label className={`bf-label${required ? " required" : ""}`} htmlFor={htmlFor}>{label}</label>
      <div className="bf-control">
        {children}
        {error && <div className="bf-error">{error}</div>}
      </div>
    </div>
  );
}

// ── 机票 ──
function FlightPanel() {
  const [tripType, setTripType] = useState("往返");
  const [from, setFrom] = useState("北京");
  const [to, setTo] = useState("三亚");
  const [departDate, setDepartDate] = useState(dayjs().add(5, "day").toDate());
  const [returnDate, setReturnDate] = useState(dayjs().add(9, "day").toDate());
  const [passengers, setPassengers] = useState(2);
  const [errors, setErrors] = useState({});
  const [notify, clearNotice, noticeNode] = useNotice();
  const round = tripType === "往返";
  // 输入回调里顺手关提示浮层，避免 DivMessage 重渲染抢走输入组件焦点
  const clearErr = (key) => { clearNotice(); setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e)); };

  const swap = () => {
    setFrom(to);
    setTo(from);
    setErrors({});
  };

  const submit = () => {
    const next = {};
    if (!from) next.from = "请选择出发城市";
    if (!to) next.to = "请选择目的地";
    if (!departDate) next.departDate = "请选择出发日期";
    if (round && !returnDate) next.returnDate = "请选择返程日期";
    if (round && departDate && returnDate && dayjs(returnDate).isBefore(dayjs(departDate), "day")) {
      next.returnDate = "返程日期不能早于出发日期";
    }
    setErrors(next);
    if (Object.keys(next).length) return;
    notify("success", `已为你找到 ${round ? 46 : 38} 个 ${from} → ${to} 的机票产品`);
  };

  return (
    <div className="bf-pane">
      {noticeNode}
      <SelectCard data={TRIP_TYPE_OPTIONS} value={tripType} onChange={setTripType} className="bf-trip-type" />
      <div className={`bf-grid bf-grid-flight${round ? "" : " is-oneway"}`}>
        <Field label="出发城市" required error={errors.from}>
          <InputSelect
            value={from}
            onChange={(v) => { setFrom(v); clearErr("from"); }}
            options={DEPART_CITIES}
            onlySelect
            style={{ width: "100%" }}
          />
        </Field>
        <div className="bf-swap-cell">
          <span className="bf-swap" onClick={swap} title="交换出发与目的地">
            <IconPlusIcIctFromLeftToRight iconSize="0.875rem" iconColor={['currentcolor']} />
          </span>
        </div>
        <Field label="目的地" required error={errors.to}>
          <InputSelect
            value={to}
            onChange={(v) => { setTo(v); clearErr("to"); }}
            options={DEST_CITIES}
            onlySelect
            style={{ width: "100%" }}
          />
        </Field>
        <Field label="出发日期" required error={errors.departDate}>
          <DatePicker
            type="date"
            format="yyyy-MM-dd"
            value={departDate}
            placeholder="出发日期"
            style={{ width: "9rem" }}
            onChange={(dateString, date) => { if (date) { setDepartDate(date); clearErr("departDate"); } }}
          />
        </Field>
        {round && (
          <Field label="返程日期" required error={errors.returnDate}>
            <DatePicker
              type="date"
              format="yyyy-MM-dd"
              value={returnDate}
              placeholder="返程日期"
              style={{ width: "9rem" }}
              onChange={(dateString, date) => { if (date) { setReturnDate(date); clearErr("returnDate"); } }}
            />
          </Field>
        )}
        <Field label="乘客人数" htmlFor="bf-flight-pax">
          <Spinner
            id="bf-flight-pax"
            min={1}
            max={9}
            value={passengers}
            onChange={(v) => setPassengers(v || 1)}
            style={{ width: "6.5rem" }}
          />
        </Field>
        <div className="bf-action">
          <Button status="primary" text="搜索机票" leftIcon={<IconPlusIcPublicSearch iconSize="0.875rem" iconColor={['currentcolor']} />} onClick={submit} />
        </div>
      </div>
    </div>
  );
}

// ── 酒店 ──
function HotelPanel() {
  const [city, setCity] = useState("三亚");
  const [range, setRange] = useState([dayjs().add(5, "day").toDate(), dayjs().add(7, "day").toDate()]);
  const [room, setRoom] = useState("全部房型");
  const [keyword, setKeyword] = useState("");
  const [errors, setErrors] = useState({});
  const [notify, clearNotice, noticeNode] = useNotice();
  const clearErr = (key) => { clearNotice(); setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e)); };

  const submit = () => {
    const next = {};
    if (!city) next.city = "请选择目的地城市";
    if (!range || !range[0] || !range[1]) next.range = "请选择入住与离店日期";
    setErrors(next);
    if (Object.keys(next).length) return;
    notify("success", `已为你找到 128 个 ${city} 的可订酒店`);
  };

  return (
    <div className="bf-pane">
      {noticeNode}
      <div className="bf-grid bf-grid-hotel">
        <Field label="目的地城市" required error={errors.city}>
          <InputSelect
            value={city}
            onChange={(v) => { setCity(v); clearErr("city"); }}
            options={DEST_CITIES}
            onlySelect
            style={{ width: "100%" }}
          />
        </Field>
        <Field label="入住 - 离店" required error={errors.range}>
          <DatePicker
            type="date"
            format="yyyy-MM-dd"
            range={range}
            placeholder="请选择入住与离店日期"
            style={{ width: "13.5rem" }}
            onChange={(dateString, date, target) => {
              // range 模式：target 'from'/'to' 分别收集起止日期
              if (!date) return;
              if (target === "from") setRange([date, range[1]]);
              else if (target === "to") setRange([range[0], date]);
              clearErr("range");
            }}
          />
        </Field>
        <Field label="房型偏好" htmlFor="bf-hotel-room">
          <Select value={room} onChange={setRoom} options={ROOM_OPTIONS} style={{ width: "100%" }} />
        </Field>
        <Field label="关键词" htmlFor="bf-hotel-kw">
          <TextField
            value={keyword}
            onChange={(v) => { clearNotice(); setKeyword(v); }}
            placeholder="酒店名 / 位置 / 品牌"
            style={{ width: "100%" }}
          />
        </Field>
        <div className="bf-action">
          <Button status="primary" text="搜索酒店" leftIcon={<IconPlusIcPublicSearch iconSize="0.875rem" iconColor={['currentcolor']} />} onClick={submit} />
        </div>
      </div>
    </div>
  );
}

// ── 景点门票 ──
function TicketPanel() {
  const [city, setCity] = useState("北京");
  const [scenic, setScenic] = useState("故宫博物院");
  const [date, setDate] = useState(dayjs().add(3, "day").toDate());
  const [type, setType] = useState("成人票");
  const [count, setCount] = useState(2);
  const [errors, setErrors] = useState({});
  const [notify, clearNotice, noticeNode] = useNotice();
  const clearErr = (key) => { clearNotice(); setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e)); };

  const submit = () => {
    const next = {};
    if (!scenic) next.scenic = "请选择景点";
    if (!date) next.date = "请选择游玩日期";
    setErrors(next);
    if (Object.keys(next).length) return;
    notify("success", `已为你找到 36 个 ${scenic} 相关票务产品`);
  };

  return (
    <div className="bf-pane">
      {noticeNode}
      <div className="bf-grid bf-grid-ticket">
        <Field label="城市" required>
          <Select value={city} onChange={(v) => { setCity(v); setScenic(""); }} options={TICKET_CITIES} style={{ width: "100%" }} />
        </Field>
        <Field label="景点" required error={errors.scenic}>
          <Select
            value={scenic}
            onChange={(v) => { setScenic(v); clearErr("scenic"); }}
            options={SCENIC_OPTIONS}
            defaultLabel="请选择景点"
            style={{ width: "100%" }}
          />
        </Field>
        <Field label="游玩日期" required error={errors.date}>
          <DatePicker
            type="date"
            format="yyyy-MM-dd"
            value={date}
            placeholder="游玩日期"
            style={{ width: "9rem" }}
            onChange={(dateString, date) => { if (date) { setDate(date); clearErr("date"); } }}
          />
        </Field>
        <Field label="票种" htmlFor="bf-ticket-type">
          <Select value={type} onChange={setType} options={TICKET_TYPE_OPTIONS} style={{ width: "100%" }} />
        </Field>
        <Field label="购票数量" htmlFor="bf-ticket-count">
          <Spinner
            id="bf-ticket-count"
            min={1}
            max={10}
            value={count}
            onChange={(v) => setCount(v || 1)}
            style={{ width: "6.5rem" }}
          />
        </Field>
        <div className="bf-action">
          <Button status="primary" text="搜索门票" leftIcon={<IconPlusIcPublicSearch iconSize="0.875rem" iconColor={['currentcolor']} />} onClick={submit} />
        </div>
      </div>
    </div>
  );
}

// ── 跟团游 ──
function TourPanel() {
  const [dest, setDest] = useState("昆明");
  const [date, setDate] = useState(dayjs().add(14, "day").toDate());
  const [days, setDays] = useState("6天5晚");
  const [pax, setPax] = useState(2);
  const [errors, setErrors] = useState({});
  const [notify, clearNotice, noticeNode] = useNotice();
  const clearErr = (key) => { clearNotice(); setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e)); };

  const submit = () => {
    const next = {};
    if (!dest) next.dest = "请选择目的地";
    if (!date) next.date = "请选择出发日期";
    setErrors(next);
    if (Object.keys(next).length) return;
    notify("success", `已为你找到 ${dest} ${days} 相关跟团线路 18 条`);
  };

  return (
    <div className="bf-pane">
      {noticeNode}
      <div className="bf-grid bf-grid-tour">
        <Field label="目的地" required error={errors.dest}>
          <InputSelect
            value={dest}
            onChange={(v) => { setDest(v); clearErr("dest"); }}
            options={DEST_CITIES}
            onlySelect
            style={{ width: "100%" }}
          />
        </Field>
        <Field label="出发日期" required error={errors.date}>
          <DatePicker
            type="date"
            format="yyyy-MM-dd"
            value={date}
            placeholder="出发日期"
            style={{ width: "9rem" }}
            onChange={(dateString, date) => { if (date) { setDate(date); clearErr("date"); } }}
          />
        </Field>
        <Field label="行程天数" htmlFor="bf-tour-days">
          <Select value={days} onChange={setDays} options={TOUR_DAYS_OPTIONS} style={{ width: "100%" }} />
        </Field>
        <Field label="出游人数" htmlFor="bf-tour-pax">
          <Spinner
            id="bf-tour-pax"
            min={1}
            max={10}
            value={pax}
            onChange={(v) => setPax(v || 1)}
            style={{ width: "6.5rem" }}
          />
        </Field>
        <div className="bf-action">
          <Button status="primary" text="搜索线路" leftIcon={<IconPlusIcPublicSearch iconSize="0.875rem" iconColor={['currentcolor']} />} onClick={submit} />
        </div>
      </div>
    </div>
  );
}

// antd Tabs items → eview Tab 必须以 TabItem children 驱动（Tab 不接收数组 prop）；
// label 里的 icon 拆到 TabItem.icon，title 保留纯文字
const TAB_ITEMS = [
  { key: "flight", label: "机票", icon: <IconPlusIcPublicPlane iconSize="0.875rem" iconColor={['currentcolor']} />, children: <FlightPanel /> },
  { key: "hotel", label: "酒店", icon: <IconPlusIcPublicBuilding iconSize="0.875rem" iconColor={['currentcolor']} />, children: <HotelPanel /> },
  { key: "ticket", label: "景点门票", icon: <IconPlusIcBpitTicket iconSize="0.875rem" iconColor={['currentcolor']} />, children: <TicketPanel /> },
  { key: "tour", label: "跟团游", icon: <IconPlusIcCarMap iconSize="0.875rem" iconColor={['currentcolor']} />, children: <TourPanel /> },
];

// 英雄区 + 预订表单卡片
export default function HeroSearch() {
  // eview Tab 是 index 驱动：activeKey ↔ index 通过 TAB_ITEMS 桥接
  const [activeKey, setActiveKey] = useState("flight");
  return (
    <section className="hero">
      <div className="hero-inner">
        <h1 className="hero-title">把世界装进你的行囊</h1>
        <p className="hero-subtitle">机票 · 酒店 · 门票 · 跟团游，一站预订，随时随地出发</p>
        <div className="hero-stats">
          {HERO_STATS.map((s) => (
            <div className="hero-stat" key={s.label}>
              <span className="hero-stat-value">{s.value}</span>
              <span className="hero-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="booking-card">
        <Tab
          draggable={false}
          selectedIndex={(TAB_ITEMS || []).findIndex((t) => t.key === activeKey)}
          onClick={(index) => { const t = (TAB_ITEMS || [])[index]; if (t) setActiveKey(t.key); }}
        >
          {(TAB_ITEMS || []).map((t) => (
            <TabItem key={t.key} title={t.label} icon={t.icon}>{t.children}</TabItem>
          ))}
        </Tab>
      </div>
    </section>
  );
}
