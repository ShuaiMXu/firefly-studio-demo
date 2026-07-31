/* global React, Firefly, IconArrowUp, IconImage, IconVideo, IconAgent, IconWorkflow, IconSkill, IconSearch, IconChevronDown, IconArrowRight, IconHeart, IconBookmark, IconMore, IconPlay, IconSparkle, IconPlus, IconClose, HERO_CATEGORIES, TOP_TABS, SUB_TAGS, WORKS, WORK_AUTHORS, PlaceholderArt, Avatar */

// 萤火虫 AI 首页 —— 堆友形态：Hero 大输入框 + 4 彩条品类 + 作品瀑布流
// 调色：黑 #0C0D0A + 荧光黄绿 #CFEF00 + 纯白背景

const LIME = "#CFEF00";
const BLACK = "#0C0D0A";

const { useState, useMemo } = React;

// 注入弹出动画关键帧（仅一次）
if (typeof document !== "undefined" && !document.getElementById("fa-hero-pop")) {
  const s = document.createElement("style");
  s.id = "fa-hero-pop";
  s.textContent = "@keyframes faPop{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:translateY(0)}}"
    + "@keyframes bloomA{0%{transform:translate(-6%,0) scale(1)}50%{transform:translate(9%,5%) scale(1.2)}100%{transform:translate(-6%,0) scale(1)}}"
    + "@keyframes bloomB{0%{transform:translate(6%,2%) scale(1.12)}50%{transform:translate(-8%,-4%) scale(1)}100%{transform:translate(6%,2%) scale(1.12)}}"
    + "@keyframes bloomC{0%{transform:translate(0,3%) scale(1.05)}50%{transform:translate(-5%,-2%) scale(1.22)}100%{transform:translate(0,3%) scale(1.05)}}"
    + "@keyframes fireflyWobble{0%{transform:rotate(0deg)}30%{transform:rotate(7deg)}60%{transform:rotate(-5deg)}82%{transform:rotate(2deg)}100%{transform:rotate(0deg)}}"
    + "@keyframes heroLimeGrow{0%{transform:scaleX(0)}100%{transform:scaleX(1)}}"
    + "@keyframes typeHey{from{clip-path:inset(-0.25em 100% -0.3em 0)}to{clip-path:inset(-0.25em 0 -0.3em 0)}}"
    + "@keyframes caretBlink{0%,100%{opacity:1}50%{opacity:0}}"
    + "@keyframes caretHide{to{opacity:0}}"
    + ".hero-firefly{transform-origin:top left}"
    + "@keyframes heroTitleSlide{0%{transform:translateX(-69px);animation-timing-function:linear}3%{transform:translateX(0)}90%{transform:translateX(0)}99.5%{transform:translateX(-85px);animation-timing-function:linear}100%{transform:translateX(-69px)}}"
    + ".hero-slidegroup{animation:heroTitleSlide 10s cubic-bezier(.5,0,.2,1) infinite}";
  document.head.appendChild(s);
}

// —— Skill 数据 & 下拉菜单（首页 Hero / 底部浮层共用）——
const SKILL_LIST = [
  { name: "剧情短片", official: true, desc: "帮你自动生成故事大纲、分镜脚本并产出短片" },
  { name: "电商套图", official: true, desc: "生成风格统一的商品全套视觉素材，适用于各大电商平台" },
  { name: "海报设计", official: true, desc: "生成更有创意的海报内容，擅长营销场景和节日热点" },
  { name: "品牌设计", official: true, desc: "根据公司名称、业务与客群，生成品牌 Logo 与视觉方案" },
];
const MY_SKILLS = [
  { name: "商品卖点提取", enabled: true, desc: "从商品资料中提取核心卖点，并整理成可直接用于创作的结构化内容。",
    content: [
      { h: "使用步骤", ordered: true, items: ["理解用户输入和目标", "检查必要信息是否完整", "按照指定规则执行", "输出最终结果"] },
      { h: "输出要求", ordered: false, items: ["明确输出结构、语言和风格", "列出必须包含的内容"] },
      { h: "注意事项", ordered: false, items: ["说明不适用的情况", "说明缺少信息时如何处理"] },
    ] },
  { name: "小红书笔记审核", enabled: false, desc: "审核图文笔记是否符合平台规范与品牌调性，给出可执行的修改建议。",
    content: [
      { h: "审核维度", ordered: false, items: ["违禁词与合规风险", "标题与封面吸引力", "正文结构与卖点表达"] },
      { h: "输出要求", ordered: false, items: ["逐条列出问题与定位", "给出修改建议"] },
    ] },
];
const WrenchIcon = ({ size = 16, color = "#5E6253" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.6-.7-.7-2.6 2.3-2.3z"/></svg>
);
const SkillMenu = ({ skill, onPick, place = "bottom" }) => {
  const [q, setQ] = useState("");
  const [hov, setHov] = useState(null);
  const list = SKILL_LIST.filter(s => !q || s.name.includes(q));
  const pos = place === "top" ? { bottom: "100%", paddingBottom: 8 } : { top: "100%", paddingTop: 8 };
  return (
    <div style={{ position: "absolute", left: 0, width: 300, zIndex: 60, ...pos }}>
      <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #E1E3D8",
                    boxShadow: "0 16px 44px rgba(20,22,14,0.18)", padding: 6, fontFamily: "inherit" }}>
        <div style={{ padding: "6px 6px 8px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 10px", borderRadius: 999, background: "#F8F9F4", border: "1px solid #ECEEE6" }}>
            <IconSearch size={15} />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="搜索技能"
              style={{ flex: 1, border: "none", outline: "none", fontSize: 13, fontWeight: 400, fontFamily: "inherit", color: BLACK, background: "transparent" }} />
          </div>
        </div>
        {list.map(s => {
          const active = skill === s.name;
          return (
            <button key={s.name} onClick={() => onPick(s.name)}
              onMouseEnter={e => { setHov(s.name); if (!active) e.currentTarget.style.background = "#F6F7F1"; }}
              onMouseLeave={e => { setHov(null); if (!active) e.currentTarget.style.background = "transparent"; }}
              style={{ width: "100%", padding: "8px 10px", borderRadius: 10, border: "none",
                       background: active ? "#F2F3EC" : "transparent", cursor: "pointer",
                       display: "flex", alignItems: "flex-start", gap: 10, fontFamily: "inherit", textAlign: "left" }}>
              <span style={{ marginTop: 2, flexShrink: 0 }}><WrenchIcon /></span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: BLACK }}>{s.name}</span>
                  {s.official && <span style={{ fontSize: 10, color: "#7E8273", background: "#EEF0EA", padding: "1px 6px", borderRadius: 4 }}>官方</span>}
                </span>
                <span style={{ display: "block", fontSize: 11.5, color: "#9AA091", lineHeight: 1.45, marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.desc}</span>
              </span>
              {hov === s.name
                ? <span role="button" onClick={e => { e.stopPropagation(); window.dispatchEvent(new CustomEvent("open-skill-manager", { detail: { sel: s.name } })); }}
                    style={{ flexShrink: 0, marginTop: 1, padding: "3px 10px", borderRadius: 8, border: "1px solid #E1E3D8", background: "#fff", fontSize: 12, color: "#16180F", cursor: "pointer", whiteSpace: "nowrap" }}>详情</span>
                : (active && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={BLACK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: 3, flexShrink: 0 }}><path d="M5 12l5 5L20 6"/></svg>)}
            </button>
          );
        })}
        <div style={{ borderTop: "1px solid #EEF0EA", marginTop: 4, paddingTop: 4 }}>
          {[{ t: "用 Agent 创建技能", plus: true }, { t: "管理技能", plus: false }].map(it => (
            <button key={it.t} onClick={() => window.dispatchEvent(new CustomEvent("open-skill-manager", { detail: { create: it.plus } }))} style={{ width: "100%", padding: "8px 10px", borderRadius: 10, border: "none",
                       background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", gap: 9,
                       fontFamily: "inherit", fontSize: 13, color: BLACK, textAlign: "left" }}
              onMouseEnter={e => e.currentTarget.style.background = "#F6F7F1"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              {it.plus
                ? <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5E6253" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
                : <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5E6253" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2.5l8.2 4.75v9.5L12 21.5 3.8 16.75v-9.5z"/><circle cx="12" cy="12" r="2.5"/></svg>}
              <span>{it.t}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// —— Hero 大输入框 ——
const HeroInput = ({ accent, mode, setMode, onSubmit, skuRef, onClearSku }) => {
  const [text, setText] = useState("");
  const [attachments, setAttachments] = useState([]);
  const [boxHover, setBoxHover] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [skillOpen, setSkillOpen] = useState(false);
  const [generating, setGenerating] = useState(false);
  const genTimer = React.useRef(null);
  React.useEffect(() => () => clearTimeout(genTimer.current), []);
  const [skill, setSkill] = useState(null);
  const SKILLS = ["电商套图", "海报设计"];
  const MODES = [
    { key: "imggen",   label: "创作Agent", Icon: IconAgent },
    { key: "videogen", label: "角色Agent", Icon: IconSkill },
  ];
  const current = MODES.find(m => m.key === mode) || MODES[0];

  const placeholder = skuRef
    ? `输入 SKU，基于「${skuRef}」一键同款`
    : {
    imggen:   "描述你想要的图片 —— 比如\"618 化妆品营销海报，5 张图\"",
    videogen: "描述你想要的视频 —— 比如\"产品展示动态视频，15 秒\"",
    notegen:  "生成图文笔记 —— 比如\"辞女同款穿搭种草笔记\"",
    videonote:"生成视频笔记 —— 比如\"数字人口播带货视频笔记\"",
  }[mode];

  return (
    <div
      onMouseEnter={() => setBoxHover(true)}
      onMouseLeave={() => setBoxHover(false)}
      style={{
      background: "rgba(255,255,255,0.6)", borderRadius: 16, padding: "16px 18px 12px",
      width: "100%", maxWidth: 928, margin: "0 auto",
      height: 168, border: "1px solid " + (boxHover ? "#CDD0C2" : "#E1E3D8"),
      backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)",
      boxShadow: boxHover
        ? "0 10px 30px rgba(20,22,14,0.10), inset 0 1px 1px rgba(255,255,255,1), inset 0 22px 40px rgba(255,255,255,0.85)"
        : "0 1px 0 rgba(20,22,14,0.02), inset 0 1px 1px rgba(255,255,255,1), inset 0 22px 40px rgba(255,255,255,0.85)",
      transition: "border-color .18s ease, box-shadow .18s ease",
      display: "flex", flexDirection: "column",
    }}>
      <style>{"@keyframes faSpin{to{transform:rotate(360deg)}}"}</style>
      {/* 输入区 */}
      <div style={{ display: "flex", gap: 14, flex: 1 }}>
        {/* 附件占位 */}
        <div style={{ width: 48, height: 64, borderRadius: 8, border: "1.5px dashed #CDD0C2",
                      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                      color: "#7E8273", fontSize: 10, cursor: "pointer", flexShrink: 0,
                      gap: 2, transition: "all 0.15s" }}
             onMouseEnter={e => { e.currentTarget.style.borderColor = BLACK;
                                  e.currentTarget.style.color = BLACK; }}
             onMouseLeave={e => { e.currentTarget.style.borderColor = "#CDD0C2";
                                  e.currentTarget.style.color = "#7E8273"; }}>
          <IconPlus size={16} stroke={1.8} />
          <span>图片</span>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8, minWidth: 0 }}>
          {skuRef && (
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", paddingTop: 4 }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6, height: 26, padding: "0 6px 0 12px",
                             borderRadius: 999, background: LIME, color: BLACK, fontSize: 12.5, fontWeight: 600 }}>
                一键同款
                <span onClick={onClearSku} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center",
                               width: 18, height: 18, borderRadius: "50%", background: "rgba(20,22,14,0.18)", cursor: "pointer" }}>
                  <IconClose size={11} />
                </span>
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", height: 26, padding: "0 12px",
                             borderRadius: 999, background: "#EDEFE6", color: "#43473A", fontSize: 12.5, fontWeight: 600 }}>SKU</span>
            </div>
          )}
          <textarea
            value={text} onChange={e => setText(e.target.value)}
            placeholder={placeholder}
            style={{ flex: 1, border: "none", outline: "none", resize: "none",
                     fontFamily: "inherit", fontSize: 14.5, color: BLACK,
                     lineHeight: 1.5, minHeight: 56, background: "transparent",
                     paddingTop: 6, width: "100%" }} />
        </div>
      </div>

      {/* 底部操作栏 */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
                    paddingTop: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {/* 模式切换（可 hover 展开的下拉）*/}
        <div style={{ position: "relative" }}
             onMouseEnter={() => setMenuOpen(true)}
             onMouseLeave={() => setMenuOpen(false)}>
          <button style={{ padding: "6px 11px", borderRadius: 8,
                           border: "1px solid " + (menuOpen ? "#CDD0C2" : "#E1E3D8"),
                           background: menuOpen ? "#F6F7F1" : "#fff",
                           fontSize: 12, color: BLACK, cursor: "pointer",
                           display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit",
                           whiteSpace: "nowrap" }}>
            <current.Icon size={14} /> {current.label}
            <span style={{ display: "flex", color: "#7E8273",
                           transform: menuOpen ? "rotate(180deg)" : "none", transition: "transform 0.18s ease" }}>
              <IconChevronDown size={12} />
            </span>
          </button>
          {menuOpen && (
            <div style={{ position: "absolute", top: "100%", left: 0, minWidth: 184, paddingTop: 8, zIndex: 60 }}>
            <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E1E3D8",
                          boxShadow: "0 16px 44px rgba(20,22,14,0.18)", padding: 6 }}>
              <div style={{ fontSize: 11, color: "#A9AC9C", fontWeight: 500, padding: "6px 10px 4px" }}>创作类型</div>
              {MODES.map(m => {
                const active = mode === m.key;
                return (
                  <button key={m.key} onClick={() => { setMode(m.key); setMenuOpen(false); }}
                    style={{ width: "100%", padding: "8px 10px", marginTop: 4, borderRadius: 8, border: "none",
                             background: active ? "#F2F3EC" : "transparent", cursor: "pointer",
                             display: "flex", alignItems: "center", gap: 9, fontFamily: "inherit",
                             fontSize: 13, color: BLACK, textAlign: "left" }}
                    onMouseEnter={e => { if (!active) e.currentTarget.style.background = "#F6F7F1"; }}
                    onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}>
                    <m.Icon size={16} />
                    <span style={{ flex: 1 }}>{m.label}</span>
                    {active && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={BLACK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 6"/></svg>
                    )}
                  </button>
                );
              })}
            </div>
            </div>
          )}
        </div>
        {/* Skill 选择（点击展开）*/}
        <div style={{ position: "relative" }}
             onMouseEnter={() => setSkillOpen(true)}
             onMouseLeave={() => setSkillOpen(false)}>
          <button onClick={() => setSkillOpen(o => !o)} style={{ padding: "6px 11px", borderRadius: 8,
                           border: "1px solid " + (skillOpen ? "#CDD0C2" : "#E1E3D8"),
                           background: skillOpen ? "#F6F7F1" : "#fff",
                           fontSize: 12, color: BLACK, cursor: "pointer",
                           display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit",
                           whiteSpace: "nowrap" }}>
            <IconSkill size={14} /> {skill || "使用 skill"}
            <span style={{ display: "flex", color: "#7E8273",
                           transform: skillOpen ? "rotate(180deg)" : "none", transition: "transform 0.18s ease" }}>
              <IconChevronDown size={12} />
            </span>
          </button>
          {skillOpen && (
            <SkillMenu skill={skill} place="bottom" onPick={s => { setSkill(s); setSkillOpen(false); }} />
          )}
        </div>
        </div>

        <button onClick={() => {
            if (generating) { clearTimeout(genTimer.current); setGenerating(false); return; }
            if (!text.trim()) return;
            setGenerating(true);
            onSubmit(text, mode);
            genTimer.current = setTimeout(() => setGenerating(false), 6000);
          }}
          disabled={!generating && !text.trim()}
          title={generating ? "暂停生成" : "发送"}
          style={{
            width: 36, height: 36, borderRadius: "50%", border: "none", boxSizing: "border-box",
            background: (generating || text.trim()) ? LIME : "#EDEFE6",
            color: generating ? BLACK : (text.trim() ? BLACK : "#7E8273"),
            cursor: (generating || text.trim()) ? "pointer" : "not-allowed",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.15s",
            boxShadow: (generating || text.trim()) ? `0 4px 14px ${LIME}80` : "none",
          }}>
          {generating
            ? <span style={{ position: "relative", width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ width: 11, height: 11, borderRadius: 2.5, background: "#fff", display: "block" }} />
              </span>
            : <IconArrowUp size={16} stroke={2.4} />}
        </button>
      </div>
    </div>
  );
};

// —— Hero 顶部公告条（浅青/浅蓝渐变背景，参考 d.design）——
const HeroAnnounce = ({ accent }) => (
  <button style={{
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6,
    width: 264, height: 36, padding: "0 14px",
    borderRadius: 999,
    background: "#EDEFE6",
    border: "1px solid #fff", cursor: "pointer",
    fontSize: 12, color: "#1f1f1f", fontWeight: 500,
    whiteSpace: "nowrap", flexShrink: 0,
    fontFamily: "inherit",
    transition: "transform 0.15s",
  }}
  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-1px)"}
  onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
  >
    萤火虫 Agent Beta 版正式开放体验
    <span style={{ transform: "rotate(-45deg)", display: "inline-flex" }}>
      <IconArrowRight size={13} />
    </span>
  </button>
);

// —— Hero 标题 —— 萤火虫 点亮你的灵感（大字 + 荧光黄绿高亮）
const HeroTitle = () => {
  const slideRef = React.useRef(null);
  // 以萤火虫 iframe 的 load 作为唯一节拍点：每次图标加载/刷新时，
  // 重启标题位移动画，保证两者始终从同一帧 0 起跑、永不错位重叠。
  const syncHero = React.useCallback(() => {
    const el = slideRef.current;
    if (!el) return;
    el.style.animation = "none";
    void el.offsetWidth; // 强制回流
    el.style.animation = "";
  }, []);
  return (
  <div className="hero-title" style={{ position: "relative", width: "100%", maxWidth: 928, margin: "12px auto 0",
                display: "flex", alignItems: "center", justifyContent: "center",
                gap: 16, flexWrap: "nowrap" }}>
    {/* "Hey" 灰色 */}
    <div style={{ fontSize: 42, fontWeight: 800, color: "#16180F",
                  letterSpacing: -1.05, lineHeight: 1, fontFamily: "inherit",
                  flexShrink: 0, display: "inline-flex", alignItems: "center" }}>
      <span className="hero-hey" style={{ display: "inline-block" }}>电商内容批量生产</span>
    </div>

    {/* 萤火虫图标（矢量 SVG）—— 悬停时顺时针绕飞一圈回到原位 */}
    <div className="hero-firefly-wrap" style={{ flexShrink: 0, display: "flex", alignItems: "center", alignSelf: "center", marginTop: 5 }}>
      <div style={{ position: "relative", width: 102, height: 118, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: "50%", top: "56%", width: 128, height: 128,
                      transform: "translate(-50%, -50%)", borderRadius: "50%", pointerEvents: "none",
                      background: "radial-gradient(circle, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.4) 42%, rgba(255,255,255,0) 70%)",
                      filter: "blur(2px)" }} />
        <img className="hero-firefly" src="assets/logo-mark.svg" alt="萤火虫" onLoad={syncHero} style={{ position: "absolute", top: "50%", left: "50%", width: 96, height: 96, transform: "translate(-50%,-50%)", pointerEvents: "none" }} />
      </div>
    </div>

    {/* 主标题：萤火虫 点亮你的灵感 */}
    <div ref={slideRef} className="hero-slidegroup" style={{ flexShrink: 0, display: "flex", alignItems: "baseline", whiteSpace: "nowrap" }}>
      <h1 style={{
        margin: 0, fontSize: 42, fontWeight: 800, letterSpacing: -1.05,
        lineHeight: 1, color: BLACK, fontFamily: "inherit",
      }}>
        <span style={{
          position: "relative",
          display: "inline-block",
          padding: "0 5px",
          margin: "0 2px",
        }}>
          <span className="hero-lime" style={{
            position: "absolute", left: 0, right: 0, bottom: 4, height: 14,
            background: LIME, zIndex: 0, borderRadius: 2,
            transformOrigin: "left center",
          }} />
          <span style={{ position: "relative", zIndex: 1, color: BLACK }}>快人</span>
        </span>
        <span style={{ display: "inline-block" }}>一步</span>
      </h1>
    </div>
  </div>
  );
};

// —— 功能示意图（SVG，填满 60×44 的示意块）——
const CategoryThumb = ({ kind, thumb }) => {
  const common = { width: "100%", height: "100%", viewBox: "0 0 60 44", preserveAspectRatio: "xMidYMid slice" };
  if (thumb) return (
    <img src={thumb} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
  );
  if (kind === "daren") return (
    <svg {...common}>
      <defs><linearGradient id="thDaren" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3FA89A"/><stop offset="1" stopColor="#1F6E68"/></linearGradient></defs>
      <rect width="60" height="44" fill="url(#thDaren)"/>
      <rect x="17" y="7" width="23" height="31" rx="4" fill="#fff"/>
      <circle cx="28.5" cy="18" r="4.6" fill="#FFB38A"/>
      <path d="M21.5 32c0-4.2 3.2-6.8 7-6.8s7 2.6 7 6.8z" fill="#FFB38A"/>
      <circle cx="21.5" cy="11.5" r="1.7" fill="#FF4D7E"/>
      <circle cx="41" cy="30" r="7" fill="#0C0D0A"/>
      <path d="M37.6 27.4h6.8l-1 5h-4.8z" fill="none" stroke="#CFEF00" strokeWidth="1.2"/>
      <path d="M38.2 27.4l.6-1.6h3.4l.6 1.6" fill="none" stroke="#CFEF00" strokeWidth="1.2"/>
    </svg>
  );
  if (kind === "note") return (
    <svg {...common}>
      <defs>
        <linearGradient id="thNote" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6E86C0"/><stop offset="1" stopColor="#41578F"/></linearGradient>
        <linearGradient id="thNotePic" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9DB3DE"/><stop offset="1" stopColor="#6E86C0"/></linearGradient>
      </defs>
      <rect width="60" height="44" fill="url(#thNote)"/>
      <rect x="16" y="6" width="28" height="32" rx="3" fill="#fff"/>
      <rect x="19" y="9" width="22" height="13" rx="2" fill="url(#thNotePic)"/>
      <circle cx="24" cy="13.5" r="2" fill="#FFF3B0"/>
      <path d="M19 22l6-5 4 3 4-4 8 6" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round"/>
      <rect x="19" y="25" width="22" height="2.4" rx="1.2" fill="#E1638A"/>
      <rect x="19" y="29.5" width="16" height="2.4" rx="1.2" fill="#F2A6C0"/>
      <rect x="19" y="34" width="19" height="2.4" rx="1.2" fill="#F2A6C0"/>
    </svg>
  );
  if (kind === "ec") return (
    <svg {...common}>
      <defs><linearGradient id="thEc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8A72B8"/><stop offset="1" stopColor="#574080"/></linearGradient></defs>
      <rect width="60" height="44" fill="url(#thEc)"/>
      <path d="M22 16h16l-1.4 19.5a1 1 0 0 1-1 .9H24.4a1 1 0 0 1-1-.9z" fill="#fff"/>
      <path d="M26 16v-1.8a4 4 0 0 1 8 0V16" fill="none" stroke="#fff" strokeWidth="2"/>
      <circle cx="41" cy="14" r="6.5" fill="#CFEF00"/>
      <circle cx="39" cy="12" r="1.1" fill="#0C0D0A"/>
      <circle cx="43" cy="16" r="1.1" fill="#0C0D0A"/>
      <path d="M38.4 16.6l5.2-5.2" stroke="#0C0D0A" strokeWidth="1.2"/>
    </svg>
  );
  if (kind === "poster") return (
    <svg {...common}>
      <defs><linearGradient id="thPoster" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#33404A"/><stop offset="1" stopColor="#1C242C"/></linearGradient></defs>
      <rect width="60" height="44" fill="url(#thPoster)"/>
      <rect x="18" y="6" width="24" height="32" rx="2" fill="#fff"/>
      <rect x="21" y="10" width="13" height="8" rx="1" fill="#7A3DE0"/>
      <circle cx="37" cy="13.5" r="3" fill="#CFEF00"/>
      <rect x="21" y="22" width="18" height="2.2" rx="1.1" fill="#C9B0F0"/>
      <rect x="21" y="26" width="13" height="2.2" rx="1.1" fill="#D9CCF5"/>
      <rect x="21" y="30" width="16" height="2.2" rx="1.1" fill="#D9CCF5"/>
      <rect x="18" y="34" width="24" height="4" fill="#7A3DE0"/>
    </svg>
  );
  return null;
};

// —— 4 个快速入口卡（紧凑版：标题 + 右侧倾斜示意图）——
// hover：示意块以下边缘中心为轴旋转摆正（14°→0°），下方弹出 3 个模板选项
const HeroCategoryStrip = ({ onPick }) => {
  const [hover, setHover] = useState(null);
  const active = HERO_CATEGORIES.find(c => c.key === hover);
  return (
    <div style={{ position: "relative", width: "100%", maxWidth: 928, margin: "20px auto 0" }}
         onMouseLeave={() => setHover(null)}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {HERO_CATEGORIES.map(cat => {
          const on = hover === cat.key;
          return (
            <button key={cat.key}
              onMouseEnter={() => setHover(cat.key)}
              style={{
                position: "relative",
                height: 40, display: "flex", alignItems: "center",
                padding: "0 0 0 16px", boxSizing: "border-box",
                background: "var(--surface)", borderRadius: "var(--radius-md)",
                border: "1px solid var(--border)",
                boxShadow: on ? "var(--shadow-md)" : "var(--shadow-sm)",
                transform: on ? "translateY(-2px)" : "translateY(0)",
                overflow: "hidden", cursor: "pointer", textAlign: "left", fontFamily: "inherit",
                transition: "transform 0.16s ease, box-shadow 0.16s ease",
                zIndex: on ? 3 : 1,
              }}
            >
              <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--fg)", fontFamily: "var(--font-cjk)",
                            whiteSpace: "nowrap", minWidth: 0, zIndex: 1 }}>{cat.title}</div>
              {/* 右侧倾斜示意图：以下边缘中心为轴，hover 摆正 */}
              <div style={{ position: "absolute", right: 10, bottom: -16, width: 60, height: 44, borderRadius: 9,
                            overflow: "hidden", transformOrigin: "50% 100%",
                            transform: on ? "rotate(0deg)" : "rotate(14deg)",
                            transition: "transform 0.3s cubic-bezier(.34,1.35,.5,1)" }}>
                <CategoryThumb kind={cat.kind} thumb={cat.thumb} />
              </div>
            </button>
          );
        })}
      </div>

      {/* hover 弹出：3 个具体模板（紧凑 + 竖向分割线）*/}
      {active && (
        <div style={{
          position: "absolute", top: "100%", left: 0, right: 0, zIndex: 20,
          paddingTop: 8,
        }}>
        <div style={{
          background: "var(--surface)", border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-lg)",
          padding: "4px 6px", display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
          animation: "faPop .18s ease",
        }}>
          {(active.tpls || []).map((t, i) => (
            <div key={i}
              onClick={() => onPick && onPick(active, t)}
              style={{
                padding: "9px 14px", borderRadius: "var(--radius-sm)", cursor: "pointer",
                borderLeft: i === 0 ? "none" : "1px solid var(--divider)",
                transition: "background .14s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "var(--neutral-50)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
            >
              <div style={{ fontSize: 14, fontWeight: 700, color: "var(--fg)", fontFamily: "var(--font-cjk)", marginBottom: 3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t.title}</div>
              <div style={{ fontSize: 12, color: "var(--fg-muted)", fontFamily: "var(--font-cjk)", lineHeight: 1.35, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t.desc}</div>
            </div>
          ))}
        </div>
        </div>
      )}
    </div>
  );
};

// 每个品类卡片媒体块内的装饰（迷你设计稿，当前紧凑版未用，保留备用）
const CategoryArtwork = ({ kind, accent }) => {
  if (kind === "brand") return (
    <svg width="64" height="48" viewBox="0 0 90 56" style={{ flexShrink: 0 }}>
      {/* 叶子 logo */}
      <path d="M50 14 Q60 6 70 14 Q75 20 70 32 Q60 42 50 32 Z" fill={accent} opacity="0.95" />
      <path d="M60 14 L60 38" stroke="#0e3b2a" strokeWidth="1.5" />
      <text x="62" y="50" fill={accent} fontSize="9" fontWeight="700" fontStyle="italic">brand</text>
    </svg>
  );
  if (kind === "ec") return (
    <svg width="64" height="48" viewBox="0 0 90 56" style={{ flexShrink: 0 }}>
      <rect x="38" y="10" width="48" height="36" rx="4" fill="#fff" opacity="0.95" />
      <rect x="42" y="14" width="40" height="22" rx="2" fill={accent} opacity="0.5" />
      <circle cx="58" cy="24" r="6" fill="#fff" />
      <rect x="42" y="40" width="20" height="3" rx="1.5" fill="#0a1340" />
      <rect x="42" y="44" width="14" height="2" rx="1" fill="#3a4cd5" />
    </svg>
  );
  if (kind === "poster") return (
    <svg width="64" height="48" viewBox="0 0 90 56" style={{ flexShrink: 0 }}>
      <rect x="44" y="8" width="38" height="40" rx="3" fill="#fff" />
      <text x="48" y="28" fill="#c93770" fontSize="13" fontWeight="900">海报</text>
      <text x="48" y="40" fill="#3d0a1f" fontSize="6">DESIGN 2025</text>
      <rect x="44" y="44" width="38" height="4" fill="#c93770" />
    </svg>
  );
  if (kind === "graphic") return (
    <svg width="64" height="48" viewBox="0 0 90 56" style={{ flexShrink: 0 }}>
      <text x="36" y="38" fill={accent} fontSize="22" fontWeight="900" fontStyle="italic" fontFamily="serif">desigη</text>
    </svg>
  );
  return null;
};

// —— Tab 栏 —— 下划线 28px 窃，底色跟着页面
// —— 搜索框（图标在右，输入后可点击 / 回车搜索）——
const SearchBox = () => {
  const [q, setQ] = React.useState("");
  const has = q.trim().length > 0;
  const doSearch = () => { if (has) { /* mock 搜索 */ } };
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, width: 300, height: 32,
                  marginLeft: 32,
                  padding: "0 4px 0 14px", borderRadius: 999, border: "1px solid #E1E3D8",
                  background: "#fff", flexShrink: 0, transition: "border-color 0.15s" }}
         onMouseEnter={e => { e.currentTarget.style.borderColor = "#CDD0C2"; }}
         onMouseLeave={e => { e.currentTarget.style.borderColor = "#E1E3D8"; }}>
      <input value={q} onChange={e => setQ(e.target.value)}
        onKeyDown={e => { if (e.key === "Enter") doSearch(); }}
        placeholder="搜索模板、作品、达人"
        style={{ flex: 1, border: "none", outline: "none", background: "transparent",
                 fontSize: 13.5, color: BLACK, fontFamily: "inherit", minWidth: 0 }} />
      <button onClick={doSearch} disabled={!has} aria-label="搜索"
        style={{ width: 24, height: 24, borderRadius: "50%", border: "none", flexShrink: 0,
                 display: "flex", alignItems: "center", justifyContent: "center",
                 background: has ? LIME : "transparent",
                 color: has ? BLACK : "#A9AC9C",
                 cursor: has ? "pointer" : "default",
                 transition: "background 0.15s, color 0.15s" }}>
        <IconSearch size={16} />
      </button>
    </div>
  );
};

const TabBar = ({ tabs, value, onChange, accent, subTags, subValue, onSubChange }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 0, height: 46,
                position: "relative" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 32, height: "100%" }}>
      {tabs.map(t => (
        <button key={t} onClick={() => onChange(t)}
          onMouseEnter={e => { if (value !== t) e.currentTarget.style.color = BLACK; }}
          onMouseLeave={e => { if (value !== t) e.currentTarget.style.color = "#5E6253"; }}
          style={{
            position: "relative", padding: "8px 0", border: "none",
            background: "transparent", cursor: "pointer",
            fontSize: 16, fontWeight: value === t ? 700 : 500,
            color: value === t ? BLACK : "#5E6253",
            fontFamily: "inherit", transition: "color 0.15s",
            whiteSpace: "nowrap", flexShrink: 0, height: "100%",
          }}>
          {t}
          {value === t && (
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 4, height: 3,
                          background: BLACK, borderRadius: 3 }} />
          )}
        </button>
      ))}
    </div>
    <SearchBox />
    <div style={{ flex: 1 }} />
    {subTags && (
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {subTags.map(t => (
          <button key={t} onClick={() => onSubChange(t)}
            style={{
              padding: "5px 14px", borderRadius: 999, border: "1px solid",
              background: subValue === t ? BLACK : "#fff",
              borderColor: subValue === t ? BLACK : "#E1E3D8",
              color: subValue === t ? "#fff" : "#43473A",
              fontSize: 13, fontWeight: subValue === t ? 600 : 500,
              cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0,
              fontFamily: "inherit",
            }}>
            {t}
          </button>
        ))}
      </div>
    )}
  </div>
);

// —— 子品类条 ——
const SubTagBar = ({ tags, value, onChange, accent }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 0",
                overflowX: "auto", scrollbarWidth: "none" }}>
    {tags.map(t => (
      <button key={t} onClick={() => onChange(t)}
        style={{
          padding: "4px 0", borderRadius: 0, border: "none",
          background: "transparent",
          color: value === t ? "#16180F" : "#7E8273",
          fontSize: 15, fontWeight: value === t ? 700 : 500,
          cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0,
          fontFamily: "inherit", transition: "color 0.15s",
        }}>
        {t}
      </button>
    ))}
    <div style={{ flex: 1 }} />
  </div>
);

// —— 作品卡片 ——
const WorkCard = ({ work, onOpen, onOneClick }) => {
  const [hover, setHover] = useState(false);
  const author = WORK_AUTHORS[work.id % WORK_AUTHORS.length];
  const videoKinds = ["summer", "athlete", "yangtze", "tech", "agent-pose"];
  const typeLabel = work.type || (videoKinds.includes(work.kind) ? "视频笔记" : "图文笔记");
  const TypeIcon = typeLabel === "视频笔记" ? IconVideo : typeLabel === "达人" ? IconAgent : IconImage;
  const hasOneClick = work.oneClick !== false;
  const styleTags = (work.styleTags || []).slice(0, 2); // 风格标签，最多 2 个
  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
         onClick={() => onOpen?.(work)}
         style={{
           position: "relative", width: "100%", height: work.img ? "auto" : work.h, borderRadius: 0,
           overflow: "hidden", cursor: "pointer", background: "#EDEFE6",
           transition: "transform 0.18s ease, box-shadow 0.18s ease",
           transform: hover ? "translateY(-2px)" : "none",
           boxShadow: hover ? "0 12px 28px rgba(20,22,14,0.16)" : "none",
         }}>
      <PlaceholderArt work={work} />

      {/* 右上角：类型标签（图文 / 短视频）*/}
      <div style={{ position: "absolute", top: 8, right: 8, display: "flex",
                    alignItems: "center", gap: 4, pointerEvents: "none" }}>
        <span style={{ color: "#fff", fontSize: 11, lineHeight: 1.4, fontWeight: 500, whiteSpace: "nowrap",
                       display: "flex", alignItems: "center", gap: 3, background: "rgba(0,0,0,0.32)",
                       backdropFilter: "blur(4px)", borderRadius: 999, padding: "0 8px", height: 18 }}>
          {TypeIcon ? <TypeIcon size={10} /> : null}{typeLabel}
        </span>
      </div>

      {/* 左下角：风格标签（最多 2 个，hover 时隐藏避免与按钮打架）*/}
      {styleTags.length > 0 && !hover && (
        <div style={{ position: "absolute", left: 8, bottom: 8, display: "flex",
                      gap: 4, pointerEvents: "none" }}>
          {styleTags.map(t => (
            <span key={t} style={{ color: "#fff", fontSize: 11, lineHeight: 1.4, fontWeight: 500,
                           whiteSpace: "nowrap", background: "rgba(0,0,0,0.32)",
                           backdropFilter: "blur(4px)", borderRadius: 999, padding: "0 8px",
                           height: 18, display: "flex", alignItems: "center" }}>
              {t}
            </span>
          ))}
        </div>
      )}

      {/* 悬浮遮罩 + 一键同款 / 查看模版（仅 hover 显示）*/}
      {hover && (
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.28)",
                      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
          {hasOneClick && (
            <button onClick={e => { e.stopPropagation(); onOneClick?.(work); }}
              style={{ padding: "9px 22px", borderRadius: 999, border: "none", background: LIME,
                       color: BLACK, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
                       boxShadow: "0 6px 18px rgba(207,239,0,0.45)" }}>
              一键同款
            </button>
          )}
          <button onClick={e => { e.stopPropagation(); onOpen?.(work); }}
            style={{ padding: "8px 20px", borderRadius: 999, border: "none",
                     background: "rgba(20,22,14,0.55)", backdropFilter: "blur(2px)",
                     color: "#fff", fontSize: 13.5, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>
            查看模版
          </button>
        </div>
      )}
    </div>
  );
};

// —— 瀑布流（CSS columns 实现）——
const Masonry = ({ items, onOpen, onOneClick, density = 5 }) => (
  <div style={{
    columnCount: density, columnGap: 4, marginTop: 12,
    borderRadius: 14, overflow: "hidden",
  }}>
    {items.map(w => (
      <div key={w.id} style={{ breakInside: "avoid", marginBottom: 4 }}>
        <WorkCard work={w} onOpen={onOpen} onOneClick={onOneClick} />
      </div>
    ))}
  </div>
);


// —— 浮动 prompt 框（大输入框离开首屏后，固定悬浮在屏底 feed 上方）——
const FloatingPrompt = ({ accent, onSubmit, visible, skuRef, onClearSku }) => {
  const [text, setText] = useState("");
  const [mode, setMode] = useState("imggen");
  const [menuOpen, setMenuOpen] = useState(false);
  const [skillOpen, setSkillOpen] = useState(false);
  const [skill, setSkill] = useState(null);
  const SKILLS = ["电商套图", "海报设计"];
  const MODES = [
    { key: "imggen",   label: "创作Agent", Icon: IconAgent },
    { key: "videogen", label: "角色Agent", Icon: IconSkill },
  ];
  const current = MODES.find(m => m.key === mode) || MODES[0];
  return (
    <div style={{
      position: "fixed", bottom: 24, left: 76, right: 0, zIndex: 50,
      display: "flex", justifyContent: "center", padding: "0 48px",
      pointerEvents: visible ? "auto" : "none",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(16px)",
      transition: "opacity 0.25s ease, transform 0.25s ease",
    }}>
    <div style={{
      width: "100%", maxWidth: 720, background: "#fff", borderRadius: 16, padding: "10px 14px",
      boxShadow: "0 12px 40px rgba(20,22,14,0.16)", border: "1px solid #E1E3D8",
      display: "flex", alignItems: "center", gap: 10,
    }}>
      <div style={{ width: 32, height: 32, borderRadius: 8, border: "1.5px dashed #CDD0C2",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#7E8273", flexShrink: 0, cursor: "pointer" }}>
        <IconPlus size={14} />
      </div>
      {skuRef && (
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5, height: 26, padding: "0 6px 0 11px",
                         borderRadius: 999, background: LIME, color: BLACK, fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>
            一键同款
            <span onClick={onClearSku} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center",
                           width: 17, height: 17, borderRadius: "50%", background: "rgba(20,22,14,0.18)", cursor: "pointer" }}>
              <IconClose size={10} />
            </span>
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", height: 26, padding: "0 10px",
                         borderRadius: 999, background: "#EDEFE6", color: "#43473A", fontSize: 12, fontWeight: 600 }}>SKU</span>
        </div>
      )}
      <input value={text} onChange={e => setText(e.target.value)}
        placeholder={skuRef ? `输入 SKU，基于「${skuRef}」一键同款` : "继续创作 —— 输入想法、丢一张图、或选 Skill 节点"}
        style={{ flex: 1, border: "none", outline: "none", fontSize: 13.5, minWidth: 0,
                 fontFamily: "inherit", color: BLACK, background: "transparent" }}
        onKeyDown={e => { if (e.key === "Enter" && text.trim()) { onSubmit(text); setText(""); } }} />
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ position: "relative" }}
           onMouseEnter={() => setMenuOpen(true)}
           onMouseLeave={() => setMenuOpen(false)}>
        {/* 触发按钮：当前创作类型 */}
        <button style={{ padding: "6px 11px", borderRadius: 8,
                         border: "1px solid " + (menuOpen ? "#CDD0C2" : "#E1E3D8"),
                         background: menuOpen ? "#F6F7F1" : "#fff",
                         fontSize: 12, color: BLACK, cursor: "pointer",
                         display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit",
                         whiteSpace: "nowrap" }}>
          <current.Icon size={14} /> {current.label}
          <span style={{ display: "flex", color: "#7E8273",
                         transform: menuOpen ? "rotate(180deg)" : "none", transition: "transform 0.18s ease" }}>
            <IconChevronDown size={12} />
          </span>
        </button>
        {/* hover 展开菜单（向上弹出）*/}
        {menuOpen && (
          <div style={{ position: "absolute", bottom: "100%", left: 0, minWidth: 184,
                        paddingBottom: 8, zIndex: 60 }}>
          <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E1E3D8",
                        boxShadow: "0 16px 44px rgba(20,22,14,0.18)", padding: 6 }}>
            <div style={{ fontSize: 11, color: "#A9AC9C", fontWeight: 500, padding: "6px 10px 4px" }}>创作类型</div>
            {MODES.map(m => {
              const active = mode === m.key;
              return (
                <button key={m.key} onClick={() => { setMode(m.key); setMenuOpen(false); }}
                  style={{ width: "100%", padding: "8px 10px", marginTop: 4, borderRadius: 8, border: "none",
                           background: active ? "#F2F3EC" : "transparent", cursor: "pointer",
                           display: "flex", alignItems: "center", gap: 9, fontFamily: "inherit",
                           fontSize: 13, color: BLACK, textAlign: "left" }}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.background = "#F6F7F1"; }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}>
                  <m.Icon size={16} />
                  <span style={{ flex: 1 }}>{m.label}</span>
                  {active && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={BLACK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 6"/></svg>
                  )}
                </button>
              );
            })}
          </div>
          </div>
        )}
      </div>
      {/* Skill 选择（点击展开）*/}
      <div style={{ position: "relative" }}
           onMouseEnter={() => setSkillOpen(true)}
           onMouseLeave={() => setSkillOpen(false)}>
        <button onClick={() => setSkillOpen(o => !o)} style={{ padding: "6px 11px", borderRadius: 8,
                         border: "1px solid " + (skillOpen ? "#CDD0C2" : "#E1E3D8"),
                         background: skillOpen ? "#F6F7F1" : "#fff",
                         fontSize: 12, color: BLACK, cursor: "pointer",
                         display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit",
                         whiteSpace: "nowrap" }}>
          <IconSkill size={14} /> {skill || "使用 skill"}
          <span style={{ display: "flex", color: "#7E8273",
                         transform: skillOpen ? "rotate(180deg)" : "none", transition: "transform 0.18s ease" }}>
            <IconChevronDown size={12} />
          </span>
        </button>
        {skillOpen && (
          <SkillMenu skill={skill} place="top" onPick={s => { setSkill(s); setSkillOpen(false); }} />
        )}
      </div>
      </div>
      <button onClick={() => { if (text.trim()) { onSubmit(text); setText(""); } }}
        style={{ width: 32, height: 32, borderRadius: "50%", border: "none",
                 background: text.trim() ? LIME : "#EDEFE6",
                 color: text.trim() ? BLACK : "#7E8273",
                 cursor: text.trim() ? "pointer" : "not-allowed", display: "flex",
                 alignItems: "center", justifyContent: "center" }}>
        <IconArrowUp size={14} stroke={2.4} />
      </button>
    </div>
    </div>
  );
};

// —— 营销 banner 行（黑底 + lime 渐变 + 3D 元素装饰）——
const PromoBannerRow = () => {
  const banners = [
    {
      tag: "玩法合集",
      title: "HappyHorse",
      sub: "AI 视频模型",
      gradient: "#0C0D0A",
      artwork: (
        <svg width="220" height="120" viewBox="0 0 220 120">
          {/* 银色气球马 */}
          <defs>
            <radialGradient id="silver" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fff" />
              <stop offset="40%" stopColor="#d8e0e8" />
              <stop offset="100%" stopColor="#6a7a8a" />
            </radialGradient>
          </defs>
          <ellipse cx="120" cy="70" rx="55" ry="38" fill="url(#silver)" />
          <ellipse cx="155" cy="55" rx="22" ry="20" fill="url(#silver)" />
          <ellipse cx="170" cy="48" rx="6" ry="9" fill="url(#silver)" />
          <ellipse cx="166" cy="40" rx="3" ry="6" fill="#aab5c0" />
          <ellipse cx="100" cy="100" rx="28" ry="6" fill="url(#silver)" />
          {/* 4 条腿 */}
          <rect x="95" y="85" width="6" height="20" rx="3" fill="#aab5c0" />
          <rect x="140" y="85" width="6" height="20" rx="3" fill="#aab5c0" />
          {/* 闪光星 */}
          <path d="M50 35 L52 50 L67 52 L52 54 L50 69 L48 54 L33 52 L48 50 Z" fill="#CFEF00" opacity="0.9" />
          <path d="M195 90 L197 100 L207 102 L197 104 L195 114 L193 104 L183 102 L193 100 Z" fill="#fff" opacity="0.6" />
        </svg>
      ),
    },
    {
      tag: "Agent 训练营",
      title: "AI 设计搭子",
      sub: "5 位风格化助手",
      gradient: "#0C0D0A",
      artwork: (
        <svg width="220" height="120" viewBox="0 0 220 120">
          {/* 3 个小人偶 */}
          {[40, 110, 175].map((x, i) => (
            <g key={i}>
              <rect x={x - 22} y="32" width="44" height="68" rx="22"
                    fill={["#1f1f1f", "#3a3a3a", "#1f1f1f"][i]} />
              <ellipse cx={x} cy="40" rx="20" ry="18"
                       fill={["#f0c0a0", "#f5d4b0", "#e8b89a"][i]} />
              {/* 帽子或头发 */}
              {i === 0 && <path d={`M${x - 22} 36 Q${x} 16 ${x + 22} 36 L${x + 22} 30 Q${x} 12 ${x - 22} 30 Z`}
                                fill="#0C0D0A" />}
              {i === 1 && <path d={`M${x - 18} 35 Q${x - 22} 18 ${x} 18 Q${x + 22} 18 ${x + 18} 35`}
                                fill="#3a1f0a" />}
              {i === 2 && <path d={`M${x - 22} 36 Q${x} 14 ${x + 22} 36 L${x + 22} 28 Q${x} 10 ${x - 22} 28 Z`}
                                fill="#1a1a1a" />}
              {/* 眼 */}
              <ellipse cx={x - 6} cy="40" rx="2.2" ry="1" fill="#0C0D0A" />
              <ellipse cx={x + 6} cy="40" rx="2.2" ry="1" fill="#0C0D0A" />
            </g>
          ))}
        </svg>
      ),
    },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14,
                  width: "100%", maxWidth: 928, margin: "16px auto 0" }}>
      {banners.map((b, i) => (
        <button key={i}
          style={{
            position: "relative", height: 132, padding: "20px 24px",
            background: b.gradient, borderRadius: 16, border: "none",
            cursor: "pointer", overflow: "hidden",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            transition: "transform 0.18s",
          }}
          onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
          onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
        >
          <div style={{ textAlign: "left", flex: 1, zIndex: 2 }}>
            <span style={{ display: "inline-block", padding: "2px 10px", borderRadius: 999,
                           background: "rgba(207, 239, 0, 0.18)", color: LIME,
                           fontSize: 11, fontWeight: 700, letterSpacing: 0.4 }}>
              {b.tag}
            </span>
            <div style={{ marginTop: 8, color: LIME, fontSize: 22, fontWeight: 800,
                          fontFamily: "inherit", lineHeight: 1, letterSpacing: -0.5,
                          whiteSpace: "nowrap" }}>
              {b.title}
            </div>
            <div style={{ marginTop: 6, color: "rgba(255,255,255,0.7)",
                          fontSize: 12, fontWeight: 500, whiteSpace: "nowrap" }}>
              {b.sub}
            </div>
          </div>
          <div style={{ flexShrink: 0, marginLeft: 8, opacity: 0.96 }}>
            {b.artwork}
          </div>
        </button>
      ))}
    </div>
  );
};

// —— AI 设计搭子 5 位角色卡 ——
const TEAM_MEMBERS = [
  { name: "青云", role: "设计指导好队友", tag: "STRATEGY",   hue: "#43473A", skin: "#f0c0a0", hat: "cap" },
  { name: "龙儿", role: "电商品牌化好队友", tag: "E-COMMERCE", hue: "#2a3850", skin: "#f5d4b0", hat: "glasses" },
  { name: "诗雨", role: "3D Icon 好队友",   tag: "3D ICON",   hue: "#1f6a4a", skin: "#f8d8b8", hat: "long-hair" },
  { name: "荃一", role: "品牌 IP 好队友",   tag: "BRAND IP",   hue: "#3a2440", skin: "#f0c0a0", hat: "bang" },
  { name: "棱光", role: "海报设计好队友",   tag: "POSTER",   hue: "#3a3050", skin: "#f5d4b0", hat: "curly" },
];

const TeamMember = ({ m }) => (
  <div style={{ background: "#fff", borderRadius: 12, overflow: "hidden",
                border: "1px solid #E1E3D8", cursor: "pointer",
                transition: "transform 0.18s, box-shadow 0.18s",
                position: "relative" }}
       onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)";
                            e.currentTarget.style.boxShadow = "0 8px 24px rgba(20,22,14,0.10)"; }}
       onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)";
                            e.currentTarget.style.boxShadow = "none"; }}
  >
    {/* 角色头像区（CSS 渲染的 3D 风小人）*/}
    <div style={{ height: 130, background: m.hue,
                  position: "relative", overflow: "hidden",
                  display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
      <svg width="120" height="130" viewBox="0 0 120 130">
        {/* 身体 */}
        <rect x="32" y="62" width="56" height="68" rx="28" fill="#0C0D0A" />
        {/* 脖子（暗化）*/}
        <rect x="48" y="58" width="24" height="10" fill="#1a1a1a" />
        {/* 头 */}
        <ellipse cx="60" cy="42" rx="26" ry="24" fill={m.skin} />
        {/* 头发/帽子 */}
        {m.hat === "cap" && (
          <>
            <ellipse cx="60" cy="32" rx="28" ry="14" fill="#0C0D0A" />
            <ellipse cx="68" cy="38" rx="20" ry="5" fill="#0C0D0A" />
          </>
        )}
        {m.hat === "glasses" && (
          <>
            <path d="M34 30 Q60 12 86 30 L86 36 Q60 20 34 36 Z" fill="#1a1a1a" />
            {/* 圆框眼镜 */}
            <circle cx="50" cy="44" r="7" fill="none" stroke="#0C0D0A" strokeWidth="2" />
            <circle cx="70" cy="44" r="7" fill="none" stroke="#0C0D0A" strokeWidth="2" />
            <line x1="57" y1="44" x2="63" y2="44" stroke="#0C0D0A" strokeWidth="2" />
          </>
        )}
        {m.hat === "long-hair" && (
          <>
            <path d="M30 38 Q30 18 60 18 Q90 18 90 38 L90 60 Q85 50 80 56 L80 38 Q60 28 40 38 L40 56 Q35 50 30 60 Z"
                  fill="#7a3a1a" />
          </>
        )}
        {m.hat === "bang" && (
          <>
            <path d="M32 38 Q32 18 60 18 Q88 18 88 38 L88 40 Q80 30 60 30 Q40 30 32 40 Z" fill="#0C0D0A" />
            <path d="M32 38 Q40 36 48 40 L48 32 Q40 34 32 38 Z" fill="#0C0D0A" />
          </>
        )}
        {m.hat === "curly" && (
          <>
            <path d="M30 38 Q30 16 60 16 Q90 16 90 38 Q88 30 80 30 Q78 22 68 24 Q66 18 58 20 Q50 16 44 22 Q34 24 32 32 Z"
                  fill="#1f1f1f" />
          </>
        )}
        {/* 眼 */}
        <ellipse cx="52" cy="46" rx="2.4" ry="1.2" fill="#0C0D0A" />
        <ellipse cx="68" cy="46" rx="2.4" ry="1.2" fill="#0C0D0A" />
      </svg>
    </div>

    {/* 信息区 */}
    <div style={{ padding: "12px 14px 14px" }}>
      <div style={{ fontSize: 15, fontWeight: 800, color: "#0C0D0A", letterSpacing: 0.5 }}>
        {m.name}
      </div>
      <div style={{ fontSize: 11.5, color: "#5E6253", marginTop: 2 }}>
        {m.role}
      </div>
      <div style={{ marginTop: 10, paddingTop: 10, borderTop: "1px dashed #E1E3D8",
                    fontSize: 9.5, color: "#7E8273", letterSpacing: 1.5, fontWeight: 700 }}>
        {m.tag}
      </div>
    </div>
  </div>
);

const DesignTeam = () => (
  <div style={{ width: "100%", maxWidth: 928, margin: "30px auto 0" }}>
    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between",
                  marginBottom: 14 }}>
      <div>
        <div style={{ fontSize: 22, fontWeight: 800, color: BLACK, letterSpacing: -0.5 }}>
          AI 设计搭子
        </div>
        <div style={{ fontSize: 12.5, color: "#5E6253", marginTop: 4 }}>
          5 位风格化 AI 队友 · 不同方向，一键召唤接管你的画布
        </div>
      </div>
      <button style={{ padding: "5px 12px", borderRadius: 999, border: "1px solid #E1E3D8",
                       background: "#fff", color: "#43473A", fontSize: 12, fontWeight: 500,
                       cursor: "pointer", fontFamily: "inherit",
                       display: "flex", alignItems: "center", gap: 4 }}>
        查看全部 <IconChevronRight size={11} />
      </button>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
      {TEAM_MEMBERS.map(m => <TeamMember key={m.name} m={m} />)}
    </div>
  </div>
);

// —— 管理技能 / 创建技能 弹窗 ——
const SM_FIELD = { background: "#F6F7F1", border: "1px solid #ECEEE6", borderRadius: 10, fontFamily: "inherit", color: "#16180F", outline: "none" };
const SkillManagerModal = ({ open, initialCreate, initialSel, onClose, onUse }) => {
  const [sel, setSel] = useState(initialCreate ? "__create__" : (SKILL_LIST[0] && SKILL_LIST[0].name));
  const [q, setQ] = useState("");
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [content, setContent] = useState("");
  const [myEnabled, setMyEnabled] = useState(() => Object.fromEntries(MY_SKILLS.map(s => [s.name, s.enabled])));
  const [moreOpen, setMoreOpen] = useState(false);
  React.useEffect(() => { if (open) { setSel(initialSel || (initialCreate ? "__create__" : (SKILL_LIST[0] && SKILL_LIST[0].name))); } }, [open, initialCreate, initialSel]);
  if (!open) return null;
  const list = SKILL_LIST.filter(s => !q || s.name.includes(q));
  const myList = MY_SKILLS.filter(s => !q || s.name.includes(q));
  const cur = SKILL_LIST.find(s => s.name === sel) || MY_SKILLS.find(s => s.name === sel);
  const isMine = !!MY_SKILLS.find(s => s.name === sel);
  const creating = sel === "__create__";
  const railBtn = (active, children, onClick) => (
    <button onClick={onClick} style={{ width: "100%", padding: "9px 12px", borderRadius: 10, border: "none", textAlign: "left",
      background: active ? "#F2F3EC" : "transparent", cursor: "pointer", display: "flex", alignItems: "center", gap: 10,
      fontFamily: "inherit", fontSize: 13.5, color: "#16180F", fontWeight: active ? 600 : 400 }}
      onMouseEnter={e => { if (!active) e.currentTarget.style.background = "#F8F9F4"; }}
      onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}>{children}</button>
  );
  const toolBtn = (label) => (
    <button key={label} style={{ width: 30, height: 30, borderRadius: 7, border: "none", background: "transparent", cursor: "pointer",
      display: "flex", alignItems: "center", justifyContent: "center", color: "#5E6253", fontSize: 14 }}
      onMouseEnter={e => e.currentTarget.style.background = "#F2F3EC"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>{label}</button>
  );
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(12,13,10,0.4)",
      display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-cjk)" }}>
      <div onClick={e => e.stopPropagation()} style={{ width: 1000, height: 620, maxWidth: "92vw", maxHeight: "88vh",
        background: "#fff", borderRadius: 18, overflow: "hidden", display: "flex", boxShadow: "0 30px 80px rgba(20,22,14,0.28)" }}>
        {/* 左侧栏 */}
        <div style={{ width: 300, flexShrink: 0, borderRight: "1px solid #EEF0EA", padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 999, ...SM_FIELD }}>
            <IconSearch size={15} />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="搜索技能"
              style={{ flex: 1, border: "none", outline: "none", fontSize: 13, fontWeight: 400, fontFamily: "inherit", background: "transparent", color: "#16180F" }} />
          </div>
          {railBtn(creating, <><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16180F" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg><span>新建技能</span></>, () => setSel("__create__"))}
          <div style={{ overflowY: "auto", display: "flex", flexDirection: "column", gap: 2 }}>
            {myList.length > 0 && <div style={{ fontSize: 11.5, color: "#A9AC9C", padding: "6px 12px 2px" }}>我的技能</div>}
            {myList.map(s => {
              const active = sel === s.name;
              return (
                <button key={s.name} onClick={() => setSel(s.name)}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.background = "#F8F9F4"; }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}
                  style={{ width: "100%", padding: "9px 12px", borderRadius: 10, border: "none", textAlign: "left",
                    background: active ? "#F2F3EC" : "transparent", cursor: "pointer", display: "flex", alignItems: "center", gap: 10,
                    fontFamily: "inherit", fontSize: 13.5, color: "#16180F", fontWeight: active ? 600 : 400 }}>
                  <WrenchIcon color="#5E6253" />
                  <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.name}</span>
                  <span role="button" onClick={e => { e.stopPropagation(); setMyEnabled(m => ({ ...m, [s.name]: !m[s.name] })); }}
                    style={{ flexShrink: 0, width: 30, height: 17, borderRadius: 999, background: myEnabled[s.name] ? LIME : "#D6D9CE", position: "relative", transition: "background .15s" }}>
                    <span style={{ position: "absolute", top: 2, left: myEnabled[s.name] ? 15 : 2, width: 13, height: 13, borderRadius: "50%", background: "#fff", transition: "left .15s", boxShadow: "0 1px 2px rgba(0,0,0,0.2)" }} />
                  </span>
                </button>
              );
            })}
            <div style={{ fontSize: 11.5, color: "#A9AC9C", padding: "10px 12px 2px" }}>官方</div>
            {list.map(s => railBtn(sel === s.name, <><WrenchIcon color="#5E6253" /><span>{s.name}</span></>, () => setSel(s.name)))}
          </div>
        </div>
        {/* 右侧详情 */}
        <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
              <span style={{ fontSize: 19, fontWeight: 700, color: "#16180F" }}>{creating ? "创建技能" : (cur && cur.name)}</span>
              {!creating && isMine && (
                <>
                  <button title="编辑" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 30, height: 30, borderRadius: 8, border: "none", background: "transparent", cursor: "pointer", color: "#5E6253", fontFamily: "inherit" }}
                    onMouseEnter={e => e.currentTarget.style.background = "#F2F3EC"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                    onClick={() => setSel("__create__")}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5E6253" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/></svg>
                  </button>
                  <div style={{ position: "relative" }} onMouseEnter={() => setMoreOpen(true)} onMouseLeave={() => setMoreOpen(false)}>
                    <button title="更多" style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 30, height: 30, borderRadius: 8, border: "none", background: moreOpen ? "#F2F3EC" : "transparent", cursor: "pointer", color: "#5E6253" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>
                    </button>
                    {moreOpen && (
                      <div style={{ position: "absolute", top: "100%", left: 0, paddingTop: 4, zIndex: 20 }}>
                        <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #E1E3D8", boxShadow: "0 12px 32px rgba(20,22,14,0.16)", padding: 4, minWidth: 120 }}>
                          {[{ t: "下载", icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5E6253" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"/></svg> },
                            { t: "删除", danger: true, icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#E8453C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 13h10l1-13"/></svg> }].map(it => (
                            <button key={it.t} style={{ width: "100%", display: "flex", alignItems: "center", gap: 9, padding: "8px 10px", borderRadius: 8, border: "none", background: "transparent", cursor: "pointer", fontSize: 13, color: it.danger ? "#E8453C" : "#16180F", fontFamily: "inherit", textAlign: "left" }}
                              onMouseEnter={e => e.currentTarget.style.background = it.danger ? "#FBEDEC" : "#F6F7F1"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                              {it.icon}<span>{it.t}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {!creating && isMine && (
                <button onClick={() => onUse && onUse(cur.name)} style={{ padding: "8px 20px", borderRadius: 999, border: "none",
                  background: LIME, color: "#16180F", fontSize: 13.5, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>使用此技能</button>
              )}
              {!creating && !isMine && (
                <button onClick={() => onUse && onUse(cur.name)} style={{ padding: "8px 20px", borderRadius: 999, border: "none",
                  background: LIME, color: "#16180F", fontSize: 13.5, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>去使用</button>
              )}
              {creating && (
                <button disabled={!(name.trim() && desc.trim() && content.trim())}
                  style={{ padding: "8px 22px", borderRadius: 999, border: "none", fontSize: 13.5, fontWeight: 600, fontFamily: "inherit",
                    background: (name.trim() && desc.trim() && content.trim()) ? LIME : "#EDEFE6",
                    color: (name.trim() && desc.trim() && content.trim()) ? "#16180F" : "#A9AC9C",
                    cursor: (name.trim() && desc.trim() && content.trim()) ? "pointer" : "not-allowed" }}>创建</button>
              )}
              <button onClick={onClose} style={{ border: "none", background: "transparent", cursor: "pointer", color: "#5E6253", display: "flex", padding: 4 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
              </button>
            </div>
          </div>
          {creating ? (
            <div style={{ flex: 1, overflowY: "auto", padding: "4px 24px 20px" }}>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: "#16180F", marginBottom: 8 }}>技能名称 <span style={{ color: "#E8453C" }}>*</span></div>
              <div style={{ position: "relative", marginBottom: 20 }}>
                <input value={name} maxLength={20} onChange={e => setName(e.target.value)} placeholder="请输入技能名称（推荐中文），仅支持中英文、数字和特殊符号“-”"
                  style={{ width: "100%", padding: "11px 52px 11px 14px", fontSize: 13.5, ...SM_FIELD }} />
                <span style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", fontSize: 12, color: "#A9AC9C", fontFamily: "PingFang SC" }}>{name.length}/20</span>
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: "#16180F", marginBottom: 8 }}>技能描述 <span style={{ color: "#E8453C" }}>*</span></div>
              <div style={{ ...SM_FIELD, marginBottom: 20, padding: "11px 14px" }}>
                <textarea value={desc} maxLength={500} onChange={e => setDesc(e.target.value)} placeholder="请输入清晰、明确的技能描述"
                  style={{ width: "100%", height: 84, fontSize: 13.5, resize: "none", border: "none", outline: "none", background: "transparent", fontFamily: "inherit", color: "#16180F", display: "block" }} />
                <div style={{ textAlign: "right", fontSize: 12, color: "#A9AC9C", fontFamily: "PingFang SC", marginTop: 16 }}>{desc.length}/500</div>
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: "#16180F", marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>技能内容 <span style={{ color: "#E8453C" }}>*</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A9AC9C" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01" strokeLinecap="round"/></svg>
              </div>
              <div style={{ ...SM_FIELD, overflow: "hidden" }}>
                <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="请输入具体的技能内容，支持 md，可一键复制粘贴"
                  style={{ width: "100%", height: 240, padding: "12px 14px", fontSize: 13.5, resize: "none", border: "none", outline: "none", background: "transparent", fontFamily: "inherit", color: "#16180F" }} />
              </div>
            </div>
          ) : isMine ? (
            <div style={{ flex: 1, overflowY: "auto", padding: "0 24px 24px" }}>
              <div style={{ fontSize: 14, color: "#5E6253", lineHeight: 1.7, marginBottom: 20 }}>{cur && cur.desc}</div>
              <div style={{ fontSize: 13, color: "#9AA091", marginBottom: 10 }}>技能内容</div>
              <div style={{ border: "1px solid #ECEEE6", borderRadius: 14, background: "#FBFCF7", padding: "18px 22px" }}>
                {(cur.content || []).map((sec, i) => (
                  <div key={i} style={{ marginBottom: i === cur.content.length - 1 ? 0 : 20 }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#16180F", marginBottom: 10 }}>{sec.h}</div>
                    {sec.items.map((it, j) => (
                      <div key={j} style={{ display: "flex", gap: 8, fontSize: 13.5, color: "#3B3F33", lineHeight: 1.6, marginBottom: 6 }}>
                        <span style={{ color: "#9AA091", flexShrink: 0, minWidth: sec.ordered ? 16 : 10 }}>{sec.ordered ? (j + 1) + "." : "•"}</span>
                        <span>{it}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div style={{ flex: 1, overflowY: "auto", padding: "4px 24px 24px" }}>
              <div style={{ fontSize: 13, color: "#9AA091", marginBottom: 10 }}>技能描述</div>
              <div style={{ fontSize: 14, color: "#16180F", lineHeight: 1.7 }}>{cur && cur.desc}</div>
              <div style={{ height: 1, background: "#EEF0EA", margin: "20px 0" }} />
              <div style={{ fontSize: 13, color: "#9AA091" }}>官方技能</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// —— 主页 ——
const HomePage = ({ accent, onAction, sendPrompt, density = 5 }) => {
  const [mode, setMode] = useState("imggen");
  const [tab, setTab] = useState("发现");
  const [tag, setTag] = useState("全部");
  const scrollRef = React.useRef(null);
  const heroRef = React.useRef(null);
  const [showFloat, setShowFloat] = useState(false);
  const [detail, setDetail] = useState(null);
  const [skuRef, setSkuRef] = useState(null);
  const [skillMgr, setSkillMgr] = useState(null);
  React.useEffect(() => {
    const h = (e) => setSkillMgr({ create: !!(e.detail && e.detail.create), sel: e.detail && e.detail.sel });
    window.addEventListener("open-skill-manager", h);
    return () => window.removeEventListener("open-skill-manager", h);
  }, []);
  const onOneClick = (work) => {
    setSkuRef(work.title);
    setMode("imggen");
  };
  const onScroll = () => {
    const hero = heroRef.current;
    if (!hero) return;
    const r = hero.getBoundingClientRect();
    // 大输入框底部滑出视口顶部后显示悬浮框
    setShowFloat(r.bottom < 72);
  };

  return (
    <div ref={scrollRef} onScroll={onScroll} style={{ height: "100vh", overflowY: "auto", width: "100%", background: "#F6F7F1", position: "relative" }}>
      {/* 点阵背景——单层大点，位置与外轮廓渐变同上版；仅叠加整体渐隐渐显呼吸 */}
      <style>{"@keyframes faDotsBreathe{0%,100%{opacity:.45}50%{opacity:1}}"}</style>
      <div style={{ position: "absolute", top: 64, left: 0, right: 0, height: 386, pointerEvents: "none", zIndex: 0,
                    backgroundImage: "radial-gradient(circle, rgba(126,130,115,0.26) 2.2px, transparent 2.2px)",
                    backgroundSize: "20px 20px", backgroundPosition: "center top",
                    WebkitMaskImage: "linear-gradient(to bottom, transparent 10%, #000 44%, #000 62%, transparent 98%), radial-gradient(ellipse 60% 100% at 50% 50%, #000 55%, transparent 86%)",
                    WebkitMaskComposite: "source-in",
                    maskImage: "linear-gradient(to bottom, transparent 10%, #000 44%, #000 62%, transparent 98%), radial-gradient(ellipse 60% 100% at 50% 50%, #000 55%, transparent 86%)",
                    maskComposite: "intersect",
                    animation: "faDotsBreathe 4.5s ease-in-out infinite" }} />
      <div style={{ padding: "0 48px", margin: "0 auto", width: "100%", position: "relative", zIndex: 1,
                    display: "flex", flexDirection: "column", alignItems: "center" }}>
        {/* 顶部公告已移除——保留等高占位，下方模块位置不变 */}
        <div style={{ marginTop: 36, height: 36 }} />

        <HeroTitle />

        <div ref={heroRef} style={{ position: "relative", marginTop: 16, width: "100%", maxWidth: 928 }}>
          {/* 输入框下方渐变光晕——较小 + 流动态，衡托玻璃模块质感 */}
          <style>{"@keyframes faGlowFlow{0%{transform:translateX(-8%) scaleX(1);opacity:.55}50%{transform:translateX(8%) scaleX(1.12);opacity:.8}100%{transform:translateX(-8%) scaleX(1);opacity:.55}}"}</style>
          <div style={{ position: "absolute", left: "22%", right: "22%", bottom: 20, height: 70, zIndex: 0,
                        pointerEvents: "none", borderRadius: 9999, filter: "blur(30px)",
                        background: "linear-gradient(100deg, rgba(207,239,0,0.6), rgba(120,200,180,0.45) 45%, rgba(150,170,255,0.5))",
                        backgroundSize: "180% 100%",
                        animation: "faGlowFlow 6s ease-in-out infinite" }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <HeroInput accent={accent} mode={mode} setMode={setMode}
                       skuRef={skuRef} onClearSku={() => setSkuRef(null)}
                       onSubmit={(t, m) => sendPrompt(t, m)} />
          </div>
        </div>

        {/* 快速入口暂时去除 */}
        {false && <HeroCategoryStrip onPick={(cat, t) => sendPrompt && sendPrompt(t.title, "agent")} />}

        {/* Tab + Sub —— 全宽底部 */}
        <div style={{ marginTop: 56, width: "100%" }}>
          <TabBar tabs={TOP_TABS} value={tab} onChange={setTab} accent={accent} subTags={SUB_TAGS} subValue={tag} onSubChange={setTag} />
        </div>

        <div style={{ width: "100%" }}>
          <Masonry items={WORKS.filter(w => {
            const catOk = tab === "发现" || w.cat === tab;
            const typeOk = tag === "全部"
              || (tag === "通用" && w.type === "通用")
              || (tag === "图文笔记" && w.type === "图文笔记")
              || (tag === "视频笔记" && w.type === "视频笔记");
            return catOk && typeOk;
          })} onOpen={setDetail} onOneClick={onOneClick} density={density} />
        </div>
        {window.TemplateDetailModal ? <TemplateDetailModal work={detail} onClose={() => setDetail(null)} onEdit={() => { const w = detail; setDetail(null); sendPrompt && sendPrompt((w && w.title) || "模板", "workflow"); }} /> : null}

        <FloatingPrompt accent={accent} onSubmit={(t) => sendPrompt(t, mode)} visible={showFloat}
                        skuRef={skuRef} onClearSku={() => setSkuRef(null)} />
        <SkillManagerModal open={!!skillMgr} initialCreate={skillMgr && skillMgr.create} initialSel={skillMgr && skillMgr.sel}
                           onClose={() => setSkillMgr(null)}
                           onUse={(s) => { setSkillMgr(null); sendPrompt && sendPrompt("", "agent"); }} />

        <div style={{ height: 24 }} />
      </div>
    </div>
  );
};

window.HomePage = HomePage;
