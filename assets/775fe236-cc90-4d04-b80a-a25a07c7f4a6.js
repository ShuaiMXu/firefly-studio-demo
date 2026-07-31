/* global React, PlaceholderArt, WORKS, Avatar, WORK_AUTHORS, IconSearch, IconLabel, IconReview, IconPublish, IconMonitor, IconChevronDown */

// B 端链路页面（标注 / 审核 / 发布 / 监控）—— 统一为 list 视图
const { useState: useStateBe } = React;

const BENDS = {
  label: {
    title: "标注",
    isLabelPage: true,
  },
  review: {
    title: "审核",
    isReviewPage: true,
  },
  publish: {
    title: "发布",
    isPublishPage: true,
  },
  monitor: {
    title: "监控",
    isDashboard: true,
  },
};

const statusColor = (s) => ({
  "已完成": "#22c55e", "通过": "#22c55e", "已发布": "#22c55e",
  "标注中": "#0ea5e9", "已排期": "#0ea5e9",
  "待标注": "#7E8273", "待审": "#f59e0b", "草稿": "#7E8273",
  "驳回": "#ef4444", "已归档": "#7E8273",
}[s] || "#7E8273");

// —— 监控仪表盘小部件 ——
const MON_DATES = ["05-28", "05-29", "05-30", "05-31", "06-01", "06-02", "06-03"];

const MonChartCard = ({ cat, title, children }) => (
  <div style={{ background: "#fff", border: "1px solid #E1E3D8", borderRadius: 16, padding: "18px 22px 20px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
      <span style={{ padding: "3px 10px", borderRadius: 6, background: "#E4EF9C", color: "#5F6E00",
                     fontSize: 12.5, fontWeight: 700, fontFamily: "var(--font-cjk)" }}>{cat}</span>
      <span style={{ fontSize: 15.5, fontWeight: 700, color: "#16180F", fontFamily: "var(--font-cjk)" }}>{title}</span>
      <div style={{ flex: 1 }} />
      <span style={{ padding: "3px 10px", borderRadius: 6, border: "1px solid #E1E3D8", background: "#fff",
                     color: "#9A9D8E", fontSize: 11.5, fontFamily: "var(--font-cjk)" }}>近7天</span>
    </div>
    {children}
  </div>
);

const MonAxis = () => (
  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, padding: "0 6px" }}>
    {MON_DATES.map(d => (
      <span key={d} style={{ fontSize: 11.5, color: "#9A9D8E", fontFamily: "var(--font-cjk)" }}>{d}</span>
    ))}
  </div>
);

const MonLegend = ({ items }) => (
  <div style={{ display: "flex", justifyContent: "center", gap: 22, marginTop: 14 }}>
    {items.map(it => (
      <span key={it.label} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12.5,
                                    color: "#5E6253", fontFamily: "var(--font-cjk)" }}>
        <span style={{ width: 16, height: it.bar ? 11 : 5, borderRadius: it.bar ? 2 : 3,
                       background: it.color, display: "inline-block" }} />
        {it.label}
      </span>
    ))}
  </div>
);

// 柱状图（产能与未分配积压）—— flex 实现，便于堆叠 已完成/未分配
const MonBars = () => {
  const data = [
    { u: 22, d: 0 }, { u: 60, d: 0 }, { u: 0, d: 0 }, { u: 0, d: 6 },
    { u: 34, d: 0 }, { u: 50, d: 0 }, { u: 76, d: 13 },
  ];
  return (
    <div style={{ position: "relative", height: 200 }}>
      {[0, 1, 2, 3].map(i => (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: `${i * 33.3}%`, height: 1, background: "#EFF1E8" }} />
      ))}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "flex-end",
                    justifyContent: "space-between", padding: "0 6px", gap: 10 }}>
        {data.map((b, i) => (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
                                justifyContent: "flex-end", height: "100%" }}>
            <div style={{ width: 30, display: "flex", flexDirection: "column", justifyContent: "flex-end", height: "100%" }}>
              {b.u > 0 && <div style={{ height: `${b.u}%`, background: "#C8CBB8", borderRadius: b.d ? 0 : "3px 3px 0 0" }} />}
              {b.d > 0 && <div style={{ height: `${b.d}%`, background: "#16180F", borderRadius: "0 0 3px 3px" }} />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const MonitorDashboard = ({ accent }) => (
  <>
    {/* 顶部统计卡 */}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 20 }}>
      {[
        { label: "生产总量",     value: "40,025", sub: "近七天新增 0", subColor: "#9A9D8E" },
        { label: "标注完成总量", value: "8",      sub: "近七天新增 0", subColor: "#9A9D8E" },
        { label: "累计审核完成", value: "1",      sub: "近七天平均通过率 100.0%", subColor: "#22a06b" },
        { label: "全量发布总数", value: "0",      sub: "近七天发布新增 0", subColor: "#9A9D8E" },
      ].map(s => (
        <div key={s.label} style={{ background: "#fff", border: "1px solid #E1E3D8",
                                     borderRadius: 16, padding: "20px 22px" }}>
          <div style={{ fontSize: 13, color: "#7E8273", fontWeight: 600, fontFamily: "var(--font-cjk)" }}>{s.label}</div>
          <div style={{ fontSize: 38, fontWeight: 800, color: "#16180F", marginTop: 10, letterSpacing: -0.5,
                        fontFamily: "var(--font-cjk)" }}>{s.value}</div>
          <div style={{ fontSize: 12.5, color: s.subColor, marginTop: 10, fontFamily: "var(--font-cjk)" }}>{s.sub}</div>
        </div>
      ))}
    </div>

    {/* 图表 2×2 */}
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      {/* 生产量走势 —— 面积图 */}
      <MonChartCard cat="生产" title="近一周生产量走势">
        <svg viewBox="0 0 700 200" preserveAspectRatio="none" style={{ width: "100%", height: 200, display: "block" }}>
          <defs>
            <linearGradient id="monArea1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C8CBB8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#C8CBB8" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3].map(i => (
            <line key={i} x1="0" y1={i * 60 + 10} x2="700" y2={i * 60 + 10} stroke="#EFF1E8" strokeWidth="1" />
          ))}
          <path d="M0,150 C45,150 75,70 120,58 C165,46 195,150 235,168 C275,184 300,176 345,150 C395,122 435,108 480,104 C535,98 575,70 615,52 C655,36 685,32 700,28 L700,200 L0,200 Z" fill="url(#monArea1)" />
          <path d="M0,150 C45,150 75,70 120,58 C165,46 195,150 235,168 C275,184 300,176 345,150 C395,122 435,108 480,104 C535,98 575,70 615,52 C655,36 685,32 700,28" stroke="#B6BAA6" strokeWidth="2" fill="none" />
          <path d="M0,188 C120,188 240,186 360,187 C480,188 600,187 700,186" stroke="#22a06b" strokeWidth="2.4" fill="none" />
        </svg>
        <MonAxis />
        <MonLegend items={[{ label: "笔记产量", color: "#C8CBB8" }, { label: "视频产量", color: "#22a06b" }]} />
      </MonChartCard>

      {/* 产能与未分配积压 —— 柱状图 */}
      <MonChartCard cat="标注" title="近一周产能与未分配积压">
        <MonBars />
        <MonAxis />
        <MonLegend items={[{ label: "已完成", color: "#16180F", bar: true }, { label: "未分配", color: "#C8CBB8", bar: true }]} />
      </MonChartCard>

      {/* 平均耗时走势 —— 折线 */}
      <MonChartCard cat="标注" title="近一周平均耗时走势">
        <svg viewBox="0 0 700 200" preserveAspectRatio="none" style={{ width: "100%", height: 200, display: "block" }}>
          {[0, 1, 2, 3].map(i => (
            <line key={i} x1="0" y1={i * 60 + 10} x2="700" y2={i * 60 + 10} stroke="#EFF1E8" strokeWidth="1" />
          ))}
          <path d="M40,70 C70,55 95,68 120,120 C150,182 190,196 260,198 L700,199" stroke="#2D7FF9" strokeWidth="2.4" fill="none" />
          <circle cx="40" cy="70" r="5" fill="#fff" stroke="#2D7FF9" strokeWidth="2.4" />
        </svg>
        <MonAxis />
        <MonLegend items={[{ label: "平均耗时(秒)", color: "#2D7FF9" }]} />
      </MonChartCard>

      {/* 审核完成量与通过率 —— 面积 + 标记 */}
      <MonChartCard cat="审核" title="近一周审核完成量与通过率">
        <svg viewBox="0 0 700 200" preserveAspectRatio="none" style={{ width: "100%", height: 200, display: "block" }}>
          <defs>
            <linearGradient id="monArea4" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5A623" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#F5A623" stopOpacity="0.03" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3].map(i => (
            <line key={i} x1="0" y1={i * 60 + 10} x2="700" y2={i * 60 + 10} stroke="#EFF1E8" strokeWidth="1" />
          ))}
          <path d="M40,150 C90,150 130,150 175,150 L175,200 L40,200 Z" fill="url(#monArea4)" />
          <path d="M40,150 L175,150" stroke="#F5A623" strokeWidth="2.4" fill="none" />
          <rect x="158" y="138" width="22" height="22" rx="3" fill="#F5A623" />
        </svg>
        <MonAxis />
        <MonLegend items={[{ label: "完成量", color: "#F5A623", bar: true }, { label: "通过率", color: "#22a06b" }]} />
      </MonChartCard>
    </div>
  </>
);

const BendListPage = ({ data, accent }) => {
  const [filter, setFilter] = useStateBe("全部");
  const rows = data.rows.filter(r => filter === "全部" || r.status === filter);

  return (
    <>
      <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
        {data.statuses.map(s => (
          <button key={s} onClick={() => setFilter(s)}
            style={{
              padding: "6px 12px", borderRadius: 999, border: "1px solid",
              background: filter === s ? "#16180F" : "#fff",
              borderColor: filter === s ? "#16180F" : "#E1E3D8",
              color: filter === s ? "#fff" : "#43473A",
              fontSize: 12.5, fontWeight: filter === s ? 600 : 500,
              cursor: "pointer", fontFamily: "inherit",
            }}>{s}</button>
        ))}
      </div>

      <div style={{ background: "#fff", border: "1px solid #E1E3D8", borderRadius: 12, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${data.cols.length}, 1fr)`,
                      padding: "12px 18px", background: "#fafafc",
                      borderBottom: "1px solid #E1E3D8",
                      fontSize: 11.5, fontWeight: 700, color: "#5E6253", letterSpacing: 0.5 }}>
          {data.cols.map(c => <div key={c}>{c}</div>)}
        </div>
        {rows.map((r, i) => {
          let cells = [];
          if (data.title === "标注") {
            cells = [
              <span style={{ fontFamily: "var(--font-cjk)", fontSize: 11.5, color: "#43473A" }}>{r.id}</span>,
              <span style={{ fontWeight: 600, color: "#16180F", fontSize: 12.5 }}>{r.dataset}</span>,
              <span style={{ fontSize: 12, color: "#5E6253" }}>{r.type}</span>,
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ flex: 1, height: 4, borderRadius: 2, background: "#f4f5f8", overflow: "hidden" }}>
                  <div style={{ width: `${r.progress}%`, height: "100%", background: accent }} />
                </div>
                <span style={{ fontSize: 11, color: "#5E6253", fontFamily: "var(--font-cjk)" }}>{r.progress}%</span>
              </div>,
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}><Avatar name={r.owner} size={20} /><span style={{ fontSize: 12 }}>{r.owner}</span></div>,
              <span style={{ fontSize: 11.5, color: "#7E8273" }}>{r.time}</span>,
              <span style={{ display: "inline-flex", padding: "2px 8px", borderRadius: 999,
                             background: `${statusColor(r.status)}18`, color: statusColor(r.status),
                             fontSize: 11, fontWeight: 600, alignSelf: "flex-start" }}>{r.status}</span>,
            ];
          } else if (data.title === "审核") {
            cells = [
              <span style={{ fontFamily: "var(--font-cjk)", fontSize: 11.5 }}>{r.id}</span>,
              <span style={{ fontSize: 12, color: "#5E6253" }}>{r.type}</span>,
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}><Avatar name={r.owner} size={20} /><span style={{ fontSize: 12 }}>{r.owner}</span></div>,
              <span style={{ fontSize: 12, color: "#16180F", fontWeight: 500 }}>{r.flow}</span>,
              <span style={{ fontSize: 11.5, color: "#7E8273" }}>{r.time}</span>,
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 12, fontWeight: 700,
                               color: r.score >= 90 ? "#22c55e" : r.score >= 80 ? "#f59e0b" : "#ef4444" }}>
                  {r.score}
                </span>
                <div style={{ flex: 1, height: 3, borderRadius: 2, background: "#f4f5f8", overflow: "hidden" }}>
                  <div style={{ width: `${r.score}%`, height: "100%",
                                background: r.score >= 90 ? "#22c55e" : r.score >= 80 ? "#f59e0b" : "#ef4444" }} />
                </div>
              </div>,
              <span style={{ display: "inline-flex", padding: "2px 8px", borderRadius: 999,
                             background: `${statusColor(r.status)}18`, color: statusColor(r.status),
                             fontSize: 11, fontWeight: 600, alignSelf: "flex-start" }}>{r.status}</span>,
            ];
          } else { // publish
            cells = [
              <div style={{ width: 40, height: 40, borderRadius: 6, overflow: "hidden", position: "relative" }}>
                <PlaceholderArt work={WORKS[i % WORKS.length]} />
              </div>,
              <span style={{ fontWeight: 600, fontSize: 12.5 }}>{r.title}</span>,
              <div style={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
                {r.channels.map(c => (
                  <span key={c} style={{ padding: "1px 6px", borderRadius: 4, background: "#f4f5f8",
                                          fontSize: 10.5, color: "#43473A", fontWeight: 600 }}>{c}</span>
                ))}
              </div>,
              <span style={{ fontSize: 11.5, color: "#5E6253" }}>{r.time}</span>,
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}><Avatar name={r.owner} size={20} /><span style={{ fontSize: 12 }}>{r.owner}</span></div>,
              <span style={{ fontSize: 11, color: "#5E6253" }}>{r.stats}</span>,
              <span style={{ display: "inline-flex", padding: "2px 8px", borderRadius: 999,
                             background: `${statusColor(r.status)}18`, color: statusColor(r.status),
                             fontSize: 11, fontWeight: 600, alignSelf: "flex-start" }}>{r.status}</span>,
            ];
          }
          return (
            <div key={i} style={{ display: "grid", gridTemplateColumns: `repeat(${data.cols.length}, 1fr)`,
                                   padding: "12px 18px", alignItems: "center",
                                   borderBottom: i < rows.length - 1 ? "1px solid #f4f5f8" : "none",
                                   transition: "background 0.15s", cursor: "pointer" }}
                 onMouseEnter={e => e.currentTarget.style.background = "#fafafc"}
                 onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              {cells.map((c, j) => <div key={j} style={{ minWidth: 0, display: "flex", alignItems: "center" }}>{c}</div>)}
            </div>
          );
        })}
      </div>
    </>
  );
};

const BendPage = ({ accent, mode }) => {
  const data = BENDS[mode];
  if (data.isLabelPage) return <LabelListPage accent={accent} />;
  if (data.isReviewPage) return <ReviewListPage accent={accent} />;
  if (data.isPublishPage) return <PublishListPage accent={accent} />;
  return (
    <div style={{ height: "100vh", overflowY: "auto", padding: "24px 28px 40px" }}>
      <div style={{ width: "100%", margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "flex-end", marginBottom: 18 }}>
          <div>
            <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5 }}>{data.title}</div>
            {data.subtitle && <div style={{ fontSize: 13, color: "#5E6253", marginTop: 4 }}>{data.subtitle}</div>}
          </div>
          <div style={{ flex: 1 }} />
          {!data.isDashboard && (
            <div style={{ position: "relative" }}>
              <input placeholder="搜索..."
                style={{ width: 240, padding: "9px 14px 9px 36px", borderRadius: 999,
                         border: "1px solid #E1E3D8", outline: "none", background: "#fff",
                         fontSize: 12.5, fontFamily: "inherit" }} />
              <div style={{ position: "absolute", left: 12, top: 9, color: "#7E8273" }}>
                <IconSearch size={15} />
              </div>
            </div>
          )}
        </div>

        {data.isDashboard ? <MonitorDashboard accent={accent} /> : data.isLabelPage ? <LabelListPage accent={accent} /> : <BendListPage data={data} accent={accent} />}
      </div>
    </div>
  );
};

window.BendPage = BendPage;

// ============ 标注任务列表（筛选表单 + 任务表 + 分页器）============
const LABEL_STATUS = {
  "未分配": { color: "#f59e0b", bg: "#FFF8E6" },
  "标注中": { color: "#2563eb", bg: "#E7F0FE" },
  "已完成": { color: "#059669", bg: "#E6F6EE" },
  "已驳回": { color: "#dc2626", bg: "#FCE9E7" },
};
const LABEL_ROWS = [
  { taskId: 238, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 2,   progress: "–", status: "未分配", creator: "zhuxiaoqi.19",  bindUser: "–", created: "2026-06-02 11:48:51", done: "-" },
  { taskId: 237, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 662, progress: "–", status: "未分配", creator: "niliwang.neil",  bindUser: "–", created: "2026-06-02 06:49:41", done: "-" },
  { taskId: 236, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 682, progress: "–", status: "未分配", creator: "niliwang.neil",  bindUser: "–", created: "2026-06-02 05:30:32", done: "-" },
  { taskId: 235, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 685, progress: "–", status: "未分配", creator: "niliwang.neil",  bindUser: "–", created: "2026-06-02 04:05:43", done: "-" },
  { taskId: 234, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 693, progress: "–", status: "未分配", creator: "niliwang.neil",  bindUser: "–", created: "2026-06-02 02:49:08", done: "-" },
  { taskId: 233, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 695, progress: "–", status: "未分配", creator: "niliwang.neil",  bindUser: "–", created: "2026-06-02 01:31:43", done: "-" },
  { taskId: 232, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 657, progress: "–", status: "未分配", creator: "niliwang.neil",  bindUser: "–", created: "2026-06-02 00:06:27", done: "-" },
  { taskId: 231, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 677, progress: "–", status: "未分配", creator: "niliwang.neil",  bindUser: "–", created: "2026-06-01 23:36:44", done: "-" },
  { taskId: 230, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 735, progress: "–", status: "未分配", creator: "niliwang.neil",  bindUser: "–", created: "2026-06-01 21:47:52", done: "-" },
  { taskId: 229, type: "视频", tplId: 31, tplName: "数字人口播视频模版", count: 500, progress: "–", status: "未分配", creator: "niliwang.neil", bindUser: "–", created: "2026-06-01 20:15:30", done: "-" },
];

const LabelListPage = ({ accent }) => {
  const [filter, setFilter] = React.useState("全部");
  const statuses = ["全部", "未分配", "标注中", "已完成", "已驳回"];
  const rows = LABEL_ROWS.filter(r => filter === "全部" || r.status === filter);

  return (
    <div style={{ height: "100%", overflowY: "auto", padding: "24px 28px 80px", background: "#F6F7F1" }}>
      <div style={{ width: "100%", margin: "0 auto" }}>
        <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, marginBottom: 18 }}>标注</div>

        {/* 筛选表单（上一版：6字段） */}
        <div style={{ background: "#fff", border: "1px solid #E1E3D8", borderRadius: 14, padding: "22px 24px", marginBottom: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "18px 28px" }}>
            <ProdField label="任务ID"><input style={prodInput} placeholder="英文逗号分割多个" /></ProdField>
            <ProdField label="数据集"><input style={prodInput} placeholder="请输入" /></ProdField>
            <ProdField label="类型"><div style={prodSelect}>全部<IconChevronDown size={15} /></div></ProdField>
            <ProdField label="状态"><div style={prodSelect}>全部<IconChevronDown size={15} /></div></ProdField>
            <ProdField label="标注员"><input style={prodInput} placeholder="请输入" /></ProdField>
            <ProdField label="创建时间"><div style={{ ...prodSelect, color: "#A9AC9C", fontSize: 12 }}>创建开始 至 创建结束</div></ProdField>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 18 }}>
            <button style={{ height: 38, padding: "0 22px", borderRadius: 8, border: "1px solid #E1E3D8",
              background: "#fff", color: "#43473A", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-cjk)" }}>重置</button>
            <button style={{ height: 38, padding: "0 22px", borderRadius: 8, border: "none",
              background: accent, color: "#0C0D0A", fontSize: 14, fontWeight: 700, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-cjk)" }}>
              <IconSearch size={15} /> 查询
            </button>
          </div>
        </div>

        {/* 状态筛选 + 导出（上一版样式） */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}>
          {statuses.map(s => (
            <button key={s} onClick={() => setFilter(s)}
              style={{ padding: "6px 12px", borderRadius: 999, border: "1px solid",
                background: filter === s ? "#16180F" : "#fff",
                borderColor: filter === s ? "#16180F" : "#E1E3D8",
                color: filter === s ? "#fff" : "#43473A",
                fontSize: 12.5, fontWeight: filter === s ? 600 : 500,
                cursor: "pointer", fontFamily: "inherit" }}>{s}</button>
          ))}
          <div style={{ flex: 1 }} />
          <button style={{ height: 36, padding: "0 16px", borderRadius: 8, border: "1px solid #E1E3D8",
            background: "#fff", color: "#43473A", fontSize: 13, fontWeight: 600, cursor: "pointer",
            display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-cjk)" }}>+ 创建标注任务</button>
          <button style={{ height: 36, padding: "0 16px", borderRadius: 8, border: "1px solid #E1E3D8",
            background: "#fff", color: "#A9AC9C", fontSize: 13, fontWeight: 600, cursor: "pointer",
            display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-cjk)" }}>导出统计表</button>
        </div>



        {/* 表格 */}
        <div style={{ background: "#fff", border: "1px solid #E1E3D8", borderRadius: 14, overflow: "hidden" }}>
          <div style={{ overflowX: "auto" }}>
          <div style={{ minWidth: 1300 }}>
            <div style={{ display: "grid",
              gridTemplateColumns: "44px 80px 70px 80px 1fr 80px 100px 96px 130px 100px 160px 130px",
              padding: "14px 18px", background: "#FBFCF7", borderBottom: "1px solid #E1E3D8",
              fontSize: 13, fontWeight: 700, color: "#43473A", fontFamily: "var(--font-cjk)", whiteSpace: "nowrap" }}>
              <div><input type="checkbox" /></div>
              <div>任务ID</div><div>类型</div><div>模板ID</div><div>模板名称</div><div>数据量</div>
              <div>进度</div><div>状态</div><div>生产创建人</div><div>关联人员</div><div>创建时间</div><div>完成时间</div>
            </div>
            {LABEL_ROWS.map((r, i) => {
              const st = LABEL_STATUS[r.status] || LABEL_STATUS["未分配"];
              return (
                <div key={i} style={{ display: "grid",
                  gridTemplateColumns: "44px 80px 70px 80px 1fr 80px 100px 96px 130px 100px 160px 130px",
                  padding: "13px 18px", alignItems: "center", fontSize: 13, color: "#16180F",
                  fontFamily: "var(--font-cjk)", borderBottom: i < LABEL_ROWS.length - 1 ? "1px solid #f4f5f8" : "none",
                  transition: "background .15s" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#FBFCF7"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <div><input type="checkbox" /></div>
                  <div style={{ fontFamily: "var(--font-cjk)" }}>{r.taskId}</div>
                  <div><span style={{ fontSize: 12, fontWeight: 600,
                    color: r.type === "视频" ? "#7E22CE" : "#C2410C",
                    background: r.type === "视频" ? "#F3E8FF" : "#FFF1E8",
                    borderRadius: 6, padding: "2px 8px" }}>{r.type}</span></div>
                  <div style={{ fontFamily: "var(--font-cjk)" }}>{r.tplId}</div>
                  <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.tplName}</div>
                  <div style={{ fontFamily: "var(--font-cjk)" }}>{r.count}</div>
                  <div style={{ color: r.progress === "–" ? "#A9AC9C" : "#16180F" }}>{r.progress}</div>
                  <div><span style={{ fontSize: 12, fontWeight: 600, color: st.color, background: st.bg,
                    borderRadius: 6, padding: "2px 9px" }}>{r.status}</span></div>
                  <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", color: "#43473A" }}>{r.creator}</div>
                  <div style={{ color: r.bindUser === "–" ? "#A9AC9C" : "#43473A" }}>{r.bindUser}</div>
                  <div style={{ fontSize: 12, color: "#7E8273", fontFamily: "var(--font-cjk)" }}>{r.created}</div>
                  <div style={{ fontSize: 12, color: r.done === "-" ? "#A9AC9C" : "#7E8273", fontFamily: "var(--font-cjk)" }}>{r.done}</div>
                </div>
              );
            })}
          </div>
          </div>
        </div>

        {/* 分页器 */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, marginTop: 18,
          fontSize: 13, color: "#43473A", fontFamily: "var(--font-cjk)" }}>
          <span style={{ marginRight: 8, color: "#7E8273" }}>共 238 条</span>
          {[1,2,3,4,5].map(n => (
            <span key={n} style={{ minWidth: 30, height: 30, borderRadius: 8, display: "flex",
              alignItems: "center", justifyContent: "center", cursor: "pointer",
              background: n === 1 ? accent : "#fff", border: "1px solid " + (n === 1 ? accent : "#E1E3D8"),
              fontWeight: n === 1 ? 700 : 500, color: "#16180F", fontFamily: "var(--font-cjk)" }}>{n}</span>
          ))}
          <span style={{ color: "#A9AC9C" }}>···</span>
          <span style={{ minWidth: 30, height: 30, borderRadius: 8, display: "flex", alignItems: "center",
            justifyContent: "center", border: "1px solid #E1E3D8", background: "#fff", fontFamily: "var(--font-cjk)" }}>24</span>
          <span style={{ marginLeft: 8, padding: "0 12px", height: 30, display: "flex", alignItems: "center",
            border: "1px solid #E1E3D8", borderRadius: 8, background: "#fff", color: "#5E6253" }}>10 条/页</span>
        </div>
      </div>
    </div>
  );
};

// ============ 审核任务列表 ============
const REVIEW_STATUS = {
  "未开始": { color: "#7E8273", bg: "#EDEFE6" },
  "审核中": { color: "#2563eb", bg: "#E7F0FE" },
  "已通过": { color: "#059669", bg: "#E6F6EE" },
  "已驳回": { color: "#dc2626", bg: "#FCE9E7" },
};
const REVIEW_ROWS = [
  { taskId: 72,  type: "笔记", tplId: "-", tplName: "-", count: 7692, status: "未开始", passCount: 0, passRate: "0.00%", creator: "zhaoyixuan.22", reviewer: "-", created: "2026-05-28 09:05:31", done: "-" },
  { taskId: 171, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 787, status: "未开始", passCount: 0, passRate: "0.00%", creator: "wengqiang.5", reviewer: "-", created: "2026-05-27 18:06:34", done: "-" },
  { taskId: 167, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 755, status: "未开始", passCount: 0, passRate: "0.00%", creator: "wengqiang.5", reviewer: "-", created: "2026-05-27 17:18:48", done: "-" },
  { taskId: 168, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 868, status: "未开始", passCount: 0, passRate: "0.00%", creator: "wengqiang.5", reviewer: "-", created: "2026-05-27 16:39:48", done: "-" },
  { taskId: 166, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 777, status: "未开始", passCount: 0, passRate: "0.00%", creator: "wengqiang.5", reviewer: "-", created: "2026-05-27 16:14:17", done: "-" },
  { taskId: 164, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 771, status: "未开始", passCount: 0, passRate: "0.00%", creator: "wengqiang.5", reviewer: "-", created: "2026-05-27 16:08:08", done: "-" },
  { taskId: 165, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 748, status: "未开始", passCount: 0, passRate: "0.00%", creator: "wengqiang.5", reviewer: "-", created: "2026-05-27 16:06:44", done: "-" },
  { taskId: 172, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 82,  status: "未开始", passCount: 0, passRate: "0.00%", creator: "wengqiang.5", reviewer: "-", created: "2026-05-27 16:03:53", done: "-" },
  { taskId: 173, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 775, status: "未开始", passCount: 0, passRate: "0.00%", creator: "wengqiang.5", reviewer: "-", created: "2026-05-27 16:03:25", done: "-" },
  { taskId: 169, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 849, status: "未开始", passCount: 0, passRate: "0.00%", creator: "wengqiang.5", reviewer: "-", created: "2026-05-27 13:41:55", done: "-" },
];

const ReviewListPage = ({ accent }) => {
  const [filter, setFilter] = useStateBe("全部");
  const statuses = ["全部", "未开始", "审核中", "已通过", "已驳回"];
  const rows = REVIEW_ROWS.filter(r => filter === "全部" || r.status === filter);
  return (
    <div style={{ height: "100%", overflowY: "auto", padding: "24px 28px 80px", background: "#F6F7F1" }}>
      <div style={{ width: "100%", margin: "0 auto" }}>
        <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, marginBottom: 18 }}>审核</div>
        {/* 筛选表单 */}
        <div style={{ background: "#fff", border: "1px solid #E1E3D8", borderRadius: 14, padding: "22px 24px", marginBottom: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "18px 28px" }}>
            <ProdField label="任务ID"><input style={prodInput} placeholder="英文逗号分割多个" /></ProdField>
            <ProdField label="类型"><div style={prodSelect}>全部<IconChevronDown size={15} /></div></ProdField>
            <ProdField label="状态"><div style={prodSelect}>全部<IconChevronDown size={15} /></div></ProdField>
            <ProdField label="生产创建人"><input style={prodInput} placeholder="请输入创建人" /></ProdField>
            <ProdField label="审核人"><input style={prodInput} placeholder="请输入审核人" /></ProdField>
            <ProdField label="模版ID"><input style={prodInput} placeholder="请输入模板ID" /></ProdField>
            <ProdField label="模版名称"><input style={prodInput} placeholder="请输入模板名称" /></ProdField>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 18 }}>
            <button style={{ height: 38, padding: "0 22px", borderRadius: 8, border: "1px solid #E1E3D8",
              background: "#fff", color: "#43473A", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-cjk)" }}>重置</button>
            <button style={{ height: 38, padding: "0 22px", borderRadius: 8, border: "none",
              background: accent, color: "#0C0D0A", fontSize: 14, fontWeight: 700, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-cjk)" }}>
              <IconSearch size={15} /> 查询
            </button>
          </div>
        </div>
        {/* 状态筛选 + 导出 */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}>
          {statuses.map(s => (
            <button key={s} onClick={() => setFilter(s)}
              style={{ padding: "6px 12px", borderRadius: 999, border: "1px solid",
                background: filter === s ? "#16180F" : "#fff",
                borderColor: filter === s ? "#16180F" : "#E1E3D8",
                color: filter === s ? "#fff" : "#43473A",
                fontSize: 12.5, fontWeight: filter === s ? 600 : 500,
                cursor: "pointer", fontFamily: "inherit" }}>{s}</button>
          ))}
          <div style={{ flex: 1 }} />
          <button style={{ height: 36, padding: "0 16px", borderRadius: 8, border: "1px solid #E1E3D8",
            background: "#fff", color: "#A9AC9C", fontSize: 13, fontWeight: 600, cursor: "pointer",
            display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-cjk)" }}>导出数据</button>
        </div>
        {/* 表格 */}
        <div style={{ background: "#fff", border: "1px solid #E1E3D8", borderRadius: 14, overflow: "hidden" }}>
          <div style={{ overflowX: "auto" }}>
          <div style={{ minWidth: 1400 }}>
            <div style={{ display: "grid",
              gridTemplateColumns: "44px 72px 70px 72px 1fr 80px 80px 100px 80px 120px 100px 160px 160px 70px",
              padding: "14px 18px", background: "#FBFCF7", borderBottom: "1px solid #E1E3D8",
              fontSize: 13, fontWeight: 700, color: "#43473A", fontFamily: "var(--font-cjk)", whiteSpace: "nowrap" }}>
              <div><input type="checkbox" /></div>
              <div>任务ID</div><div>类型</div><div>模版ID</div><div>模版名称</div><div>数据量</div>
              <div>状态</div><div>审核通过数据量</div><div>通过率</div><div>生产创建人</div><div>审核人</div>
              <div>标注任务创建时间</div><div>审核任务完成时间</div><div>操作</div>
            </div>
            {rows.map((r, i) => {
              const st = REVIEW_STATUS[r.status] || REVIEW_STATUS["未开始"];
              return (
                <div key={i} style={{ display: "grid",
                  gridTemplateColumns: "44px 72px 70px 72px 1fr 80px 80px 100px 80px 120px 100px 160px 160px 70px",
                  padding: "13px 18px", alignItems: "center", fontSize: 13, color: "#16180F",
                  fontFamily: "var(--font-cjk)", borderBottom: i < rows.length - 1 ? "1px solid #f4f5f8" : "none",
                  transition: "background .15s" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#FBFCF7"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <div><input type="checkbox" /></div>
                  <div>{r.taskId}</div>
                  <div><span style={{ fontSize: 12, fontWeight: 600, color: "#C2410C", background: "#FFF1E8", borderRadius: 6, padding: "2px 8px" }}>{r.type}</span></div>
                  <div>{r.tplId}</div>
                  <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.tplName}</div>
                  <div>{r.count}</div>
                  <div><span style={{ fontSize: 12, fontWeight: 600, color: st.color, background: st.bg, borderRadius: 6, padding: "2px 9px" }}>{r.status}</span></div>
                  <div>{r.passCount}</div>
                  <div>{r.passRate}</div>
                  <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", color: "#43473A" }}>{r.creator}</div>
                  <div style={{ color: "#43473A" }}>{r.reviewer}</div>
                  <div style={{ fontSize: 12, color: "#7E8273" }}>{r.created}</div>
                  <div style={{ fontSize: 12, color: r.done === "-" ? "#A9AC9C" : "#7E8273" }}>{r.done}</div>
                  <div><span style={{ fontSize: 13, color: "#5F6E00", fontWeight: 600, cursor: "pointer" }}>审核</span></div>
                </div>
              );
            })}
          </div>
          </div>
        </div>
        {/* 分页器 */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, marginTop: 18,
          fontSize: 13, color: "#43473A", fontFamily: "var(--font-cjk)" }}>
          <span style={{ marginRight: 8, color: "#7E8273" }}>共 142 条</span>
          {[1,2,3,4,5].map(n => (
            <span key={n} style={{ minWidth: 30, height: 30, borderRadius: 8, display: "flex",
              alignItems: "center", justifyContent: "center", cursor: "pointer",
              background: n === 1 ? accent : "#fff", border: "1px solid " + (n === 1 ? accent : "#E1E3D8"),
              fontWeight: n === 1 ? 700 : 500, color: "#16180F" }}>{n}</span>
          ))}
          <span style={{ color: "#A9AC9C" }}>···</span>
          <span style={{ minWidth: 30, height: 30, borderRadius: 8, display: "flex", alignItems: "center",
            justifyContent: "center", border: "1px solid #E1E3D8", background: "#fff" }}>15</span>
          <span style={{ marginLeft: 8, padding: "0 12px", height: 30, display: "flex", alignItems: "center",
            border: "1px solid #E1E3D8", borderRadius: 8, background: "#fff", color: "#5E6253" }}>10 条/页</span>
        </div>
      </div>
    </div>
  );
};

// ============ 发布任务列表 ============
const PUBLISH_STATUS = {
  "未发布": { color: "#059669", bg: "#E6F6EE" },
  "失败":   { color: "#dc2626", bg: "#FCE9E7" },
  "已发布": { color: "#2563eb", bg: "#E7F0FE" },
};
const PUBLISH_ROWS = [
  { taskId: 135, type: "笔记", tplId: 27, tplName: "最新批量生产模版", passCount: 9,  status: "失败",  creator: "wengqiang.5",  reviewer: "wengqiang.5", publisher: "wengqiang.5",  labelDone: "2026-05-26 17:33:24", reviewDone: "2026-05-27 05:52:11" },
  { taskId: 128, type: "笔记", tplId: 49, tplName: "评价模版V2",       passCount: 0,  status: "未发布", creator: "xushuai.133",  reviewer: "-",           publisher: "xushuai.133",  labelDone: "-",                    reviewDone: "-" },
  { taskId: 126, type: "笔记", tplId: 45, tplName: "评价批量跑",       passCount: 0,  status: "未发布", creator: "xushuai.133",  reviewer: "-",           publisher: "xushuai.133",  labelDone: "-",                    reviewDone: "-" },
  { taskId: 114, type: "笔记", tplId: 45, tplName: "评价批量跑",       passCount: 0,  status: "未发布", creator: "xushuai.133",  reviewer: "-",           publisher: "xushuai.133",  labelDone: "-",                    reviewDone: "-" },
  { taskId: 101, type: "笔记", tplId: 27, tplName: "最新批量生产模版", passCount: 68, status: "失败",  creator: "wengqiang.5",  reviewer: "wengqiang.5", publisher: "wengqiang.5",  labelDone: "2026-05-22 18:00:59", reviewDone: "2026-05-26 06:15:24" },
  { taskId: 82,  type: "笔记", tplId: 18, tplName: "批量发布测试模版", passCount: 2,  status: "未发布", creator: "zhuxiaoqi.19", reviewer: "huyani.3",    publisher: "huyani.3",     labelDone: "2026-05-21 20:37:44", reviewDone: "2026-05-28 13:27:24" },
  { taskId: 59,  type: "笔记", tplId: 27, tplName: "最新批量生产模版", passCount: 36, status: "失败",  creator: "wengqiang.5",  reviewer: "wengqiang.5", publisher: "wengqiang.5",  labelDone: "2026-05-22 17:10:19", reviewDone: "2026-05-26 06:13:13" },
  { taskId: 44,  type: "笔记", tplId: "-", tplName: "-",               passCount: 1,  status: "失败",  creator: "zhengfan.19",  reviewer: "zhaoyixuan.22", publisher: "zhaoyixuan.22", labelDone: "2026-04-29 20:47:27", reviewDone: "2026-05-19 02:51:30" },
];

const PublishListPage = ({ accent }) => {
  const [filter, setFilter] = useStateBe("全部");
  const statuses = ["全部", "未发布", "已发布", "失败"];
  const rows = PUBLISH_ROWS.filter(r => filter === "全部" || r.status === filter);
  return (
    <div style={{ height: "100%", overflowY: "auto", padding: "24px 28px 80px", background: "#F6F7F1" }}>
      <div style={{ width: "100%", margin: "0 auto" }}>
        <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, marginBottom: 18 }}>发布</div>
        {/* 筛选表单 */}
        <div style={{ background: "#fff", border: "1px solid #E1E3D8", borderRadius: 14, padding: "22px 24px", marginBottom: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "18px 28px" }}>
            <ProdField label="任务ID"><input style={prodInput} placeholder="英文逗号分割多个" /></ProdField>
            <ProdField label="类型"><div style={prodSelect}>全部<IconChevronDown size={15} /></div></ProdField>
            <ProdField label="状态"><div style={prodSelect}>全部<IconChevronDown size={15} /></div></ProdField>
            <ProdField label="生产创建人"><input style={prodInput} placeholder="请输入创建人" /></ProdField>
            <ProdField label="审核人"><input style={prodInput} placeholder="请输入审核人" /></ProdField>
            <ProdField label="发布人"><input style={prodInput} placeholder="请输入发布人" /></ProdField>
            <ProdField label="模版ID"><input style={prodInput} placeholder="请输入模板ID" /></ProdField>
            <ProdField label="模版名称"><input style={prodInput} placeholder="请输入模板名称" /></ProdField>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 18 }}>
            <button style={{ height: 38, padding: "0 22px", borderRadius: 8, border: "1px solid #E1E3D8",
              background: "#fff", color: "#43473A", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-cjk)" }}>重置</button>
            <button style={{ height: 38, padding: "0 22px", borderRadius: 8, border: "none",
              background: accent, color: "#0C0D0A", fontSize: 14, fontWeight: 700, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-cjk)" }}>
              <IconSearch size={15} /> 查询
            </button>
          </div>
        </div>
        {/* 状态筛选 + 导出 */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}>
          {statuses.map(s => (
            <button key={s} onClick={() => setFilter(s)}
              style={{ padding: "6px 12px", borderRadius: 999, border: "1px solid",
                background: filter === s ? "#16180F" : "#fff",
                borderColor: filter === s ? "#16180F" : "#E1E3D8",
                color: filter === s ? "#fff" : "#43473A",
                fontSize: 12.5, fontWeight: filter === s ? 600 : 500,
                cursor: "pointer", fontFamily: "inherit" }}>{s}</button>
          ))}
          <div style={{ flex: 1 }} />
          <button style={{ height: 36, padding: "0 16px", borderRadius: 8, border: "1px solid #E1E3D8",
            background: "#fff", color: "#A9AC9C", fontSize: 13, fontWeight: 600, cursor: "pointer",
            display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-cjk)" }}>导出数据</button>
        </div>
        {/* 表格 */}
        <div style={{ background: "#fff", border: "1px solid #E1E3D8", borderRadius: 14, overflow: "hidden" }}>
          <div style={{ overflowX: "auto" }}>
          <div style={{ minWidth: 1400 }}>
            <div style={{ display: "grid",
              gridTemplateColumns: "44px 72px 70px 72px 1fr 100px 80px 120px 100px 110px 160px 160px 100px",
              padding: "14px 18px", background: "#FBFCF7", borderBottom: "1px solid #E1E3D8",
              fontSize: 13, fontWeight: 700, color: "#43473A", fontFamily: "var(--font-cjk)", whiteSpace: "nowrap" }}>
              <div><input type="checkbox" /></div>
              <div>任务ID</div><div>类型</div><div>模版ID</div><div>模版名称</div><div>审核通过数据量</div>
              <div>状态</div><div>生产创建人</div><div>审核人</div><div>发布人</div>
              <div>标注完成时间</div><div>审核完成时间</div><div>操作</div>
            </div>
            {rows.map((r, i) => {
              const st = PUBLISH_STATUS[r.status] || PUBLISH_STATUS["未发布"];
              const isFailed = r.status === "失败";
              const isUnpub = r.status === "未发布";
              return (
                <div key={i} style={{ display: "grid",
                  gridTemplateColumns: "44px 72px 70px 72px 1fr 100px 80px 120px 100px 110px 160px 160px 100px",
                  padding: "13px 18px", alignItems: "center", fontSize: 13, color: "#16180F",
                  fontFamily: "var(--font-cjk)", borderBottom: i < rows.length - 1 ? "1px solid #f4f5f8" : "none",
                  transition: "background .15s" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#FBFCF7"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <div><input type="checkbox" /></div>
                  <div>{r.taskId}</div>
                  <div><span style={{ fontSize: 12, fontWeight: 600, color: "#C2410C", background: "#FFF1E8", borderRadius: 6, padding: "2px 8px" }}>{r.type}</span></div>
                  <div>{r.tplId}</div>
                  <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.tplName}</div>
                  <div>{r.passCount}</div>
                  <div><span style={{ fontSize: 12, fontWeight: 600, color: st.color, background: st.bg, borderRadius: 6, padding: "2px 9px" }}>{r.status}</span></div>
                  <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", color: "#43473A" }}>{r.creator}</div>
                  <div style={{ color: "#43473A" }}>{r.reviewer}</div>
                  <div style={{ color: "#43473A" }}>{r.publisher}</div>
                  <div style={{ fontSize: 12, color: r.labelDone === "-" ? "#A9AC9C" : "#7E8273" }}>{r.labelDone}</div>
                  <div style={{ fontSize: 12, color: r.reviewDone === "-" ? "#A9AC9C" : "#7E8273" }}>{r.reviewDone}</div>
                  <div style={{ display: "flex", gap: 12 }}>
                    <span style={{ fontSize: 13, color: "#5F6E00", fontWeight: 600, cursor: "pointer" }}>查看</span>
                    {isUnpub && <span style={{ fontSize: 13, color: "#5F6E00", fontWeight: 600, cursor: "pointer" }}>发布</span>}
                  </div>
                </div>
              );
            })}
          </div>
          </div>
        </div>
        {/* 分页器 */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, marginTop: 18,
          fontSize: 13, color: "#43473A", fontFamily: "var(--font-cjk)" }}>
          <span style={{ marginRight: 8, color: "#7E8273" }}>共 48 条</span>
          {[1,2,3,4,5].map(n => (
            <span key={n} style={{ minWidth: 30, height: 30, borderRadius: 8, display: "flex",
              alignItems: "center", justifyContent: "center", cursor: "pointer",
              background: n === 1 ? accent : "#fff", border: "1px solid " + (n === 1 ? accent : "#E1E3D8"),
              fontWeight: n === 1 ? 700 : 500, color: "#16180F" }}>{n}</span>
          ))}
          <span style={{ marginLeft: 8, padding: "0 12px", height: 30, display: "flex", alignItems: "center",
            border: "1px solid #E1E3D8", borderRadius: 8, background: "#fff", color: "#5E6253" }}>10 条/页</span>
        </div>
      </div>
    </div>
  );
};

// ============ 生产任务列表（对齐真实「生产」页：筛选表单 + 任务表 + 分页）============
// 状态色来自 getProductionPackageStatusDisplay：排队中/进行中/已完成/失败/已取消
const PROD_STATUS = {
  "排队中": { color: "#6b7280", bg: "#EDEFE6" },
  "进行中": { color: "#2563eb", bg: "#E7F0FE" },
  "已完成": { color: "#059669", bg: "#E6F6EE" },
  "失败":   { color: "#dc2626", bg: "#FCE9E7" },
  "已取消": { color: "#9ca3af", bg: "#F1F2ED" },
};
const PROD_ROWS = [
  { taskId: 256, type: "笔记", tplId: 27, tplName: "夏日饮品种草批量模版", count: 1000, progress: 100, status: "已完成", owner: "niliwang.neil", created: "2026-06-02 13:49:30", done: "2026-06-02 14:12:08", dur: "22分48秒" },
  { taskId: 257, type: "视频", tplId: 31, tplName: "数字人口播视频模版", count: 500,  progress: 64,  status: "进行中", owner: "niliwang.neil", created: "2026-06-02 13:49:30", done: "-", dur: "-" },
  { taskId: 258, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 1000, progress: 0,   status: "排队中", owner: "niliwang.neil", created: "2026-06-02 13:49:30", done: "-", dur: "-" },
  { taskId: 259, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 1000, progress: 0,   status: "排队中", owner: "niliwang.neil", created: "2026-06-02 13:49:30", done: "-", dur: "-" },
  { taskId: 253, type: "视频", tplId: 44, tplName: "商品展示动态视频", count: 320,  progress: 100, status: "已完成", owner: "liuyang.7",     created: "2026-06-02 13:49:29", done: "2026-06-02 13:58:41", dur: "9分12秒" },
  { taskId: 254, type: "笔记", tplId: 27, tplName: "家居好物清单模版",   count: 800,  progress: 38,  status: "进行中", owner: "liuyang.7",     created: "2026-06-02 13:49:29", done: "-", dur: "-" },
  { taskId: 255, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 1000, progress: 0,   status: "失败",   owner: "niliwang.neil", created: "2026-06-02 13:49:29", done: "2026-06-02 13:50:02", dur: "33秒" },
  { taskId: 250, type: "视频", tplId: 31, tplName: "数字人口播视频模版", count: 500,  progress: 0,   status: "已取消", owner: "niliwang.neil", created: "2026-06-02 13:49:28", done: "-", dur: "-" },
  { taskId: 251, type: "笔记", tplId: 27, tplName: "美妆达人带货模版",   count: 1200, progress: 100, status: "已完成", owner: "wangfang.2",    created: "2026-06-02 13:49:28", done: "2026-06-02 14:30:15", dur: "40分47秒" },
  { taskId: 252, type: "笔记", tplId: 27, tplName: "最新批量生产模版", count: 1000, progress: 82,  status: "进行中", owner: "niliwang.neil", created: "2026-06-02 13:49:28", done: "-", dur: "-" },
];

const ProdField = ({ label, children }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
    <span style={{ fontSize: 13, color: "#43473A", whiteSpace: "nowrap", fontFamily: "var(--font-cjk)" }}>{label}：</span>
    <div style={{ flex: 1, minWidth: 0 }}>{children}</div>
  </div>
);
const prodInput = { width: "100%", boxSizing: "border-box", height: 38, padding: "0 12px",
  border: "1px solid #E1E3D8", borderRadius: 8, outline: "none", fontSize: 13,
  fontFamily: "var(--font-cjk)", color: "#16180F", background: "#fff" };
const prodSelect = { ...prodInput, display: "flex", alignItems: "center", justifyContent: "space-between",
  color: "#7E8273", cursor: "pointer" };

const ProductionListPage = ({ accent }) => {
  const [detail, setDetail] = useStateBe(null);
  const [filter, setFilter] = useStateBe("全部");
  const statuses = ["全部", "排队中", "进行中", "已完成", "失败", "已取消"];
  const rows = PROD_ROWS.filter(r => filter === "全部" || r.status === filter);
  return (
    <div style={{ height: "100%", overflowY: "auto", padding: "24px 28px 80px", background: "#F6F7F1" }}>
      <div style={{ width: "100%", margin: "0 auto" }}>
        <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, marginBottom: 18 }}>生产</div>

        {/* 筛选表单 */}
        <div style={{ background: "#fff", border: "1px solid #E1E3D8", borderRadius: 14, padding: "22px 24px", marginBottom: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "18px 28px" }}>
            <ProdField label="任务ID"><input style={prodInput} placeholder="英文逗号分割多个" /></ProdField>
            <ProdField label="类型"><div style={prodSelect}>全部<IconChevronDown size={15} /></div></ProdField>
            <ProdField label="状态"><div style={prodSelect}>全部<IconChevronDown size={15} /></div></ProdField>
            <ProdField label="生产创建人"><input style={prodInput} placeholder="请输入" /></ProdField>
            <ProdField label="模版ID"><input style={prodInput} placeholder="请输入" /></ProdField>
            <ProdField label="模版名称"><input style={prodInput} placeholder="请输入" /></ProdField>
            <ProdField label="创建时间"><div style={{ ...prodSelect, color: "#A9AC9C", fontSize: 12 }}>创建开始 至 创建结束</div></ProdField>
            <ProdField label="完成时间"><div style={{ ...prodSelect, color: "#A9AC9C", fontSize: 12 }}>完成开始 至 完成结束</div></ProdField>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 18 }}>
            <button style={{ height: 38, padding: "0 22px", borderRadius: 8, border: "1px solid #E1E3D8",
              background: "#fff", color: "#43473A", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-cjk)" }}>重置</button>
            <button style={{ height: 38, padding: "0 22px", borderRadius: 8, border: "none",
              background: accent, color: "#0C0D0A", fontSize: 14, fontWeight: 700, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-cjk)" }}>
              <IconSearch size={15} /> 查询
            </button>
          </div>
        </div>

        {/* 状态筛选 + 导出 */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}>
          {statuses.map(s => (
            <button key={s} onClick={() => setFilter(s)}
              style={{ padding: "6px 12px", borderRadius: 999, border: "1px solid",
                background: filter === s ? "#16180F" : "#fff",
                borderColor: filter === s ? "#16180F" : "#E1E3D8",
                color: filter === s ? "#fff" : "#43473A",
                fontSize: 12.5, fontWeight: filter === s ? 600 : 500,
                cursor: "pointer", fontFamily: "inherit" }}>{s}</button>
          ))}
          <div style={{ flex: 1 }} />
          <button style={{ height: 36, padding: "0 16px", borderRadius: 8, border: "1px solid #E1E3D8",
            background: "#fff", color: "#A9AC9C", fontSize: 13, fontWeight: 600, cursor: "pointer",
            display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-cjk)" }}>导出数据</button>
        </div>

        {/* 表格 */}
        <div style={{ background: "#fff", border: "1px solid #E1E3D8", borderRadius: 14, overflow: "hidden" }}>
         <div style={{ overflowX: "auto" }}>
         <div style={{ minWidth: 1300 }}>
          <div style={{ display: "grid", gridTemplateColumns: "44px 80px 70px 80px 1fr 80px 130px 96px 130px 160px 160px 90px 110px",
            padding: "14px 18px", background: "#FBFCF7", borderBottom: "1px solid #E1E3D8",
            fontSize: 13, fontWeight: 700, color: "#43473A", fontFamily: "var(--font-cjk)", whiteSpace: "nowrap" }}>
            <div><input type="checkbox" /></div>
            <div>任务ID</div><div>类型</div><div>模版ID</div><div>模版名称</div><div>数据量</div>
            <div>进度</div><div>状态</div><div>生产创建人</div><div>创建时间</div><div>完成时间</div><div>耗时</div><div>操作</div>
          </div>
          {rows.map((r, i) => {
            const st = PROD_STATUS[r.status] || PROD_STATUS["排队中"];
            const isDone = r.status === "已完成";
            const canCancel = r.status === "排队中" || r.status === "进行中";
            return (
            <div key={i} style={{ display: "grid",
              gridTemplateColumns: "44px 80px 70px 80px 1fr 80px 130px 96px 130px 160px 160px 90px 110px",
              padding: "13px 18px", alignItems: "center", fontSize: 13, color: "#16180F",
              fontFamily: "var(--font-cjk)", borderBottom: i < rows.length - 1 ? "1px solid #f4f5f8" : "none",
              transition: "background .15s" }}
              onMouseEnter={e => e.currentTarget.style.background = "#FBFCF7"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              <div><input type="checkbox" /></div>
              <div style={{ fontFamily: "var(--font-cjk)" }}>{r.taskId}</div>
              <div><span style={{ fontSize: 12, fontWeight: 600,
                color: r.type === "视频" ? "#7E22CE" : "#C2410C",
                background: r.type === "视频" ? "#F3E8FF" : "#FFF1E8",
                borderRadius: 6, padding: "2px 8px" }}>{r.type}</span></div>
              <div style={{ fontFamily: "var(--font-cjk)" }}>{r.tplId}</div>
              <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.tplName}</div>
              <div style={{ fontFamily: "var(--font-cjk)" }}>{r.count}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ flex: 1, height: 5, borderRadius: 3, background: "#EDEFE6", overflow: "hidden" }}>
                  <div style={{ width: r.progress + "%", height: "100%",
                    background: r.status === "失败" ? "#dc2626" : accent }} />
                </div>
                <span style={{ fontSize: 11, color: "#7E8273", fontFamily: "var(--font-cjk)" }}>{r.progress}%</span>
              </div>
              <div><span style={{ fontSize: 12, fontWeight: 600, color: st.color, background: st.bg,
                borderRadius: 6, padding: "2px 9px" }}>{r.status}</span></div>
              <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", color: "#43473A" }}>{r.owner}</div>
              <div style={{ fontSize: 12, color: "#7E8273", fontFamily: "var(--font-cjk)" }}>{r.created}</div>
              <div style={{ fontSize: 12, color: r.done === "-" ? "#A9AC9C" : "#7E8273", fontFamily: "var(--font-cjk)" }}>{r.done}</div>
              <div style={{ fontSize: 12, color: "#5E6253" }}>{r.dur}</div>
              <div style={{ display: "flex", gap: 12 }}>
                {isDone && <span onClick={() => setDetail(r)} style={{ fontSize: 13, color: "#5F6E00", fontWeight: 600, cursor: "pointer" }}>查看</span>}
                {canCancel && <span style={{ fontSize: 13, color: "#dc2626", cursor: "pointer" }}>取消</span>}
                {!isDone && !canCancel && <span style={{ fontSize: 13, color: "#CDD0C2" }}>-</span>}
              </div>
            </div>
            );
          })}
         </div>
         </div>
        </div>

        {/* 分页 */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, marginTop: 18,
          fontSize: 13, color: "#43473A", fontFamily: "var(--font-cjk)" }}>
          <span style={{ marginRight: 8, color: "#7E8273" }}>共 223 条</span>
          {[1,2,3,4,5].map(n => (
            <span key={n} style={{ minWidth: 30, height: 30, borderRadius: 8, display: "flex",
              alignItems: "center", justifyContent: "center", cursor: "pointer",
              background: n === 1 ? accent : "#fff", border: "1px solid " + (n === 1 ? accent : "#E1E3D8"),
              fontWeight: n === 1 ? 700 : 500, color: "#16180F", fontFamily: "var(--font-cjk)" }}>{n}</span>
          ))}
          <span style={{ color: "#A9AC9C" }}>···</span>
          <span style={{ minWidth: 30, height: 30, borderRadius: 8, display: "flex", alignItems: "center",
            justifyContent: "center", border: "1px solid #E1E3D8", background: "#fff", fontFamily: "var(--font-cjk)" }}>23</span>
          <span style={{ marginLeft: 8, padding: "0 12px", height: 30, display: "flex", alignItems: "center",
            border: "1px solid #E1E3D8", borderRadius: 8, background: "#fff", color: "#5E6253" }}>10 条/页</span>
        </div>
      </div>
      {detail && <PrePublishDetail row={detail} accent={accent} onClose={() => setDetail(null)} />}
    </div>
  );
};
window.ProductionListPage = ProductionListPage;

// ============ 二级：预发布详情（点「查看」进入）—— 只读画廊 + 手机笔记卡 ============
const PrePublishDetail = ({ row, accent, onClose }) => {
  const covers = ["feed/2.jpg", "feed/12.jpg", "feed/5.jpg", "feed/9.jpg", "feed/3.jpg", "feed/13.jpg", "feed/11.jpg", "feed/1.jpg", "feed/10.jpg", "feed/4.jpg"];
  const captions = ["夏日气泡水 清爽一夏☀️", "辙女子同款开袋测评", "商品主图 | 高级感质感", "家居好物清单分享", "国风插画封面设计", "母婴种草短视频", "数码测评图文模版", "美食探店 Vlog", "营销海报 618 大促", "口播视频脚本"];
  const isVideo = row.type === "视频";
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 90, background: "#F6F7F1", display: "flex", flexDirection: "column" }}>
      {/* 顶栏 */}
      <div style={{ height: 60, flexShrink: 0, background: "#fff", borderBottom: "1px solid #E1E3D8",
        display: "flex", alignItems: "center", gap: 14, padding: "0 24px" }}>
        <button onClick={onClose} title="返回"
          style={{ width: 34, height: 34, borderRadius: 8, border: "1px solid #E1E3D8", background: "#fff",
            cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#16180F" }}
          onMouseEnter={e => e.currentTarget.style.background = "#EDEFE6"}
          onMouseLeave={e => e.currentTarget.style.background = "#fff"}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        </button>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#16180F", fontFamily: "var(--font-cjk)" }}>
            {row.tplName}
            <span style={{ marginLeft: 10, fontSize: 11, fontWeight: 600, color: "#5E6253",
              background: "#EDEFE6", borderRadius: 6, padding: "2px 8px" }}>只读</span>
          </div>
          <div style={{ fontSize: 12, color: "#7E8273", fontFamily: "var(--font-cjk)", marginTop: 2 }}>
            任务 #{row.taskId} · 共 {row.count} 条 · 预发布预览
          </div>
        </div>
        <div style={{ flex: 1 }} />
        <button style={{ height: 38, padding: "0 20px", borderRadius: 9999, border: "none",
          background: accent, color: "#0C0D0A", fontSize: 14, fontWeight: 700, cursor: "pointer",
          boxShadow: "0 6px 18px rgba(207,239,0,0.4)", fontFamily: "var(--font-cjk)" }}>一键发布</button>
      </div>
      {/* 画廊 */}
      <div style={{ flex: 1, overflowY: "auto", padding: "24px 28px 48px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 18, width: "100%", margin: "0 auto" }}>
          {covers.map((src, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 14, overflow: "hidden",
              border: "1px solid #E1E3D8", boxShadow: "0 2px 8px rgba(20,22,14,0.04)", cursor: "pointer",
              transition: "box-shadow .16s, transform .16s" }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 12px 28px rgba(20,22,14,0.12)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 2px 8px rgba(20,22,14,0.04)"; e.currentTarget.style.transform = "none"; }}>
              <div style={{ position: "relative", width: "100%", aspectRatio: "3/4", background: "#EDEFE6" }}>
                <img src={src} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <span style={{ position: "absolute", top: 8, left: 8, fontSize: 11, color: "#fff", fontWeight: 600,
                  background: "rgba(0,0,0,0.42)", backdropFilter: "blur(4px)", borderRadius: 6, padding: "2px 8px" }}>#{i + 1}</span>
                {isVideo && (
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.92)" }}>
                    <IconPlay size={30} />
                  </div>
                )}
              </div>
              <div style={{ padding: "10px 12px 12px" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#16180F", fontFamily: "var(--font-cjk)",
                  lineHeight: 1.4, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{captions[i % captions.length]}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8 }}>
                  <span style={{ fontSize: 11, color: "#5F6E00", fontWeight: 600, background: "#F2FCB8", borderRadius: 5, padding: "1px 7px" }}>已生成</span>
                  <span style={{ flex: 1 }} />
                  <span style={{ fontSize: 11, color: "#A9AC9C", fontFamily: "var(--font-cjk)" }}>SKU-{row.taskId}{String(i + 1).padStart(2, "0")}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============ 生产 Hub：内部 tab 切换 标注 / 审核 / 发布 / 监控 ============
const ProductionHub = ({ accent }) => {
  const [tab, setTab] = useStateBe("production");
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <div style={{ borderBottom: "1px solid #E1E3D8", padding: "14px 28px 0", background: "#fff" }}>
        <div style={{ display: "flex", gap: 4 }}>
          {[
            { key: "production", label: "生产" },
            { key: "monitor", label: "监控" },
            { key: "label",   label: "标注" },
            { key: "review",  label: "审核" },
            { key: "publish", label: "发布" },
          ].map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              style={{
                position: "relative", padding: "10px 14px", border: "none",
                background: "transparent", cursor: "pointer",
                fontSize: 14, fontWeight: tab === t.key ? 700 : 500,
                color: tab === t.key ? "#0C0D0A" : "#5E6253",
                fontFamily: "inherit",
              }}>
              {t.label}
              {tab === t.key && (
                <div style={{ position: "absolute", left: 14, right: 14, bottom: -1, height: 3,
                              background: "#0C0D0A", borderRadius: 3 }} />
              )}
            </button>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        {tab === "production" ? <ProductionListPage accent={accent} /> : <BendPage accent={accent} mode={tab} />}
      </div>
    </div>
  );
};

window.ProductionHub = ProductionHub;
