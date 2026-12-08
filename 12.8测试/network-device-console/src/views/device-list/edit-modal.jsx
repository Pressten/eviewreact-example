import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { Modal, Button, Input, InputNumber, Radio, Switch, DatePicker } from "antd";
import IpInput from "../../../public/shared/ip-input.jsx";
import FormField from "../../components/form-field/index.jsx";
import { REPORT_FREQ_OPTIONS } from "../../constants/index.js";
import { isValidIpv4 } from "../../utils/validate.js";

// 编辑设备弹窗 — 纯 H5 表单骨架 + antd 受控输入组件，校验失败用组件自带 status="error" 展示
export default function EditDeviceModal({ device, onClose, onSave }) {
  const [values, setValues] = useState(null);
  const [errors, setErrors] = useState({});

  // 打开时以当前行数据初始化
  useEffect(() => {
    if (device) {
      setValues({
        deviceName: device.deviceName ?? "",
        ip: device.ip ?? "",
        ports: device.ports ?? 24,
        remark: device.remark ?? "",
        reportFreq: device.reportFreq ?? 30,
        snmp: Boolean(device.snmp),
        maintenanceDate: device.maintenanceDate ? dayjs(device.maintenanceDate) : null,
        maintenanceWindow: device.maintenanceWindow
          ? [dayjs(device.maintenanceWindow[0]), dayjs(device.maintenanceWindow[1])]
          : null,
      });
      setErrors({});
    }
  }, [device]);

  if (!device || !values) return null;

  const setField = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validate = () => {
    const next = {};
    if (!values.deviceName.trim()) {
      next.deviceName = "请输入设备名称";
    }
    if (!values.ip.trim()) {
      next.ip = "请输入管理 IP";
    } else if (!isValidIpv4(values.ip)) {
      next.ip = "IP 地址格式不正确，请输入完整的 IPv4 地址";
    }
    if (values.ports === null || values.ports === undefined || values.ports === "") {
      next.ports = "请输入端口数";
    } else if (!Number.isInteger(values.ports) || values.ports < 1 || values.ports > 65536) {
      next.ports = "端口数范围为 1 - 65536";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSave({
      ...device,
      deviceName: values.deviceName.trim(),
      ip: values.ip.trim(),
      ports: values.ports,
      remark: values.remark,
      reportFreq: values.reportFreq,
      snmp: values.snmp,
      maintenanceDate: values.maintenanceDate ? values.maintenanceDate.format("YYYY-MM-DD") : "",
      maintenanceWindow: values.maintenanceWindow
        ? values.maintenanceWindow.map((d) => d.format("YYYY-MM-DD"))
        : [],
    });
  };

  return (
    <Modal
      open={Boolean(device)}
      title="编辑设备"
      centered
      width="36rem"
      destroyOnHidden
      onCancel={onClose}
      footer={[
        <Button key="cancel" onClick={onClose}>
          取消
        </Button>,
        <Button key="ok" type="primary" onClick={handleSubmit}>
          确定
        </Button>,
      ]}
    >
      <div className="edit-form">
        <FormField label="设备名称" required error={errors.deviceName} htmlFor="edit-name">
          <Input
            id="edit-name"
            placeholder="请输入设备名称"
            value={values.deviceName}
            status={errors.deviceName ? "error" : undefined}
            onChange={(e) => setField("deviceName", e.target.value)}
          />
        </FormField>

        <FormField label="管理 IP" required error={errors.ip} htmlFor="edit-ip">
          <IpInput
            id="edit-ip"
            type="ipv4"
            value={values.ip}
            status={errors.ip ? "error" : undefined}
            onChange={(v) => setField("ip", v)}
            style={{ width: "14rem" }}
          />
        </FormField>

        <FormField label="端口数" required error={errors.ports} htmlFor="edit-ports">
          <div className="inline-control">
            <InputNumber
              id="edit-ports"
              mode="spinner"
              variant="outlined"
              min={1}
              max={65536}
              step={1}
              value={values.ports}
              status={errors.ports ? "error" : undefined}
              onChange={(v) => setField("ports", v)}
              style={{ width: "8rem" }}
            />
            <span className="form-field-note">取值范围 1 - 65536</span>
          </div>
        </FormField>

        <FormField label="备注" htmlFor="edit-remark">
          <Input.TextArea
            id="edit-remark"
            rows={3}
            maxLength={200}
            showCount
            placeholder="请输入备注（可选，最多 200 字）"
            value={values.remark}
            onChange={(e) => setField("remark", e.target.value)}
          />
        </FormField>

        <FormField label="上报频率">
          <Radio.Group
            options={REPORT_FREQ_OPTIONS}
            value={values.reportFreq}
            onChange={(e) => setField("reportFreq", e.target.value)}
          />
        </FormField>

        <FormField label="SNMP 采集">
          <Switch checked={values.snmp} onChange={(v) => setField("snmp", v)} />
        </FormField>

        <FormField label="维保日期" htmlFor="edit-maint-date">
          <DatePicker
            id="edit-maint-date"
            format="YYYY-MM-DD"
            placeholder="选择维保到期日"
            value={values.maintenanceDate}
            onChange={(d) => setField("maintenanceDate", d)}
            style={{ width: "14rem" }}
          />
        </FormField>

        <FormField label="维保窗口">
          <DatePicker.RangePicker
            format="YYYY-MM-DD"
            value={values.maintenanceWindow}
            onChange={(d) => setField("maintenanceWindow", d)}
            style={{ width: "20rem" }}
          />
        </FormField>
      </div>
    </Modal>
  );
}
