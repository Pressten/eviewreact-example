import dayjs from "dayjs";
import { WEEK_LABELS } from "../constants/index.js";

// 千分位金额
export function formatPrice(value) {
  return Number(value).toLocaleString("zh-CN");
}

// 日期 → "12-12 周五"
export function formatWeekDate(date) {
  const d = dayjs(date);
  return `${d.format("MM-DD")} ${WEEK_LABELS[d.day()]}`;
}

// 日期 → "12月12日"
export function formatCnDate(date) {
  return dayjs(date).format("M月D日");
}

// 数量 → "3.2万"
export function formatCount(n) {
  if (n >= 10000) return `${(n / 10000).toFixed(1)}万`;
  return `${n}`;
}
