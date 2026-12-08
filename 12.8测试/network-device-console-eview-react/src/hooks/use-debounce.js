import { useEffect, useState } from "react";

// 防抖 Hook — 值变化后延迟 delay 毫秒再生效（设备列表搜索 300ms 防抖）
export function useDebouncedValue(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delay);
    return () => window.clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
