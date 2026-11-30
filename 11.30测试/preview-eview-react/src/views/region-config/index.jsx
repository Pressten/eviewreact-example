import { useState } from "react";
import SelectCard from "@nce/eview-react/SelectCard";
import Spinner from "@/shared/Spinner";
import TextField from "@/shared/TextField";
import Select from "@/shared/Select";
import Toggle from "@nce/eview-react/Toggle";
import IPInput from "@/shared/IPInput";
import InfoBanner from "../../components/info-banner/index.jsx";
import CollapseSection from "../../components/collapse-section/index.jsx";
import { useSegmentedThumb } from "../../use-segmented-thumb.js";
import {
  fabricMgmtOptions,
  networkTypeOptions,
  underlayProtocolOptions,
} from "../../mock/network.js";
import "./index.css";

export default function RegionConfig() {
  const [fabricMgmt, setFabricMgmt] = useState("new");
  const [ospfProcess, setOspfProcess] = useState(1);
  const [dhcpOn, setDhcpOn] = useState(true);
  const [syslogOn, setSyslogOn] = useState(false);
  const [stelnetOn, setStelnetOn] = useState(false);
  const [networkType, setNetworkType] = useState("distributed");
  const [underlayProtocol, setUnderlayProtocol] = useState("ospf");
  const [dhcpSubnet, setDhcpSubnet] = useState("425.639.0/24");
  const [ibgpAs, setIbgpAs] = useState("100");
  const [vtepInterface, setVtepInterface] = useState("LoopBack0");
  const [bgpRouterInterface, setBgpRouterInterface] = useState("LoopBack1");
  const [importDevicePkg, setImportDevicePkg] = useState(false);

  // Segmented 滑动胶囊（共享 hook：预测量 + 查表设 CSS 变量）
  const { segWrapRef, setThumb } = useSegmentedThumb(fabricMgmtOptions);

  return (
    <div className="region-config">
      <div className="rc-banner-area">
        <InfoBanner type="info">
          网络规划 &amp; 区域配置全部完成提交后，任务创建成功；网络规划数据不做单独保存，请退出前完成区域配置提交。
        </InfoBanner>
      </div>

      <CollapseSection title="基础配置" className="section-basic">
        <div className="form-row">
          <label className="form-label required">Fabric管理</label>
          <div ref={segWrapRef}>
            <SelectCard
              data={fabricMgmtOptions}
              value={fabricMgmt}
              onChange={(value) => {
                setFabricMgmt(value);
                setThumb(value);
              }}
              type="small"
            />
          </div>
        </div>

        <div className="form-subsection">
          <div className="form-subsection-row">
            <div className="form-subsection-item">
              <label className="form-label narrow required">Fabric名称</label>
              <TextField placeholder="请输入内容" size="small" style={{ width: "17.5rem" }} />
            </div>
            <div className="form-subsection-item">
              <label className="form-label narrow required">组网类型</label>
              <Select
                options={networkTypeOptions}
                value={networkType}
                onChange={(value) => setNetworkType(value)}
                size="small"
                style={{ width: "17.5rem" }}
              />
            </div>
          </div>
        </div>

        <div className="form-row">
          <label className="form-label required">使用内置DHCP</label>
          <Toggle
            data={[false, true]}
            toggled={dhcpOn}
            onToggle={(value) => setDhcpOn(value)}
          />
        </div>

        {dhcpOn && (
          <div className="form-subsection">
            <div className="form-subsection-row">
              <div className="form-subsection-item">
                <label className="form-label narrow required">DHCP网段</label>
                <TextField
                  value={dhcpSubnet}
                  onChange={(value) => setDhcpSubnet(value)}
                  size="small"
                  style={{ width: "17.5rem" }}
                />
              </div>
              <div className="form-subsection-item">
                <label className="form-label wide required">IP地址（源-目的）</label>
                <div className="ip-range-group">
                  <IPInput type="v4" value="192.168.1.1" />
                  <span className="ip-range-dash">—</span>
                  <IPInput type="v4" value="192.168.1.1" />
                </div>
              </div>
              <div className="form-subsection-item">
                <label className="form-label narrow required">默认网关</label>
                <IPInput type="v4" value="192.168.1.1" />
              </div>
            </div>
          </div>
        )}

        <div className="form-row">
          <label className="form-label required">Syslog使能开关</label>
          <Toggle
            data={[false, true]}
            toggled={syslogOn}
            onToggle={(value) => setSyslogOn(value)}
          />
        </div>

        {syslogOn && (
          <div className="form-subsection">
            <div className="form-subsection-row">
              <div className="form-subsection-item">
                <label className="form-label narrow required">端口号</label>
                <TextField placeholder="请输入内容" size="small" style={{ width: "17.5rem" }} />
              </div>
            </div>
          </div>
        )}

        <div className="form-row">
          <label className="form-label required">配置stelnet账户</label>
          <Toggle
            data={[false, true]}
            toggled={stelnetOn}
            onToggle={(value) => setStelnetOn(value)}
          />
        </div>

        {stelnetOn && (
          <div className="form-subsection">
            <div className="form-subsection-row">
              <div className="form-subsection-item">
                <label className="form-label narrow required">用户名</label>
                <TextField placeholder="请输入内容" size="small" style={{ width: "17.5rem" }} />
              </div>
              <div className="form-subsection-item">
                <label className="form-label narrow required">密码</label>
                <TextField placeholder="请输入内容" size="small" style={{ width: "17.5rem" }} />
              </div>
              <div className="form-subsection-item">
                <label className="form-label narrow required">确认密码</label>
                <TextField placeholder="请输入内容" size="small" style={{ width: "17.5rem" }} />
              </div>
            </div>
          </div>
        )}

        <div className="form-row">
          <label className="form-label required">配置串口密码</label>
          <TextField placeholder="请输入内容" size="small" style={{ width: "17.5rem" }} />
        </div>

        <div className="form-row">
          <label className="form-label required">确认密码</label>
          <TextField placeholder="请输入内容" size="small" style={{ width: "17.5rem" }} />
        </div>

        <div className="form-row">
          <label className="form-label required">导入设备包</label>
          <Toggle
            data={[false, true]}
            toggled={importDevicePkg}
            onToggle={(value) => setImportDevicePkg(value)}
          />
        </div>
      </CollapseSection>

      <CollapseSection title="Underlay配置" defaultOpen={false}>
        <div className="form-row">
          <label className="form-label required">Underlay协议类型</label>
          <Select
            options={underlayProtocolOptions}
            value={underlayProtocol}
            onChange={(value) => setUnderlayProtocol(value)}
            size="small"
            style={{ width: "17.5rem" }}
          />
        </div>
        <div className="form-row">
          <label className="form-label required">OSPF进程号</label>
          <Spinner
            value={ospfProcess}
            onChange={(v) => setOspfProcess(v || 0)}
            min={0}
            style={{ width: "6rem" }}
          />
        </div>
        <div className="form-row">
          <label className="form-label required">OSPF区域ID</label>
          <IPInput type="v4" value="0.0.0.0" />
        </div>
        <div className="form-row">
          <label className="form-label required">Overlay IBGP AS号</label>
          <TextField
            value={ibgpAs}
            onChange={(value) => setIbgpAs(value)}
            size="small"
            style={{ width: "17.5rem" }}
          />
        </div>
        <div className="form-row">
          <label className="form-label required">VTEP接口</label>
          <TextField
            value={vtepInterface}
            onChange={(value) => setVtepInterface(value)}
            size="small"
            style={{ width: "17.5rem" }}
          />
        </div>
        <div className="form-row">
          <label className="form-label required">BGP Router ID接口</label>
          <TextField
            value={bgpRouterInterface}
            onChange={(value) => setBgpRouterInterface(value)}
            size="small"
            style={{ width: "17.5rem" }}
          />
        </div>
      </CollapseSection>
    </div>
  );
}
