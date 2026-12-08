import { useMemo, useState } from "react";
import { IconPlusIcCarRotateRight, IconPlusIcPublicCopy, IconPlusIcPublicEllipsis, IconPlusIcPublicSearch, IconPlusIcPublicTransverseRectangleTemplate, IconPlusIcPublicTrash } from '@hui/icon-plus';
import TextField from "@/shared/TextField";
import InputSelect from "@/shared/InputSelect";
import MultipleSelect from "@/shared/MultipleSelect";
import SelectCard from "@nce/eview-react/SelectCard";
import Table from "@/shared/Table";
import Tag from "@/shared/Tag";
import Badge from "@nce/eview-react/Badge";
import DropDown from "@nce/eview-react/DropDown";
import MessageDialog from "@nce/eview-react/MessageDialog";
import DivMessage from "@nce/eview-react/DivMessage";
import { DEVICES } from "../../mock/devices.js";
import {
  DEVICE_MODELS,
  DEVICE_TAGS,
  STATUS_FILTER,
  STATUS_META,
  PAGE_SIZE,
  ACKABLE_DEVICE_ID,
} from "../../constants/index.jsx";
import { useDebouncedValue } from "../../hooks/use-debounce.js";
import EditDeviceModal from "./edit-modal.jsx";
import "./index.css";

// TODO(eview-react): eview-react 无 Progress 对应组件（category B），按 handwrite-templates.md §8 手写最小可用版，样式用项目 CSS 变量
function SimpleProgress({ percent, status = "normal" }) {
  const color =
    status === "error"
      ? "var(--error, #E02128)"
      : status === "success"
        ? "var(--success, #62B42E)"
        : "var(--primary, #0067D1)";
  const p = Math.min(100, Math.max(0, percent));
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <div
        style={{
          flex: 1,
          height: "8px",
          background: "var(--hover, rgba(0,0,0,0.05))",
          borderRadius: "4px",
          overflow: "hidden",
        }}
      >
        <div style={{ width: `${p}%`, height: "100%", background: color, transition: "width .2s" }} />
      </div>
      <span style={{ color: "var(--on-surface-variant, #777)", minWidth: "40px", textAlign: "right" }}>
        {p}%
      </span>
    </div>
  );
}

// 面板一「设备列表」— 筛选栏 + 设备表格 + 编辑弹窗 + 删除二次确认
export default function DeviceList() {
  const [devices, setDevices] = useState(DEVICES);
  const [keyword, setKeyword] = useState("");
  const debouncedKeyword = useDebouncedValue(keyword, 300);
  const [model, setModel] = useState(null);
  const [tags, setTags] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [editing, setEditing] = useState(null);
  const [ackedAlarms, setAckedAlarms] = useState({});
  const [pendingConfirm, setPendingConfirm] = useState(null); // null=关着；{ kind: 'delete'|'reboot', record }
  const [notice, setNotice] = useState(null);
  const notify = (type, text) => setNotice({ type, text, key: Date.now() });

  // eview 选项字段 label→text
  const modelOptions = DEVICE_MODELS.map((m) => ({ value: m, text: m }));
  const tagOptions = DEVICE_TAGS.map((t) => ({ value: t, text: t }));
  const statusCardData = STATUS_FILTER.map((s) => ({ value: s.value, text: s.label }));

  // 前端筛选：关键词（设备名 / IP，300ms 防抖）+ 型号 + 标签 + 状态
  const filteredDevices = useMemo(() => {
    const kw = debouncedKeyword.trim().toLowerCase();
    return devices.filter((d) => {
      if (kw && !d.deviceName.toLowerCase().includes(kw) && !d.ip.includes(kw)) return false;
      if (model && d.model !== model) return false;
      if (tags.length && !tags.some((t) => d.tags.includes(t))) return false;
      if (statusFilter !== "all" && d.status !== statusFilter) return false;
      return true;
    });
  }, [devices, debouncedKeyword, model, tags, statusFilter]);

  const handleSave = (values) => {
    setDevices((list) => list.map((d) => (d.id === values.id ? { ...d, ...values } : d)));
    setEditing(null);
    notify("success", `设备 ${values.deviceName} 配置已保存`);
  };

  // 删除 — Modal.confirm 命令式改为 MessageDialog 声明式（state 驱动），确认后移除行并 error 提示（模拟）
  const confirmDelete = (record) => {
    setPendingConfirm({ kind: "delete", record });
  };

  // 操作列「更多」下拉
  const handleMoreClick = (key, record) => {
    if (key === "copy-config") {
      notify("success", `已复制 ${record.deviceName} 的配置（模拟操作）`);
    }
    if (key === "reboot") {
      setPendingConfirm({ kind: "reboot", record });
    }
    if (key === "delete") {
      confirmDelete(record);
    }
  };

  const columns = [
    {
      title: "ID",
      key: "id",
      display: false, // 隐藏列：保证 row.rawData 含 id，供状态列/操作列按源数组回查完整行
      allowSort: false,
    },
    {
      title: "设备名",
      key: "deviceName",
      render: (value) => (
        <a
          className="device-link"
          onClick={() => notify("default", `查看 ${value} 详情（原型演示）`)}
        >
          {value}
        </a>
      ),
    },
    {
      title: "管理 IP",
      key: "ip",
    },
    {
      title: "设备型号",
      key: "model",
    },
    {
      title: "状态",
      key: "status",
      allowSort: false, // 源列无 sorter；eview allowSort 默认 true，需显式关
      render: (status, rowData, options, row) => {
        // 行数据在 row.rawData（可能 undefined），未在列 key 中的字段从源数组回查
        const record = devices.find((d) => d.id === row?.rawData?.id) || row?.rawData;
        const meta = STATUS_META[status];
        if (!meta || !record) return status;
        const closable = record.id === ACKABLE_DEVICE_ID && !ackedAlarms[record.id];
        return (
          <Tag
            color={meta.color}
            closable={closable}
            onClose={() => {
              setAckedAlarms((prev) => ({ ...prev, [record.id]: true }));
              notify("success", `已确认 ${record.deviceName} 的告警提示`);
            }}
          >
            {meta.label}
          </Tag>
        );
      },
    },
    {
      title: "CPU 使用率",
      key: "cpu",
      render: (value) => (
        <div className="cpu-cell">
          <SimpleProgress percent={value} status={value > 90 ? "error" : "normal"} />
        </div>
      ),
    },
    {
      title: "告警数",
      key: "alarmCount",
      align: "right",
      render: (value) => <Badge content={value} max={99} />,
    },
    {
      title: "最近上报时间",
      key: "lastReportTime",
      width: 176,
    },
    {
      title: "操作",
      key: "actions",
      allowSort: false,
      width: 96,
      render: (cell, rowData, options, row) => {
        const record = devices.find((d) => d.id === row?.rawData?.id) || row?.rawData;
        return (
          <div className="row-actions">
            <IconPlusIcPublicTransverseRectangleTemplate iconSize="0.875rem" iconColor={['currentcolor']} className="row-action-icon" title="编辑" onClick={() => setEditing(record)} />
            <DropDown
              data={[
                { value: "copy-config", text: "复制配置", icon: <IconPlusIcPublicCopy iconSize="0.875rem" iconColor={['currentcolor']} /> },
                { value: "reboot", text: "重启设备", icon: <IconPlusIcCarRotateRight iconSize="0.875rem" iconColor={['currentcolor']} /> },
                { value: "delete", text: "删除", icon: <IconPlusIcPublicTrash iconSize="0.875rem" iconColor={['currentcolor']} /> },
              ]}
              onItemClick={(item) => handleMoreClick(item.value, record)}
              trigger="click"
              popupDirection="bottom"
              itemStyle={{ width: "8rem" }}
            >
              <span className="row-more" title="更多操作">
                <IconPlusIcPublicEllipsis iconSize="0.875rem" iconColor={['currentcolor']} />
              </span>
            </DropDown>
          </div>
        );
      },
    },
  ];

  return (
    <div className="device-list">
      <div className="device-list-card">
        <div className="filter-bar">
          <TextField
            className="filter-search"
            placeholder="搜索设备名称或管理 IP"
            value={keyword}
            onChange={(v) => setKeyword(v)}
            suffix={<IconPlusIcPublicSearch iconSize="0.875rem" iconColor={['currentcolor']} className="filter-search-icon" />}
          />
          <InputSelect
            className="filter-model"
            onlySelect
            enableClear
            placeholder="选择设备型号"
            options={modelOptions}
            value={model}
            onChange={(v) => setModel(v)}
          />
          <MultipleSelect
            className="filter-tags"
            enableCloseIcon
            displayItems={1}
            placeholder="筛选标签"
            options={tagOptions}
            value={tags}
            onChange={(v) => setTags(v)}
          />
          <SelectCard
            className="filter-status"
            data={statusCardData}
            value={statusFilter}
            onChange={(v) => setStatusFilter(v)}
          />
        </div>
        <Table
          columns={columns}
          dataset={filteredDevices}
          width="unset"
          enableZebraCrossing={false}
          enableColumnCompareUpdate
          enablePagination
          enableAutoPaging
          pageSize={PAGE_SIZE}
          pageSizeOptions={[10, 20, 50]}
          emptyTableMsg="暂无数据"
        />
      </div>

      <EditDeviceModal device={editing} onClose={() => setEditing(null)} onSave={handleSave} />

      <MessageDialog
        type={pendingConfirm?.kind === "delete" ? "risk" : "confirm"}
        iconLocation="title"
        isOpen={Boolean(pendingConfirm)}
        title={pendingConfirm?.kind === "delete" ? "删除设备" : "重启设备"}
        content={
          pendingConfirm?.kind === "delete"
            ? `确定删除设备 ${pendingConfirm.record.deviceName}（${pendingConfirm.record.ip}）吗？删除后不可恢复。`
            : `确定重启 ${pendingConfirm?.record?.deviceName} 吗？重启期间设备将中断业务转发。`
        }
        onClose={() => setPendingConfirm(null)}
        buttons={{
          cancel: { text: "取消", onClick: () => setPendingConfirm(null) },
          ok: {
            text: pendingConfirm?.kind === "delete" ? "删除" : "重启",
            onClick: () => {
              if (!pendingConfirm) return;
              const { kind, record } = pendingConfirm;
              setPendingConfirm(null);
              if (kind === "delete") {
                setDevices((list) => list.filter((d) => d.id !== record.id));
                notify("error", `设备 ${record.deviceName} 已删除（模拟操作，未真实下发）`);
              } else {
                notify("success", `重启指令已下发：${record.deviceName}（模拟操作）`);
              }
            },
          },
        }}
      />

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
