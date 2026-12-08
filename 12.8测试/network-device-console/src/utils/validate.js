// IPv4 地址合法性校验（编辑弹窗 / 新增向导共用）
export const IPV4_PATTERN = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;

export function isValidIpv4(value) {
  return IPV4_PATTERN.test(String(value ?? "").trim());
}
