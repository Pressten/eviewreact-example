import { useState, useEffect } from "react";
import { IconPlusIcPublicAlert, IconPlusIcPublicDownload, IconPlusIcPublicSearch, IconPlusIcPublicTransverseRectangleTemplate, IconPlusIcPublicTrash, IconPlusIcPublicTxtFileTextured } from '@hui/icon-plus';
import Tab, { TabItem } from "@nce/eview-react/Tab";
import TextField from "@/shared/TextField";
import Button from "@nce/eview-react/Button";
import Table from "@/shared/Table";
import Dialog from "@nce/eview-react/Dialog";
import Tag from "@/shared/Tag";
import InfoBanner from "../../components/info-banner/index.jsx";
import DeploymentStatus from "../../components/deployment-status/index.jsx";
import { useApp } from "../../context.jsx";
import {
  deviceTabs,
  deviceSelectionList,
  unactivatedDevices,
  deviceLinkList,
  deviceInterconnectList,
} from "../../mock/network.js";
import "./index.css";

const modalDeviceColumns = [
  { title: "设备名称", key: "deviceName", allowSort: false },
  { title: "设备角色", key: "deviceRole", allowSort: false },
  { title: "ZTP层级", key: "ztpLevel", allowSort: false },
  { title: "设备序列号", key: "deviceSerial", allowSort: false },
  { title: "设备位置", key: "deviceLocation", allowSort: false },
  { title: "管理IPv4地址", key: "mgmtIpv4", allowSort: false },
  { title: "VTEP IPv4", key: "vtepIpv4", allowSort: false },
  { title: "Bypass IPv4互联地址", key: "bypassIpv4", allowSort: false },
  { title: "Bypass IPv6互联地址", key: "bypassIpv6", allowSort: false },
  { title: "VxlanByPass IPv4", key: "vxlanBypassIpv4", allowSort: false },
  { title: "VTEP MAC", key: "vtepMac", allowSort: false },
  { title: "EBGP AS number", key: "ebgpAsNumber", allowSort: false },
  { title: "BGP Router ID", key: "bgpRouterId", allowSort: false },
  { title: "设备软件版本", key: "softwareVersion", allowSort: false },
];

/* 3 pages × 10 rows: every page shows the same 10 devices */
const modalDeviceData = [
  ...deviceSelectionList,
  ...deviceSelectionList,
  ...deviceSelectionList,
].map((item, idx) => ({ ...item, id: idx + 1 }));

/* Step-4 table always shows these 8 devices to match the stat counters */
const deployDeviceData = deviceSelectionList
  .slice(0, 8)
  .map((item, idx) => ({ ...item, id: idx + 1 }));

const confirmColumns = [
  { title: "设备名称", key: "deviceName", allowSort: false },
  { title: "设备ESN", key: "deviceEsn", allowSort: false },
  { title: "是否有激活码", key: "hasActivationCode", allowSort: false },
];

export default function DeviceSelection({ deployMode = false }) {
  const { setCurrentStep } = useApp();
  const [activeTab, setActiveTab] = useState("device");
  const [keyword, setKeyword] = useState("");
  const [checkedIndexes, setCheckedIndexes] = useState([]);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState("device");
  const [modalKeyword, setModalKeyword] = useState("");
  const [modalCheckedIndexes, setModalCheckedIndexes] = useState([]);
  const [sidebarDevices, setSidebarDevices] = useState([]);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [confirmOnlineModalOpen, setConfirmOnlineModalOpen] = useState(false);
  const [deployProgress, setDeployProgress] = useState(36);
  const [deployCompleted, setDeployCompleted] = useState(false);

  /* Reset row selection when switching sidebar tabs */
  useEffect(() => {
    setCheckedIndexes([]);
  }, [activeTab]);

  /* Action column: file icon (deploy mode) + edit + delete */
  const renderActions = () => (
    <span className="ds-action-group">
      {deployMode && (
        <IconPlusIcPublicTxtFileTextured iconSize="0.875rem" iconColor={['currentcolor']} className="ds-action-icon" title="查看" />
      )}
      <IconPlusIcPublicTransverseRectangleTemplate iconSize="0.875rem" iconColor={['currentcolor']} className="ds-action-icon" title="编辑" />
      <IconPlusIcPublicTrash iconSize="0.875rem" iconColor={['currentcolor']} className="ds-action-icon" title="删除" />
    </span>
  );

  const deviceColumns = [
    {
      title: "操作",
      key: "action",
      allowSort: false,
      render: renderActions,
    },
    {
      title: "上线状态",
      key: "onlineStatus",
      allowSort: false,
      render: (cell, rowData, options, row) => {
        if (!deployMode) {
          return <Tag>待上线</Tag>;
        }
        /* Rows flip to 已上线 one by one as progress grows */
        if (row?.rawData?.id <= deploySuccessCount) {
          return <Tag className="ds-tag-ok">已上线</Tag>;
        }
        return <Tag className="ds-tag-progress">上线中 (20%)</Tag>;
      },
    },
    { title: "设备名称", key: "deviceName", allowSort: false },
    { title: "管理IPv4地址", key: "mgmtIpv4", allowSort: false },
    { title: "设备角色", key: "deviceRole", allowSort: false },
    { title: "ZTP层级", key: "ztpLevel", allowSort: false },
    { title: "VTEP IPv4", key: "vtepIpv4", allowSort: false },
    { title: "BGP Router ID", key: "bgpRouterId", allowSort: false },
    { title: "设备软件版本", key: "softwareVersion", allowSort: false },
  ];

  const linkColumns = [
    {
      title: "操作",
      key: "action",
      allowSort: false,
      render: renderActions,
    },
    { title: "链路ID", key: "linkId", allowSort: false },
    { title: "源设备", key: "srcDevice", allowSort: false },
    { title: "源端口", key: "srcPort", allowSort: false },
    { title: "目的设备", key: "dstDevice", allowSort: false },
    { title: "目的端口", key: "dstPort", allowSort: false },
    { title: "链路类型", key: "linkType", allowSort: false },
    {
      title: "链路状态",
      key: "linkStatus",
      allowSort: false,
      render: (cell) => (
        <Tag className={cell === "Up" ? "ds-tag-ok" : "ds-tag-fail"}>
          {cell}
        </Tag>
      ),
    },
  ];

  const interconnectColumns = [
    {
      title: "操作",
      key: "action",
      allowSort: false,
      render: renderActions,
    },
    { title: "源设备", key: "srcDevice", allowSort: false },
    { title: "目的设备", key: "dstDevice", allowSort: false },
    { title: "互联类型", key: "connType", allowSort: false },
    { title: "本端IP地址", key: "localIp", allowSort: false },
    { title: "对端IP地址", key: "remoteIp", allowSort: false },
    {
      title: "互联状态",
      key: "connStatus",
      allowSort: false,
      render: (cell) => (
        <Tag
          className={
            cell === "已建立"
              ? "ds-tag-ok"
              : cell === "建立中"
              ? "ds-tag-progress"
              : "ds-tag-fail"
          }
        >
          {cell}
        </Tag>
      ),
    },
  ];

  const sidebarColumns =
    activeTab === "device"
      ? deviceColumns
      : activeTab === "link"
      ? linkColumns
      : interconnectColumns;

  const sidebarDataSource =
    activeTab === "device"
      ? deployMode
        ? deployDeviceData
        : sidebarDevices
      : activeTab === "link"
      ? deviceLinkList
      : deviceInterconnectList;

  /* Rows already online, growing with the deployment progress (36% -> 100%) */
  const deploySuccessCount = deployMode
    ? Math.round((8 * (deployProgress - 36)) / 64)
    : 0;

  const sidebarEnablePagination =
    deployMode || sidebarDataSource.length > 0;

  /* Confirm: carry the checked rows (deduped by serial) into the sidebar table */
  const handleModalConfirm = () => {
    const picked = modalDeviceData.filter((_, i) =>
      modalCheckedIndexes.includes(i)
    );
    setSidebarDevices((prev) => {
      const existingSerials = new Set(prev.map((d) => d.deviceSerial));
      const merged = [...prev];
      picked.forEach((item) => {
        if (!existingSerials.has(item.deviceSerial)) {
          merged.push({ ...item, onlineStatus: "待上线" });
        }
      });
      return merged;
    });
    setModalCheckedIndexes([]);
    setAddModalOpen(false);
  };

  return (
    <div className="device-selection">
      <div className="ds-canvas">
        <img
          className="ds-canvas-bg"
          src={
            deployMode
              ? deployCompleted
                ? "/uploads/bg-four.png"
                : "/uploads/bg-three.png"
              : sidebarDevices.length > 0
              ? "/uploads/bg-two.png"
              : "/uploads/bg-one.png"
          }
          alt=""
        />
      </div>
      <aside className="ds-sidebar">
        <div className="ds-sidebar-title">设备选择</div>
        {deployMode && (
          <DeploymentStatus
            onProgress={(p) => setDeployProgress(p)}
            onComplete={() => setDeployCompleted(true)}
          />
        )}
        <Tab
          selectedIndex={deviceTabs.findIndex((t) => t.key === activeTab)}
          draggable={false}
          onClick={(index, title, event) => setActiveTab(deviceTabs[index].key)}
          className="ds-tabs"
          tabContentStyle={{ display: "none" }}
        >
          {(deviceTabs || []).map((t) => (
            <TabItem key={t.key} title={t.label} />
          ))}
        </Tab>
        <div className="ds-toolbar">
          <TextField
            size="small"
            value={keyword}
            onChange={(value) => setKeyword(value)}
            placeholder="请输入搜索内容"
            suffix={
              <IconPlusIcPublicSearch iconSize="0.875rem" iconColor={['var(--on-surface-variant)']} />
            }
          />
          <div className="ds-toolbar-actions">
            {deployMode ? (
              <>
                <Button size="small" text="NETCONF通道信息" />
                <Button size="small" text="ZTP配置校验" />
                <Button size="small" text="刷新" />
              </>
            ) : (
              <>
                <Button size="small" text="删除" />
                <Button size="small" text="清空" />
                <Button
                  status="primary"
                  size="small"
                  text="添加"
                  onClick={() => setAddModalOpen(true)}
                />
              </>
            )}
          </div>
        </div>
        <div className="ds-table">
          <Table
            columns={sidebarColumns}
            dataset={sidebarDataSource}
            enableColumnCompareUpdate
            enableCheckBox
            checkType="multi"
            checkedRows={checkedIndexes}
            onRowCheck={(row, checkedRows) => setCheckedIndexes(checkedRows)}
            onHeaderCheck={(checkedRows) => setCheckedIndexes(checkedRows)}
            size="large"
            enableZebraCrossing={false}
            width="unset"
            emptyTableMsg="暂无数据"
            enablePagination={sidebarEnablePagination}
            enableAutoPaging
            pageSize={10}
            pageSizeOptions={[10, 20, 50]}
          />
        </div>
        <div className="ds-sidebar-footer">
          {deployMode ? (
            deployCompleted ? (
              <Button size="small" text="完成" />
            ) : (
              <Button size="small" text="结束任务" />
            )
          ) : (
            <>
              <Button size="small" text="删除" />
              <Button
                status="primary"
                size="small"
                disabled={sidebarDevices.length === 0}
                text="开始上线"
                onClick={() => setConfirmModalOpen(true)}
              />
            </>
          )}
        </div>
      </aside>

      <Dialog
        title="设备选择列表"
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        size={[1854, "auto"]}
        buttons={[
          { text: "取消", onClick: () => setAddModalOpen(false) },
          { text: "确定", status: "primary", onClick: handleModalConfirm },
        ]}
      >
        <div className="ds-modal-body">
          <Tab
            selectedIndex={deviceTabs.findIndex((t) => t.key === modalTab)}
            draggable={false}
            onClick={(index, title, event) => setModalTab(deviceTabs[index].key)}
            className="ds-modal-tabs"
            tabContentStyle={{ display: "none" }}
          >
            {(deviceTabs || []).map((t) => (
              <TabItem key={t.key} title={t.label} />
            ))}
          </Tab>
          <a className="ds-modal-export">
            <IconPlusIcPublicDownload iconSize="0.875rem" iconColor={['currentcolor']} />
            导出
          </a>
          <TextField
            size="small"
            className="ds-modal-search"
            value={modalKeyword}
            onChange={(value) => setModalKeyword(value)}
            placeholder="请输入搜索内容"
            suffix={
              <IconPlusIcPublicSearch iconSize="0.875rem" iconColor={['var(--on-surface-variant)']} />
            }
          />
          <Table
            columns={modalDeviceColumns}
            dataset={modalDeviceData}
            enableColumnCompareUpdate
            enableCheckBox
            checkType="multi"
            checkedRows={modalCheckedIndexes}
            onRowCheck={(row, checkedRows) => setModalCheckedIndexes(checkedRows)}
            onHeaderCheck={(checkedRows) => setModalCheckedIndexes(checkedRows)}
            size="large"
            enableZebraCrossing={false}
            width="unset"
            enablePagination
            enableAutoPaging
            pageSize={10}
            pageSizeOptions={[10, 20, 50]}
          />
        </div>
      </Dialog>

      <Dialog
        className="ds-confirm-modal"
        title={
          <span className="ds-confirm-title">
            <IconPlusIcPublicAlert iconSize="1.25rem" iconColor={['var(--primary)']} />
            信息提示
          </span>
        }
        isOpen={confirmModalOpen}
        onClose={() => setConfirmModalOpen(false)}
        size={[640, "auto"]}
        buttons={[
          { text: "取消", onClick: () => setConfirmModalOpen(false) },
          {
            text: "已配置",
            status: "primary",
            onClick: () => {
              setConfirmModalOpen(false);
              setConfirmOnlineModalOpen(true);
            },
          },
        ]}
      >
        <div className="ds-confirm-body">
          <InfoBanner type="warning">
            以下5个设备暂未配置配置激活码，请完成前置条件：
            <a>eSight中心&gt;设备管理&gt;激活码录入</a>
          </InfoBanner>
          <Table
            columns={confirmColumns}
            dataset={unactivatedDevices}
            enableColumnCompareUpdate
            size="large"
            enableZebraCrossing={false}
            width="unset"
          />
        </div>
      </Dialog>

      <Dialog
        className="ds-online-modal"
        title="确认上线"
        isOpen={confirmOnlineModalOpen}
        onClose={() => setConfirmOnlineModalOpen(false)}
        size={[640, "auto"]}
        buttons={[
          { text: "取消", onClick: () => setConfirmOnlineModalOpen(false) },
          {
            text: "确认",
            status: "primary",
            onClick: () => {
              setConfirmOnlineModalOpen(false);
              setCurrentStep(4);
            },
          },
        ]}
      >
        <div className="ds-online-body">
          <InfoBanner type="info" icon={<IconPlusIcPublicAlert iconSize="1rem" iconColor={['currentcolor']} />}>
            上线前先检查相关设置，减少失败风险。
          </InfoBanner>
          <div className="ds-online-tips">
            <p>
              1.待上线MLAG设备组的上行<strong>端口范围需保持一致</strong>
              ，以及<strong>设备组件peerlink需保持一致</strong>
              ，否则可能导致设备上线失败或互联配置及peerlink口配置下发失败。
            </p>
            <p>
              2.<strong>使用内置DHCP服务</strong>
              时，请确保组网环境中无其它DHCP服务器，否则设备可能会上线失败。
            </p>
            <p>3.对多层级设备ZTP上线，由于设备避退算法，推荐逐层对设备上电。</p>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
