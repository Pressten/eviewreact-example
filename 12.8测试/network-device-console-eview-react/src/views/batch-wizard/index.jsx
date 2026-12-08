import { useState } from "react";
import dayjs from "dayjs";
import Steps from "@nce/eview-react/Steps";
import Button from "@nce/eview-react/Button";
import RadioGroup from "@nce/eview-react/RadioGroup";
import CheckboxGroup from "@nce/eview-react/CheckboxGroup";
import Toggle from "@nce/eview-react/Toggle";
import DivMessage from "@nce/eview-react/DivMessage";
import TextField from "@/shared/TextField";
import TextArea from "@/shared/TextArea";
import InputSelect from "@/shared/InputSelect";
import DatePicker from "@/shared/DatePicker";
import IPInput from "@/shared/IPInput";
import FormField from "../../components/form-field/index.jsx";
import {
  DEVICE_MODELS,
  DEPLOY_MODES,
  DEPLOY_LABEL,
  PROTOCOL_OPTIONS,
} from "../../constants/index.jsx";
import { isValidIpv4 } from "../../utils/validate.js";
import "./index.css";

function createInitialForm() {
  return {
    deviceName: "",
    model: null,
    deployMode: "local",
    ip: "",
    remark: "",
    protocols: [],
    collect: true,
    firstOnline: null, // native Date（eview DatePicker value 为 Date，不再用 dayjs 对象）
    window: null, // [Date, Date] | null
  };
}

// 面板二「批量新增向导」— Steps 三步向导，可回跳
export default function BatchWizard() {
  const [current, setCurrent] = useState(0);
  const [form, setForm] = useState(createInitialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState(null);

  // eview 选项字段 label→text
  const modelOptions = DEVICE_MODELS.map((m) => ({ value: m, text: m }));
  const deployData = DEPLOY_MODES.map((m) => ({ value: m.value, text: m.label }));
  const protocolData = PROTOCOL_OPTIONS.map((p) => ({ value: p, text: p }));

  const setField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setNotice(null); // 输入即关闭提示浮层，规避 DivMessage 与输入组件的焦点竞争
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validateStep = (step) => {
    const next = {};
    if (step === 0) {
      if (!form.deviceName.trim()) next.deviceName = "请输入设备名称";
      if (!form.model) next.model = "请选择设备型号";
      if (!form.ip.trim()) next.ip = "请输入管理 IP";
      else if (!isValidIpv4(form.ip)) next.ip = "IP 地址格式不正确，请输入完整的 IPv4 地址";
    }
    if (step === 1) {
      if (!form.protocols.length) next.protocols = "请至少选择一种接入协议";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  // 步骤条回跳（仅允许回退）— Steps onClick(index) 参数是下标
  const jumpTo = (step) => {
    if (step < current) {
      setErrors({});
      setCurrent(step);
    }
  };

  const goNext = () => {
    if (validateStep(current)) {
      setCurrent((c) => Math.min(c + 1, 2));
    }
  };

  const goPrev = () => {
    setErrors({});
    setCurrent((c) => Math.max(c - 1, 0));
  };

  // 提交 — 处理中一秒后成功提示并回到第 1 步（Button 无 loading，用 disabled+文案切换表达）
  const handleSubmit = () => {
    if (submitting) return;
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setNotice({
        type: "success",
        text: `设备 ${form.deviceName.trim() || "新设备"} 提交成功，已进入开通流程`,
        key: Date.now(),
      });
      setForm(createInitialForm());
      setErrors({});
      setCurrent(0);
    }, 1000);
  };

  return (
    <div className="wizard-card">
      <Steps
        className="wizard-steps"
        currentStep={current}
        onClick={jumpTo}
        labelPlacement="horizontal"
        data={[{ text: "基本信息", value: 0 }, { text: "网络配置", value: 1 }, { text: "确认提交", value: 2 }]}
      />

      <div className="wizard-body">
        {current === 0 && (
          <div className="wizard-form">
            <FormField label="设备名称" required error={errors.deviceName}>
              <TextField
                placeholder="请输入设备名称"
                value={form.deviceName}
                onChange={(v) => setField("deviceName", v)}
              />
            </FormField>
            <FormField label="设备型号" required error={errors.model}>
              <div style={{ width: "18rem" }}>
                <InputSelect
                  onlySelect
                  enableClear
                  placeholder="选择设备型号"
                  options={modelOptions}
                  value={form.model}
                  onChange={(v) => setField("model", v)}
                  style={{ width: "18rem" }}
                />
              </div>
            </FormField>
            <FormField label="部署方式">
              <RadioGroup
                data={deployData}
                isControlled
                value={form.deployMode}
                onChange={(a, b, event) => setField("deployMode", a === form.deployMode ? b : a)}
              />
            </FormField>
            <FormField label="管理 IP" required error={errors.ip} htmlFor="wizard-ip">
              <IPInput
                id="wizard-ip"
                type="v4"
                value={form.ip}
                hintType="tip"
                validator={(v) => ({
                  result: !v || isValidIpv4(v),
                  message: "IP 地址格式不正确，请输入完整的 IPv4 地址",
                })}
                onChange={(v) => setField("ip", v)}
                style={{ width: "14rem" }}
              />
            </FormField>
            <FormField label="备注">
              <TextArea
                rows={3}
                maxLength={200}
                placeholder="请输入备注（可选，最多 200 字）"
                value={form.remark}
                onChange={(targetValue) => setField("remark", targetValue)}
              />
            </FormField>
          </div>
        )}

        {current === 1 && (
          <div className="wizard-form">
            <FormField label="接入协议" error={errors.protocols}>
              <CheckboxGroup
                data={protocolData}
                value={form.protocols}
                onChange={(v) => setField("protocols", v)}
              />
            </FormField>
            <FormField label="采集开关">
              <div className="inline-control">
                <Toggle data={[false, true]} toggled={form.collect} onToggle={(v) => setField("collect", v)} />
                <span className="form-field-note">开启后设备数据将自动上报</span>
              </div>
            </FormField>
            <FormField label="首次上线">
              <DatePicker
                type="date"
                format="yyyy-MM-dd"
                placeholder="选择首次上线日期"
                value={form.firstOnline || undefined}
                onChange={(dateString, date) => {
                  if (date) setField("firstOnline", date);
                }}
                style={{ width: "14rem" }}
              />
            </FormField>
            <FormField label="维护窗口">
              <DatePicker
                type="date"
                format="yyyy-MM-dd"
                range={form.window || []}
                onChange={(dateString, date, target) => {
                  if (!date) return;
                  if (target === "from") {
                    setField("window", [date, form.window?.[1] || null]);
                  } else if (target === "to") {
                    setField("window", [form.window?.[0] || null, date]);
                  }
                }}
                style={{ width: "20rem" }}
              />
            </FormField>
          </div>
        )}

        {current === 2 && (
          <div className="wizard-confirm">
            <div className="confirm-card">
              <div className="confirm-card-title">基本信息</div>
              <dl className="confirm-grid">
                <div className="confirm-item">
                  <dt>设备名称</dt>
                  <dd>{form.deviceName.trim() || "—"}</dd>
                </div>
                <div className="confirm-item">
                  <dt>设备型号</dt>
                  <dd>{form.model || "—"}</dd>
                </div>
                <div className="confirm-item">
                  <dt>部署方式</dt>
                  <dd>{DEPLOY_LABEL[form.deployMode] || "—"}</dd>
                </div>
                <div className="confirm-item">
                  <dt>管理 IP</dt>
                  <dd>{form.ip.trim() || "—"}</dd>
                </div>
                <div className="confirm-item confirm-item-wide">
                  <dt>备注</dt>
                  <dd>{form.remark || "—"}</dd>
                </div>
              </dl>
            </div>
            <div className="confirm-card">
              <div className="confirm-card-title">网络配置</div>
              <dl className="confirm-grid">
                <div className="confirm-item">
                  <dt>接入协议</dt>
                  <dd>{form.protocols.length ? form.protocols.join("、") : "—"}</dd>
                </div>
                <div className="confirm-item">
                  <dt>采集开关</dt>
                  <dd>{form.collect ? "开启" : "关闭"}</dd>
                </div>
                <div className="confirm-item">
                  <dt>首次上线</dt>
                  <dd>{form.firstOnline ? dayjs(form.firstOnline).format("YYYY-MM-DD") : "—"}</dd>
                </div>
                <div className="confirm-item">
                  <dt>维护窗口</dt>
                  <dd>
                    {form.window?.[0] && form.window?.[1]
                      ? `${dayjs(form.window[0]).format("YYYY-MM-DD")} 至 ${dayjs(form.window[1]).format("YYYY-MM-DD")}`
                      : "—"}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        )}
      </div>

      <div className="wizard-footer">
        {current > 0 && <Button text="上一步" onClick={goPrev} />}
        {current < 2 && <Button status="primary" text="下一步" onClick={goNext} />}
        {current === 2 && (
          <Button status="primary" text={submitting ? "提交中..." : "提交"} disabled={submitting} onClick={handleSubmit} />
        )}
      </div>

      {notice ? (
        <div style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 1050 }}>
          <DivMessage
            key={notice.key}
            display
            type={notice.type}
            text={notice.text}
            onClose={() => setNotice(null)}
          />
        </div>
      ) : null}
    </div>
  );
}
