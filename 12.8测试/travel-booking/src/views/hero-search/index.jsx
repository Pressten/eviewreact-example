import { useState } from "react";
import dayjs from "dayjs";
import { Tabs, Select, DatePicker, InputNumber, Input, Button, Segmented, message } from "antd";
import { Icon } from "../../../public/shared/icon.jsx";
import { DEPART_CITIES, DEST_CITIES, TICKET_CITIES } from "../../constants/index.js";
import "./index.css";

const { RangePicker } = DatePicker;

const HERO_STATS = [
  { value: "286", label: "覆盖目的地" },
  { value: "1,240万", label: "累计服务出行人次" },
  { value: "98.2%", label: "用户好评率" },
];

const ROOM_OPTIONS = ["全部房型", "大床房", "双床房", "亲子套房", "湖景房", "海景房"].map((r) => ({ label: r, value: r }));
const SCENIC_OPTIONS = ["故宫博物院", "上海迪士尼度假区", "秦始皇帝陵博物院", "哈尔滨冰雪大世界", "九寨沟风景区", "杭州西湖游船"].map((s) => ({ label: s, value: s }));
const TICKET_TYPE_OPTIONS = ["成人票", "儿童票", "优待票（老人/学生）", "家庭套票"].map((t) => ({ label: t, value: t }));
const TOUR_DAYS_OPTIONS = ["3天2晚", "4天3晚", "5天4晚", "6天5晚", "7天6晚"].map((d) => ({ label: d, value: d }));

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
  const [departDate, setDepartDate] = useState(dayjs().add(5, "day"));
  const [returnDate, setReturnDate] = useState(dayjs().add(9, "day"));
  const [passengers, setPassengers] = useState(2);
  const [errors, setErrors] = useState({});
  const round = tripType === "往返";
  const clearErr = (key) => setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));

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
    if (round && departDate && returnDate && returnDate.isBefore(departDate, "day")) {
      next.returnDate = "返程日期不能早于出发日期";
    }
    setErrors(next);
    if (Object.keys(next).length) return;
    message.success(`已为你找到 ${round ? 46 : 38} 个 ${from} → ${to} 的机票产品`);
  };

  return (
    <div className="bf-pane">
      <Segmented options={["单程", "往返"]} value={tripType} onChange={setTripType} className="bf-trip-type" />
      <div className={`bf-grid bf-grid-flight${round ? "" : " is-oneway"}`}>
        <Field label="出发城市" required htmlFor="bf-flight-from" error={errors.from}>
          <Select
            id="bf-flight-from"
            value={from}
            onChange={(v) => { setFrom(v); clearErr("from"); }}
            options={DEPART_CITIES}
            showSearch
            optionFilterProp="label"
            style={{ width: "100%" }}
          />
        </Field>
        <div className="bf-swap-cell">
          <span className="bf-swap" onClick={swap} title="交换出发与目的地">
            <Icon name="arrow-right-left" size="0.875rem" />
          </span>
        </div>
        <Field label="目的地" required htmlFor="bf-flight-to" error={errors.to}>
          <Select
            id="bf-flight-to"
            value={to}
            onChange={(v) => { setTo(v); clearErr("to"); }}
            options={DEST_CITIES}
            showSearch
            optionFilterProp="label"
            style={{ width: "100%" }}
          />
        </Field>
        <Field label="出发日期" required htmlFor="bf-flight-depart" error={errors.departDate}>
          <DatePicker
            id="bf-flight-depart"
            value={departDate}
            onChange={(v) => { setDepartDate(v); clearErr("departDate"); }}
            format="YYYY-MM-DD"
            placeholder="出发日期"
            style={{ width: "9rem" }}
          />
        </Field>
        {round && (
          <Field label="返程日期" required htmlFor="bf-flight-return" error={errors.returnDate}>
            <DatePicker
              id="bf-flight-return"
              value={returnDate}
              onChange={(v) => { setReturnDate(v); clearErr("returnDate"); }}
              format="YYYY-MM-DD"
              placeholder="返程日期"
              style={{ width: "9rem" }}
            />
          </Field>
        )}
        <Field label="乘客人数" htmlFor="bf-flight-pax">
          <InputNumber
            id="bf-flight-pax"
            mode="spinner"
            variant="outlined"
            min={1}
            max={9}
            value={passengers}
            onChange={(v) => setPassengers(v || 1)}
            style={{ width: "6.5rem" }}
          />
        </Field>
        <div className="bf-action">
          <Button type="primary" icon={<Icon name="search" size="0.875rem" />} onClick={submit}>搜索机票</Button>
        </div>
      </div>
    </div>
  );
}

// ── 酒店 ──
function HotelPanel() {
  const [city, setCity] = useState("三亚");
  const [range, setRange] = useState([dayjs().add(5, "day"), dayjs().add(7, "day")]);
  const [room, setRoom] = useState("全部房型");
  const [keyword, setKeyword] = useState("");
  const [errors, setErrors] = useState({});
  const clearErr = (key) => setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));

  const submit = () => {
    const next = {};
    if (!city) next.city = "请选择目的地城市";
    if (!range || !range[0] || !range[1]) next.range = "请选择入住与离店日期";
    setErrors(next);
    if (Object.keys(next).length) return;
    message.success(`已为你找到 128 个 ${city} 的可订酒店`);
  };

  return (
    <div className="bf-pane">
      <div className="bf-grid bf-grid-hotel">
        <Field label="目的地城市" required htmlFor="bf-hotel-city" error={errors.city}>
          <Select
            id="bf-hotel-city"
            value={city}
            onChange={(v) => { setCity(v); clearErr("city"); }}
            options={DEST_CITIES}
            showSearch
            optionFilterProp="label"
            style={{ width: "100%" }}
          />
        </Field>
        <Field label="入住 - 离店" required htmlFor="bf-hotel-range" error={errors.range}>
          <RangePicker
            id="bf-hotel-range"
            value={range}
            onChange={(v) => { setRange(v); clearErr("range"); }}
            format="MM-DD"
            placeholders={["入住日期", "离店日期"]}
            style={{ width: "13.5rem" }}
          />
        </Field>
        <Field label="房型偏好" htmlFor="bf-hotel-room">
          <Select id="bf-hotel-room" value={room} onChange={setRoom} options={ROOM_OPTIONS} style={{ width: "100%" }} />
        </Field>
        <Field label="关键词" htmlFor="bf-hotel-kw">
          <Input
            id="bf-hotel-kw"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="酒店名 / 位置 / 品牌"
            allowClear
            style={{ width: "100%" }}
          />
        </Field>
        <div className="bf-action">
          <Button type="primary" icon={<Icon name="search" size="0.875rem" />} onClick={submit}>搜索酒店</Button>
        </div>
      </div>
    </div>
  );
}

// ── 景点门票 ──
function TicketPanel() {
  const [city, setCity] = useState("北京");
  const [scenic, setScenic] = useState("故宫博物院");
  const [date, setDate] = useState(dayjs().add(3, "day"));
  const [type, setType] = useState("成人票");
  const [count, setCount] = useState(2);
  const [errors, setErrors] = useState({});
  const clearErr = (key) => setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));

  const submit = () => {
    const next = {};
    if (!scenic) next.scenic = "请选择景点";
    if (!date) next.date = "请选择游玩日期";
    setErrors(next);
    if (Object.keys(next).length) return;
    message.success(`已为你找到 36 个 ${scenic} 相关票务产品`);
  };

  return (
    <div className="bf-pane">
      <div className="bf-grid bf-grid-ticket">
        <Field label="城市" required htmlFor="bf-ticket-city">
          <Select id="bf-ticket-city" value={city} onChange={(v) => { setCity(v); setScenic(""); }} options={TICKET_CITIES} style={{ width: "100%" }} />
        </Field>
        <Field label="景点" required htmlFor="bf-ticket-scenic" error={errors.scenic}>
          <Select
            id="bf-ticket-scenic"
            value={scenic}
            onChange={(v) => { setScenic(v); clearErr("scenic"); }}
            options={SCENIC_OPTIONS}
            placeholder="请选择景点"
            style={{ width: "100%" }}
          />
        </Field>
        <Field label="游玩日期" required htmlFor="bf-ticket-date" error={errors.date}>
          <DatePicker
            id="bf-ticket-date"
            value={date}
            onChange={(v) => { setDate(v); clearErr("date"); }}
            format="YYYY-MM-DD"
            placeholder="游玩日期"
            style={{ width: "9rem" }}
          />
        </Field>
        <Field label="票种" htmlFor="bf-ticket-type">
          <Select id="bf-ticket-type" value={type} onChange={setType} options={TICKET_TYPE_OPTIONS} style={{ width: "100%" }} />
        </Field>
        <Field label="购票数量" htmlFor="bf-ticket-count">
          <InputNumber
            id="bf-ticket-count"
            mode="spinner"
            variant="outlined"
            min={1}
            max={10}
            value={count}
            onChange={(v) => setCount(v || 1)}
            style={{ width: "6.5rem" }}
          />
        </Field>
        <div className="bf-action">
          <Button type="primary" icon={<Icon name="search" size="0.875rem" />} onClick={submit}>搜索门票</Button>
        </div>
      </div>
    </div>
  );
}

// ── 跟团游 ──
function TourPanel() {
  const [dest, setDest] = useState("昆明");
  const [date, setDate] = useState(dayjs().add(14, "day"));
  const [days, setDays] = useState("6天5晚");
  const [pax, setPax] = useState(2);
  const [errors, setErrors] = useState({});
  const clearErr = (key) => setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));

  const submit = () => {
    const next = {};
    if (!dest) next.dest = "请选择目的地";
    if (!date) next.date = "请选择出发日期";
    setErrors(next);
    if (Object.keys(next).length) return;
    message.success(`已为你找到 ${dest} ${days} 相关跟团线路 18 条`);
  };

  return (
    <div className="bf-pane">
      <div className="bf-grid bf-grid-tour">
        <Field label="目的地" required htmlFor="bf-tour-dest" error={errors.dest}>
          <Select
            id="bf-tour-dest"
            value={dest}
            onChange={(v) => { setDest(v); clearErr("dest"); }}
            options={DEST_CITIES}
            showSearch
            optionFilterProp="label"
            style={{ width: "100%" }}
          />
        </Field>
        <Field label="出发日期" required htmlFor="bf-tour-date" error={errors.date}>
          <DatePicker
            id="bf-tour-date"
            value={date}
            onChange={(v) => { setDate(v); clearErr("date"); }}
            format="YYYY-MM-DD"
            placeholder="出发日期"
            style={{ width: "9rem" }}
          />
        </Field>
        <Field label="行程天数" htmlFor="bf-tour-days">
          <Select id="bf-tour-days" value={days} onChange={setDays} options={TOUR_DAYS_OPTIONS} style={{ width: "100%" }} />
        </Field>
        <Field label="出游人数" htmlFor="bf-tour-pax">
          <InputNumber
            id="bf-tour-pax"
            mode="spinner"
            variant="outlined"
            min={1}
            max={10}
            value={pax}
            onChange={(v) => setPax(v || 1)}
            style={{ width: "6.5rem" }}
          />
        </Field>
        <div className="bf-action">
          <Button type="primary" icon={<Icon name="search" size="0.875rem" />} onClick={submit}>搜索线路</Button>
        </div>
      </div>
    </div>
  );
}

const TAB_ITEMS = [
  { key: "flight", label: <span className="bf-tab-label"><Icon name="plane" size="0.875rem" />机票</span>, children: <FlightPanel /> },
  { key: "hotel", label: <span className="bf-tab-label"><Icon name="hotel" size="0.875rem" />酒店</span>, children: <HotelPanel /> },
  { key: "ticket", label: <span className="bf-tab-label"><Icon name="ticket" size="0.875rem" />景点门票</span>, children: <TicketPanel /> },
  { key: "tour", label: <span className="bf-tab-label"><Icon name="map" size="0.875rem" />跟团游</span>, children: <TourPanel /> },
];

// 英雄区 + 预订表单卡片
export default function HeroSearch() {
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
        <Tabs defaultActiveKey="flight" items={TAB_ITEMS} />
      </div>
    </section>
  );
}
