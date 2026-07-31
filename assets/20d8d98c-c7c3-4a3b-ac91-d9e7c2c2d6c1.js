/* global React, NAV_ITEMS, NAV_BOTTOM, FireflyLogo, Avatar */
// 萤火虫 AI 侧边栏 —— 80px 窄边栏，参照堆友
// 视觉：对齐设计系统 comp-nav —— 激活态 = 荧光绿整块底 + 墨黑图标文字；hover 浅灰底

const LIME = "#CFEF00";
const BLACK = "#0C0D0A";

// —— 积分详情弹窗（左侧栏：积分明细 / 账号管理 / 订单管理）——
const CREDIT_USAGE = [
  { t: "每日签到奖励", tag: "已获取", date: "2026-07-22 11:35", pin: "操作账号：系统操作", d: 70 },
  { t: "商品主图视频生成工作流运行扣除", tag: "已消耗", date: "2026-06-09 07:59", pin: "操作账号：huhetian.1", d: -80 },
  { t: "每日签到奖励", tag: "已获取", date: "2026-06-08 10:20", pin: "操作账号：系统操作", d: 80 },
  { t: "批量抖音短视频生成工作流运行扣除", tag: "已消耗", date: "2026-06-07 07:59", pin: "操作账号：linxiaoying", d: -80 },
  { t: "每日签到奖励", tag: "已获取", date: "2026-06-06 09:25", pin: "操作账号：系统操作", d: 80 },
  { t: "AI 模特图改图工作流运行扣除", tag: "已消耗", date: "2026-06-06 07:59", pin: "操作账号：zhaomin.2", d: -80 },
  { t: "每日签到奖励", tag: "已获取", date: "2026-06-05 09:01", pin: "操作账号：系统操作", d: 80 },
];
const CREDIT_ORDERS = [
  { title: "萤火虫基础会员连续包月", type: "连续包月", price: "¥69.00", time: "2026-02-03 15:01", no: "AZ_WBwDgl8irag4LAJnfTSKcAQAAcw", pay: "支付宝支付", status: "已退款" },
  { title: "500 积分充值", price: "¥50.00", time: "2026-02-03 12:45", no: "AZ_WBwDgl8irag4LAO9G0SGcAQAAOg", pay: "支付宝支付", status: "支付成功" },
  { title: "萤火虫基础会员连续包月", type: "连续包月", price: "¥69.00", time: "2026-01-18 21:37", no: "AZ_WBwDgl8irag4LAB6DUtGbAQAAbw", pay: "支付宝支付", status: "支付成功" },
];

const CreditIcon = ({ size = 20, color = "#16180F" }) => (
  <svg width={size} height={size} viewBox="0 0 24.878 25.878" fill="none" style={{ display: "block", flexShrink: 0, color }}>
    <g transform="matrix(0.999981,-0.006181,0.006181,0.999981,-0.092757,0.055913)">
      <path d="M0 2.904C0 4.5079999 1.3 5.809 2.904 5.809C4.5079999 5.809 5.809 4.5079999 5.809 2.904C5.809 1.3 4.5079999 0 2.904 0C1.3 0 0 1.3 0 2.904Z" fill="currentColor" transform="translate(9, 15.036)" />
    </g>
    <g transform="matrix(0.784703,0.619872,-0.619872,0.784703,3.723803,-6.721379)">
      <path d="M0 1.767C-0.014 0.65399998 1.02 -0.18700001 2.1289999 0.035999998L15.582 2.7449999C17.302999 3.0910001 17.518999 5.4250002 15.89 6.0710001L11.426 7.8439999C11.045 7.9949999 10.607 7.8860002 10.345 7.5739999L9.8219995 6.9520001C8.743 5.6669998 6.809 5.487 5.5029998 6.5489998C4.198 7.6110001 4.0139999 9.5129995 5.0939999 10.797L5.7119999 11.534C5.974 11.845 6.0009999 12.288 5.7779999 12.628L3.438 16.198C2.4860001 17.65 0.197 17.003 0.17399999 15.275L0 1.767Z" fill="currentColor" transform="translate(11.538, 2)" />
    </g>
  </svg>
);

const RocketEmpty = ({ label }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, padding: "72px 0", color: "#9AA091" }}>
    <img src="assets/logo-mark.svg" alt="" width={64} height={62}
         style={{ display: "block", filter: "grayscale(1)", opacity: 0.4 }} />
    <span style={{ fontSize: 14, fontWeight: 400, color: "#7E8273" }}>{label}</span>
  </div>
);

const CreditsModal = ({ open, onClose }) => {
  const [tab, setTab] = React.useState("积分明细");
  const [range, setRange] = React.useState("日");
  const [usageTab, setUsageTab] = React.useState("使用明细");
  React.useEffect(() => { if (open) setTab("积分明细"); }, [open]);
  if (!open) return null;
  const NAV = ["积分明细", "订单管理"];
  const railBtn = (name) => {
    const active = tab === name;
    return (
      <button key={name} onClick={() => setTab(name)}
        onMouseEnter={e => { if (!active) e.currentTarget.style.background = "#F8F9F4"; }}
        onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}
        style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "none", textAlign: "left",
          background: active ? "#F2F3EC" : "transparent", cursor: "pointer",
          fontFamily: "inherit", fontSize: 14, color: "#16180F", fontWeight: active ? 600 : 400 }}>{name}</button>
    );
  };
  const ghostBtn = (label) => (
    <button style={{ padding: "8px 16px", borderRadius: 999, border: "1px solid #E1E3D8", background: "#F2F3EC",
      fontFamily: "inherit", fontSize: 13, color: "#43473A", cursor: "pointer", whiteSpace: "nowrap" }}
      onMouseEnter={e => e.currentTarget.style.background = "#E7E9DF"} onMouseLeave={e => e.currentTarget.style.background = "#F2F3EC"}>{label}</button>
  );
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 300, background: "rgba(12,13,10,0.4)",
      display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-cjk)" }}>
      <div onClick={e => e.stopPropagation()} style={{ width: 1040, height: 660, maxWidth: "92vw", maxHeight: "90vh",
        background: "#fff", borderRadius: 18, overflow: "hidden", display: "flex", boxShadow: "0 30px 80px rgba(20,22,14,0.28)" }}>
        {/* 左侧栏 */}
        <div style={{ width: 240, flexShrink: 0, borderRight: "1px solid #EEF0EA", padding: 16, display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ fontSize: 13, fontWeight: 500, color: "#9AA091", padding: "6px 14px 12px" }}>积分详情</div>
          {NAV.map(railBtn)}
        </div>
        {/* 右侧内容 */}
        <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px 8px" }}>
            <span style={{ fontSize: 19, fontWeight: 700, color: "#16180F", display: "inline-flex", alignItems: "center", gap: 6 }}>
              {tab}
            </span>
            <button onClick={onClose} style={{ border: "none", background: "transparent", cursor: "pointer", color: "#5E6253", display: "flex", padding: 4 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>

          {tab === "积分明细" && (
            <div style={{ flex: 1, overflowY: "auto", padding: "8px 24px 24px" }}>
              {/* 额度卡 */}
              <div style={{ background: "#F6F7F1", borderRadius: 16, padding: "22px 24px", marginBottom: 22 }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 700, color: "#16180F" }}>
                    个人积分额度 <span style={{ fontSize: 12, fontWeight: 400, color: "#9AA091" }}>数据存在延迟</span>
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>{ghostBtn("查看订单")}</div>
                </div>
                <div style={{ fontSize: 13, color: "#7E8273", margin: "18px 0 4px" }}></div>
                <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 16 }}>
                  <div style={{ fontSize: 34, fontWeight: 800, color: "#16180F", letterSpacing: -0.5 }}><span style={{ fontFamily: "\"PingFang SC\"", fontWeight: 700 }}>280</span> <span style={{ color: "#B7BAAC", fontFamily: "\"PingFang SC\"", fontWeight: 700 }}>/ 1000</span></div>
                  <div style={{ fontSize: 12.5, color: "#7E8273" }}>周期范围： 2026/05/23 15:35:11 - 2026/08/23 15:35:11</div>
                </div>
                <div style={{ height: 6, borderRadius: 999, background: "#E4E6DC", marginTop: 14, position: "relative" }}>
                  <div style={{ width: "28%", height: "100%", borderRadius: 999, background: "#16180F" }} />
                </div>
              </div>
              {/* 用量切换 */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#16180F", padding: "8px 0" }}>使用明细</div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ display: "flex", background: "#F2F3EC", borderRadius: 8, padding: 3 }}>
                    {["日", "周", "月"].map(r => (
                      <button key={r} onClick={() => setRange(r)} style={{ border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 12.5,
                        padding: "5px 14px", borderRadius: 6, background: range === r ? "#fff" : "transparent", color: "#16180F",
                        fontWeight: range === r ? 600 : 400, boxShadow: range === r ? "0 1px 2px rgba(0,0,0,0.08)" : "none" }}>{r}</button>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ height: 1, background: "#EEF0EA", margin: "0 0 4px" }} />
              {/* 明细表 */}
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1.4fr 1.6fr 1fr", padding: "12px 8px", fontSize: 12.5, color: "#9AA091", borderBottom: "1px solid #EEF0EA" }}>
                <span>明细</span><span>日期</span><span>pin账号</span><span style={{ textAlign: "right" }}>积分消耗</span>
              </div>
              {CREDIT_USAGE.map((r, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "2fr 1.4fr 1.6fr 1fr", padding: "14px 8px", fontSize: 13.5, color: "#16180F", borderBottom: "1px solid #F3F4EE", alignItems: "center" }}>
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", paddingRight: 12 }}>{r.t}</span>
                  <span style={{ color: "#5E6253" }}>{r.date}</span>
                  <span><span style={{ display: "inline-flex", alignItems: "center", padding: "3px 10px", borderRadius: 999, background: "#F2F3EC", color: "#43473A", fontSize: 12.5 }}>{r.pin}</span></span>
                  <span style={{ textAlign: "right", fontWeight: 600, color: r.d > 0 ? "#16180F" : "#9AA091" }}>{r.d > 0 ? "+" + r.d : r.d}</span>
                </div>
              ))}
            </div>
          )}

          {tab === "订单管理" && (
            <div style={{ flex: 1, overflowY: "auto", padding: "8px 24px 24px" }}>
              {CREDIT_ORDERS.length === 0
                ? <RocketEmpty label="暂无订单记录" />
                : CREDIT_ORDERS.map((o, i) => {
                    const rows = [
                      o.type ? ["订阅类型", o.type] : null,
                      ["价格", o.price],
                      ["购买时间", o.time],
                      ["订单编号", o.no, true],
                      ["支付方式", o.pay],
                      ["订单状态", o.status],
                    ].filter(Boolean);
                    return (
                      <div key={i} style={{ background: "#F6F7F1", borderRadius: 16, padding: "20px 24px", marginBottom: 16 }}>
                        <div style={{ fontSize: 15, fontWeight: 700, color: "#16180F", marginBottom: 6 }}>{o.title}</div>
                        {rows.map(([k, v, copy]) => (
                          <div key={k} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "11px 0" }}>
                            <span style={{ fontSize: 13.5, color: "#9AA091" }}>{k}</span>
                            <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 13.5, color: "#16180F" }}>
                              {copy && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9AA091" strokeWidth="1.8" style={{ cursor: "pointer" }}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></svg>}
                              {v}
                            </span>
                          </div>
                        ))}
                      </div>
                    );
                  })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const SidebarItem = ({ item, active, onClick }) => {
  const IconCmp = window[item.icon];
  return (
    <button onClick={onClick}
      style={{
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        gap: 5, width: 62, padding: "9px 0",
        background: active ? LIME : "transparent",
        color: active ? BLACK : "#7E8273",
        border: "none", borderRadius: "var(--radius-md)", cursor: "pointer",
        fontFamily: "inherit", fontSize: 12,
        fontWeight: active ? 700 : 500,
        position: "relative",
        transition: "background 0.15s, color 0.15s",
      }}
      onMouseEnter={e => { if (!active) { e.currentTarget.style.background = "#EDEFE6"; e.currentTarget.style.color = "#43473A"; } }}
      onMouseLeave={e => { if (!active) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#7E8273"; } }}
    >
      <div style={{ width: 24, height: 24, display: "flex", alignItems: "center",
                    justifyContent: "center", flexShrink: 0 }}>
        {IconCmp ? <IconCmp size={22} stroke={active ? 2 : 1.6} /> : null}
      </div>

      <span style={{ lineHeight: 1.2, whiteSpace: "nowrap" }}>{item.label}</span>

      {item.badge && (
        <span style={{
          marginTop: 1, fontSize: 9, padding: "0 5px", height: 14,
          borderRadius: 999, display: "inline-flex", alignItems: "center",
          background: active ? "rgba(12,13,10,0.16)" : "#EDEFE6",
          color: active ? BLACK : "#5E6253",
          fontWeight: 700, letterSpacing: 0.3,
        }}>{item.badge}</span>
      )}
    </button>
  );
};

const Sidebar = ({ currentRoute, onNav }) => {
  const [creditsOpen, setCreditsOpen] = React.useState(false);
  return (
    <aside style={{
      width: 80, flexShrink: 0,
      borderRight: "1px solid #E1E3D8",
      background: "#F6F7F1",
      display: "flex", flexDirection: "column", alignItems: "center",
      height: "100vh", padding: "18px 0 36px",
    }}>
      {/* Logo */}
      <div style={{ padding: "4px 0 52px" }}>
        <FireflyLogo size={36} />
      </div>

      {/* 主导航 */}
      <nav style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column",
                    alignItems: "center", justifyContent: "flex-start", gap: 10, width: "100%",
                    paddingTop: 48, scrollbarWidth: "none" }}>
        {NAV_ITEMS.map((item, i) =>
          item.divider ? (
            <div key={"div" + i} style={{ height: 1, width: 36, background: "#E1E3D8", margin: "4px 0" }} />
          ) : (
            <SidebarItem key={item.key} item={item}
                         active={currentRoute === item.key}
                         onClick={() => onNav(item.key)} />
          )
        )}

        {/* （Skill 入口已移除）*/}
        {NAV_BOTTOM && (
          <SidebarItem item={NAV_BOTTOM}
                       active={currentRoute === NAV_BOTTOM.key}
                       onClick={() => onNav(NAV_BOTTOM.key)} />
        )}
      </nav>

      {/* 用户反馈 —— 耳机图标，圆形描边按钮（对齐线上样式） */}
      <div style={{ width: "100%", display: "flex", justifyContent: "center", marginBottom: 12 }}>
        <button title="用户反馈"
          style={{
            width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center",
            border: "1px solid var(--border-strong)", background: "var(--surface)", borderRadius: "50%",
            color: "#43473A", cursor: "pointer", transition: "border-color .15s, color .15s, box-shadow .15s",
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--fg)"; e.currentTarget.style.color = "var(--fg)"; e.currentTarget.style.boxShadow = "var(--shadow-xs)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border-strong)"; e.currentTarget.style.color = "#43473A"; e.currentTarget.style.boxShadow = "none"; }}
        >
          {window.IconHeadset ? <window.IconHeadset size={20} stroke={1.7} /> : null}
        </button>
      </div>

      {/* 积分卡 —— 分隔线下方、头像上方 */}
      <div style={{ width: "100%", paddingTop: 24,
                    borderTop: "1px solid #E1E3D8",
                    display: "flex", justifyContent: "center", marginBottom: 10 }}>
        <button title="我的积分：1,280" onClick={() => setCreditsOpen(true)}
          style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: 2,
            padding: "6px 8px",
            border: "1px solid var(--border)", background: "transparent",
            borderRadius: 8,
            cursor: "pointer", fontFamily: "var(--font-sans)",
            transition: "background .15s, border-color .15s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "#EDEFE6"; e.currentTarget.style.borderColor = "var(--border-strong)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "var(--border)"; }}
        >
          <svg width="20" height="20" viewBox="0 0 24.878 25.878" fill="none" style={{ display: "block", flexShrink: 0, color: "var(--fg)" }}>
            <g transform="matrix(0.999981,-0.006181,0.006181,0.999981,-0.092757,0.055913)">
              <path d="M0 2.904C0 4.5079999 1.3 5.809 2.904 5.809C4.5079999 5.809 5.809 4.5079999 5.809 2.904C5.809 1.3 4.5079999 0 2.904 0C1.3 0 0 1.3 0 2.904Z" fill="currentColor" transform="translate(9, 15.036)" />
            </g>
            <g transform="matrix(0.784703,0.619872,-0.619872,0.784703,3.723803,-6.721379)">
              <path d="M0 1.767C-0.014 0.65399998 1.02 -0.18700001 2.1289999 0.035999998L15.582 2.7449999C17.302999 3.0910001 17.518999 5.4250002 15.89 6.0710001L11.426 7.8439999C11.045 7.9949999 10.607 7.8860002 10.345 7.5739999L9.8219995 6.9520001C8.743 5.6669998 6.809 5.487 5.5029998 6.5489998C4.198 7.6110001 4.0139999 9.5129995 5.0939999 10.797L5.7119999 11.534C5.974 11.845 6.0009999 12.288 5.7779999 12.628L3.438 16.198C2.4860001 17.65 0.197 17.003 0.17399999 15.275L0 1.767Z" fill="currentColor" transform="translate(11.538, 2)" />
            </g>
          </svg>
          <span style={{ fontSize: 12, fontWeight: 400, letterSpacing: -0.3, lineHeight: 1, textAlign: "left", color: "#656565", fontFamily: "\"PingFang SC\"" }}>280</span>
        </button>
      </div>

      {/* 用户头像 */}
      <div style={{ width: "100%",
                    display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative", cursor: "pointer" }}>
          <Avatar name="林" size={32} />
          <span style={{ position: "absolute", right: -1, bottom: -1, width: 9, height: 9,
                         borderRadius: "50%", background: "#22c55e",
                         border: "2px solid #F6F7F1" }} />
        </div>
      </div>
      <CreditsModal open={creditsOpen} onClose={() => setCreditsOpen(false)} />
    </aside>
  );
};

window.Sidebar = Sidebar;
