import { useEffect, useState } from "react";
import dayjs from "dayjs";
import Dialog from "@nce/eview-react/Dialog";
import RadioGroup from "@nce/eview-react/RadioGroup";
import Toggle from "@nce/eview-react/Toggle";
import TextField from "@/shared/TextField";
import TextArea from "@/shared/TextArea";
import Spinner from "@/shared/Spinner";
import DatePicker from "@/shared/DatePicker";
import IPInput from "@/shared/IPInput";
import FormField from "../../components/form-field/index.jsx";
import { REPORT_FREQ_OPTIONS } from "../../constants/index.jsx";
import { isValidIpv4 } from "../../utils/validate.js";

// 编辑设备弹窗 — 纯 H5 表单骨架 + eview 受控输入组件，校验失败用 FormField error 文案展示
export default function EditDeviceModal({ device, onClose, onSave }) {
  const [values, setValues] = useState(null);
  const [errors, setErrors] = useState({});

  // 打开时以当前行数据初始化（DatePicker value 为 native Date，不再用 dayjs 对象）
  useEffect(() => {
    if (device) {
      setValues({
        deviceName: device.deviceName ?? "",
        ip: device.ip ?? "",
        ports: device.ports ?? 24,
        remark: device.remark ?? "",
        reportFreq: device.reportFreq ?? 30,
        snmp: Boolean(device.snmp),
        maintenanceDate: device.maintenanceDate ? new Date(device.maintenanceDate) : null,
        maintenanceWindow: device.maintenanceWindow
          ? [new Date(device.maintenanceWindow[0]), new Date(device.maintenanceWindow[1])]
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
      maintenanceDate: values.maintenanceDate ? dayjs(values.maintenanceDate).format("YYYY-MM-DD") : "",
      maintenanceWindow: values.maintenanceWindow?.[0] && values.maintenanceWindow?.[1]
        ? values.maintenanceWindow.map((d) => dayjs(d).format("YYYY-MM-DD"))
        : [],
    });
  };

  // eview 选项字段 label→text
  const reportFreqData = REPORT_FREQ_OPTIONS.map((o) => ({ value: o.value, text: o.label }));

  return (
    <Dialog
      isOpen={Boolean(device)}
      title="编辑设备"
      size={["36rem", "auto"]}
      style={{ maxHeight: "80vh" }}
      onClose={onClose}
      buttons={[
        { text: "取消", onClick: onClose },
        { text: "确定", status: "primary", onClick: handleSubmit },
      ]}
    >
      <div className="edit-form">
        <FormField label="设备名称" required error={errors.deviceName}>
          <TextField
            placeholder="请输入设备名称"
            value={values.deviceName}
            onChange={(v) => setField("deviceName", v)}
          />
        </FormField>

        <FormField label="管理 IP" required error={errors.ip} htmlFor="edit-ip">
          <IPInput
            id="edit-ip"
            type="v4"
            value={values.ip}
            hintType="tip"
            validator={(v) => ({
              result: !v || isValidIpv4(v),
              message: "IP 地址格式不正确，请输入完整的 IPv4 地址",
            })}
            onChange={(v) => setField("ip", v)}
            style={{ width: "14rem" }}
          />
        </FormField>

        <FormField label="端口数" required error={errors.ports}>
          <div className="inline-control">
            <Spinner
              id="edit-ports"
              min={1}
              max={65536}
              step={1}
              value={values.ports}
              doNotFocusWhenValueUpdate
              onChange={(v) => setField("ports", v)}
              style={{ width: "8rem" }}
            />
            <span className="form-field-note">取值范围 1 - 65536</span>
          </div>
        </FormField>

        <FormField label="备注">
          <TextArea
            rows={3}
            maxLength={200}
            placeholder="请输入备注（可选，最多 200 字）"
            value={values.remark}
            onChange={(targetValue) => setField("remark", targetValue)}
          />
        </FormField>

        <FormField label="上报频率">
          <RadioGroup
            data={reportFreqData}
            isControlled
            value={values.reportFreq}
            onChange={(a, b, event) => setField("reportFreq", a === values.reportFreq ? b : a)}
          />
        </FormField>

        <FormField label="SNMP 采集">
          <Toggle data={[false, true]} toggled={values.snmp} onToggle={(v) => setField("snmp", v)} />
        </FormField>

        <FormField label="维保日期">
          <DatePicker
            type="date"
            format="yyyy-MM-dd"
            placeholder="选择维保到期日"
            value={values.maintenanceDate || undefined}
            onChange={(dateString, date) => {
              if (date) setField("maintenanceDate", date);
            }}
            style={{ width: "14rem" }}
          />
        </FormField>

        <FormField label="维保窗口">
          <DatePicker
            type="date"
            format="yyyy-MM-dd"
            range={values.maintenanceWindow || []}
            onChange={(dateString, date, target) => {
              if (!date) return;
              if (target === "from") {
                setField("maintenanceWindow", [date, values.maintenanceWindow?.[1] || null]);
              } else if (target === "to") {
                setField("maintenanceWindow", [values.maintenanceWindow?.[0] || null, date]);
              }
            }}
            style={{ width: "20rem" }}
          />
        </FormField>
      </div>
    </Dialog>
  );
}
