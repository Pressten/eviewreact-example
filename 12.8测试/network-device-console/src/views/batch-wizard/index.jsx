import { useState } from "react";
import { Steps, Button, Input, Select, Radio, Checkbox, Switch, DatePicker, message } from "antd";
import IpInput from "../../../public/shared/ip-input.jsx";
import FormField from "../../components/form-field/index.jsx";
import {
  DEVICE_MODELS,
  DEPLOY_MODES,
  DEPLOY_LABEL,
  PROTOCOL_OPTIONS,
} from "../../constants/index.js";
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
    firstOnline: null,
    window: null,
  };
}

// 面板二「批量新增向导」— Steps 三步向导，可回跳
export default function BatchWizard() {
  const [current, setCurrent] = useState(0);
  const [form, setForm] = useState(createInitialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const modelOptions = DEVICE_MODELS.map((m) => ({ value: m, label: m }));

  const setField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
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

  // 步骤条回跳（仅允许回退）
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

  // 提交 — loading 一秒后成功提示并回到第 1 步
  const handleSubmit = () => {
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      message.success(`设备 ${form.deviceName.trim() || "新设备"} 提交成功，已进入开通流程`);
      setForm(createInitialForm());
      setErrors({});
      setCurrent(0);
    }, 1000);
  };

  return (
    <div className="wizard-card">
      <Steps
        className="wizard-steps"
        current={current}
        onChange={jumpTo}
        items={[{ title: "基本信息" }, { title: "网络配置" }, { title: "确认提交" }]}
      />

      <div className="wizard-body">
        {current === 0 && (
          <div className="wizard-form">
            <FormField label="设备名称" required error={errors.deviceName} htmlFor="wizard-name">
              <Input
                id="wizard-name"
                placeholder="请输入设备名称"
                value={form.deviceName}
                status={errors.deviceName ? "error" : undefined}
                onChange={(e) => setField("deviceName", e.target.value)}
              />
            </FormField>
            <FormField label="设备型号" required error={errors.model} htmlFor="wizard-model">
              <Select
                id="wizard-model"
                showSearch
                allowClear
                placeholder="选择设备型号"
                optionFilterProp="label"
                options={modelOptions}
                value={form.model}
                status={errors.model ? "error" : undefined}
                onChange={(v) => setField("model", v)}
                style={{ width: "18rem" }}
              />
            </FormField>
            <FormField label="部署方式">
              <Radio.Group
                options={DEPLOY_MODES}
                value={form.deployMode}
                onChange={(e) => setField("deployMode", e.target.value)}
              />
            </FormField>
            <FormField label="管理 IP" required error={errors.ip} htmlFor="wizard-ip">
              <IpInput
                id="wizard-ip"
                type="ipv4"
                value={form.ip}
                status={errors.ip ? "error" : undefined}
                onChange={(v) => setField("ip", v)}
                style={{ width: "14rem" }}
              />
            </FormField>
            <FormField label="备注" htmlFor="wizard-remark">
              <Input.TextArea
                id="wizard-remark"
                rows={3}
                maxLength={200}
                showCount
                placeholder="请输入备注（可选，最多 200 字）"
                value={form.remark}
                onChange={(e) => setField("remark", e.target.value)}
              />
            </FormField>
          </div>
        )}

        {current === 1 && (
          <div className="wizard-form">
            <FormField label="接入协议" error={errors.protocols}>
              <Checkbox.Group
                options={PROTOCOL_OPTIONS}
                value={form.protocols}
                onChange={(v) => setField("protocols", v)}
              />
            </FormField>
            <FormField label="采集开关">
              <div className="inline-control">
                <Switch checked={form.collect} onChange={(v) => setField("collect", v)} />
                <span className="form-field-note">开启后设备数据将自动上报</span>
              </div>
            </FormField>
            <FormField label="首次上线" htmlFor="wizard-first-online">
              <DatePicker
                id="wizard-first-online"
                format="YYYY-MM-DD"
                placeholder="选择首次上线日期"
                value={form.firstOnline}
                onChange={(d) => setField("firstOnline", d)}
                style={{ width: "14rem" }}
              />
            </FormField>
            <FormField label="维护窗口">
              <DatePicker.RangePicker
                format="YYYY-MM-DD"
                value={form.window}
                onChange={(d) => setField("window", d)}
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
                  <dd>{form.firstOnline ? form.firstOnline.format("YYYY-MM-DD") : "—"}</dd>
                </div>
                <div className="confirm-item">
                  <dt>维护窗口</dt>
                  <dd>
                    {form.window
                      ? `${form.window[0].format("YYYY-MM-DD")} 至 ${form.window[1].format("YYYY-MM-DD")}`
                      : "—"}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        )}
      </div>

      <div className="wizard-footer">
        {current > 0 && <Button onClick={goPrev}>上一步</Button>}
        {current < 2 && (
          <Button type="primary" onClick={goNext}>
            下一步
          </Button>
        )}
        {current === 2 && (
          <Button type="primary" loading={submitting} onClick={handleSubmit}>
            提交
          </Button>
        )}
      </div>
    </div>
  );
}
