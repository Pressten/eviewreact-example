import { useMemo, useState } from "react";
import { Input, Select, Segmented, Table, Tag, Progress, Badge, Dropdown, Modal, message } from "antd";
import { Icon } from "../../../public/shared/icon.jsx";
import { DEVICES } from "../../mock/devices.js";
import {
  DEVICE_MODELS,
  DEVICE_TAGS,
  STATUS_FILTER,
  STATUS_META,
  PAGE_SIZE,
  ACKABLE_DEVICE_ID,
} from "../../constants/index.js";
import { useDebouncedValue } from "../../hooks/use-debounce.js";
import EditDeviceModal from "./edit-modal.jsx";
import "./index.css";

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

  const modelOptions = DEVICE_MODELS.map((m) => ({ value: m, label: m }));
  const tagOptions = DEVICE_TAGS.map((t) => ({ value: t, label: t }));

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
    message.success(`设备 ${values.deviceName} 配置已保存`);
  };

  // 删除 — Modal.confirm 二次确认，确认后移除行并 message.error 提示（模拟）
  const confirmDelete = (record) => {
    Modal.confirm({
      title: "删除设备",
      content: `确定删除设备 ${record.deviceName}（${record.ip}）吗？删除后不可恢复。`,
      okText: "删除",
      cancelText: "取消",
      okButtonProps: { danger: true },
      centered: true,
      onOk: () => {
        setDevices((list) => list.filter((d) => d.id !== record.id));
        message.error(`设备 ${record.deviceName} 已删除（模拟操作，未真实下发）`);
      },
    });
  };

  // 操作列「更多」下拉
  const handleMoreClick = (key, record) => {
    if (key === "copy-config") {
      message.success(`已复制 ${record.deviceName} 的配置（模拟操作）`);
    }
    if (key === "reboot") {
      Modal.confirm({
        title: "重启设备",
        content: `确定重启 ${record.deviceName} 吗？重启期间设备将中断业务转发。`,
        okText: "重启",
        cancelText: "取消",
        centered: true,
        onOk: () => message.success(`重启指令已下发：${record.deviceName}（模拟操作）`),
      });
    }
    if (key === "delete") {
      confirmDelete(record);
    }
  };

  const columns = [
    {
      title: "设备名",
      dataIndex: "deviceName",
      key: "deviceName",
      sorter: (a, b) => a.deviceName.localeCompare(b.deviceName, "zh-Hans-CN"),
      render: (value) => (
        <a
          className="device-link"
          onClick={() => message.info(`查看 ${value} 详情（原型演示）`)}
        >
          {value}
        </a>
      ),
    },
    {
      title: "管理 IP",
      dataIndex: "ip",
      key: "ip",
      sorter: (a, b) => a.ip.localeCompare(b.ip),
    },
    {
      title: "设备型号",
      dataIndex: "model",
      key: "model",
      sorter: (a, b) => a.model.localeCompare(b.model),
    },
    {
      title: "状态",
      dataIndex: "status",
      key: "status",
      filters: [
        { text: "在线", value: "online" },
        { text: "离线", value: "offline" },
        { text: "告警", value: "alarm" },
      ],
      onFilter: (value, record) => record.status === value,
      render: (status, record) => {
        const meta = STATUS_META[status];
        const closable = record.id === ACKABLE_DEVICE_ID && !ackedAlarms[record.id];
        return (
          <Tag
            color={meta.color}
            closable={closable}
            onClose={(e) => {
              e.preventDefault();
              setAckedAlarms((prev) => ({ ...prev, [record.id]: true }));
              message.success(`已确认 ${record.deviceName} 的告警提示`);
            }}
          >
            {meta.label}
          </Tag>
        );
      },
    },
    {
      title: "CPU 使用率",
      dataIndex: "cpu",
      key: "cpu",
      sorter: (a, b) => a.cpu - b.cpu,
      render: (value) => (
        <div className="cpu-cell">
          <Progress percent={value} size="small" status={value > 90 ? "exception" : undefined} />
        </div>
      ),
    },
    {
      title: "告警数",
      dataIndex: "alarmCount",
      key: "alarmCount",
      align: "right",
      sorter: (a, b) => a.alarmCount - b.alarmCount,
      render: (value) => <Badge count={value} overflowCount={99} />,
    },
    {
      title: "最近上报时间",
      dataIndex: "lastReportTime",
      key: "lastReportTime",
      width: 176,
      sorter: (a, b) => a.lastReportTime.localeCompare(b.lastReportTime),
    },
    {
      title: "操作",
      key: "actions",
      fixed: "right",
      width: 96,
      render: (_, record) => (
        <div className="row-actions">
          <Icon
            name="pencil"
            size="0.875rem"
            className="row-action-icon"
            title="编辑"
            onClick={() => setEditing(record)}
          />
          <Dropdown
            trigger={["click"]}
            menu={{
              items: [
                { key: "copy-config", icon: <Icon name="copy" size="0.875rem" />, label: "复制配置" },
                { key: "reboot", icon: <Icon name="rotate-cw" size="0.875rem" />, label: "重启设备" },
                { key: "delete", icon: <Icon name="trash-2" size="0.875rem" />, label: "删除" },
              ],
              onClick: ({ key }) => handleMoreClick(key, record),
            }}
          >
            <span className="row-more" title="更多操作">
              <Icon name="ellipsis" size="0.875rem" />
            </span>
          </Dropdown>
        </div>
      ),
    },
  ];

  return (
    <div className="device-list">
      <div className="device-list-card">
        <div className="filter-bar">
          <Input
            className="filter-search"
            allowClear
            placeholder="搜索设备名称或管理 IP"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            suffix={<Icon name="search" size="0.875rem" className="filter-search-icon" />}
          />
          <Select
            className="filter-model"
            showSearch
            allowClear
            placeholder="选择设备型号"
            optionFilterProp="label"
            options={modelOptions}
            value={model}
            onChange={setModel}
          />
          <Select
            className="filter-tags"
            mode="multiple"
            allowClear
            placeholder="筛选标签"
            maxTagCount="responsive"
            options={tagOptions}
            value={tags}
            onChange={setTags}
          />
          <Segmented
            className="filter-status"
            options={STATUS_FILTER}
            value={statusFilter}
            onChange={setStatusFilter}
          />
        </div>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={filteredDevices}
          sortDirections={["ascend", "descend", "ascend"]}
          showSorterTooltip={false}
          scroll={{ x: 1120 }}
          pagination={{
            showTotal: (total) => `总记录数：${total}`,
            showSizeChanger: true,
            showQuickJumper: { goButton: "跳转" },
            defaultPageSize: PAGE_SIZE,
            pageSizeOptions: [10, 20, 50],
          }}
        />
      </div>

      <EditDeviceModal device={editing} onClose={() => setEditing(null)} onSave={handleSave} />
    </div>
  );
}
