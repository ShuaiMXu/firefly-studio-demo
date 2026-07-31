/* global React, SKILL_CATEGORIES, SKILLS, IconSearch, IconPlay, IconSkill, IconSparkle, IconPlus, IconHeart, IconChevronRight */

// Skill 广场 —— 工具卡片网格（去掉「节点」隐喻）
// 视觉：白卡 + 大预览图 + 名称 + 元信息；类似堆友 AI 工具箱

const LIME = "#CFEF00";
const BLACK = "#0C0D0A";
const { useState: useStateSk } = React;

// —— Skill 预览缩略图（4:3 色块 + 简单图形）——
const SkillThumb = ({ skill }) => {
  // 根据 cat 给出不同的视觉简笔
  const c = skill.color;
  const visuals = {
    img: (
      <svg viewBox="0 0 120 90" width="100%" height="100%">
        <rect x="14" y="14" width="92" height="62" rx="6" fill="#fff" />
        <circle cx="42" cy="40" r="8" fill={c} opacity="0.4" />
        <path d="M20 70 L40 50 L58 64 L78 38 L100 70 Z" fill={c} opacity="0.7" />
      </svg>
    ),
    text: (
      <svg viewBox="0 0 120 90" width="100%" height="100%">
        <rect x="20" y="22" width="68" height="6" rx="3" fill="#fff" />
        <rect x="20" y="34" width="80" height="4" rx="2" fill="#fff" opacity="0.7" />
        <rect x="20" y="44" width="60" height="4" rx="2" fill="#fff" opacity="0.7" />
        <rect x="20" y="54" width="74" height="4" rx="2" fill="#fff" opacity="0.7" />
        <rect x="20" y="64" width="40" height="4" rx="2" fill="#fff" opacity="0.7" />
      </svg>
    ),
    video: (
      <svg viewBox="0 0 120 90" width="100%" height="100%">
        <rect x="14" y="18" width="92" height="54" rx="6" fill="#fff" opacity="0.15" />
        <polygon points="52,32 52,58 76,45" fill="#fff" />
      </svg>
    ),
    "3d": (
      <svg viewBox="0 0 120 90" width="100%" height="100%">
        <polygon points="60,18 96,38 96,72 60,92 24,72 24,38" fill="none" stroke="#fff" strokeWidth="1.5" opacity="0.8" />
        <polygon points="60,18 96,38 60,58 24,38" fill="#fff" opacity="0.25" />
        <line x1="60" y1="58" x2="60" y2="92" stroke="#fff" strokeWidth="1" opacity="0.6" />
      </svg>
    ),
    audio: (
      <svg viewBox="0 0 120 90" width="100%" height="100%">
        {[20, 30, 40, 50, 60, 70, 80, 90, 100].map((x, i) => {
          const heights = [22, 38, 30, 50, 60, 40, 28, 44, 24];
          return <rect key={i} x={x} y={45 - heights[i]/2} width="4" height={heights[i]} rx="2" fill="#fff" />;
        })}
      </svg>
    ),
    code: (
      <svg viewBox="0 0 120 90" width="100%" height="100%">
        <path d="M40 28 L20 45 L40 62" stroke="#fff" strokeWidth="2.5" fill="none" />
        <path d="M80 28 L100 45 L80 62" stroke="#fff" strokeWidth="2.5" fill="none" />
        <line x1="68" y1="20" x2="56" y2="72" stroke="#fff" strokeWidth="2" />
      </svg>
    ),
  };
  return (
    <div style={{
      background: c,
      width: "100%", aspectRatio: "4/3",
      display: "flex", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden",
    }}>
      {visuals[skill.cat] || visuals.img}
    </div>
  );
};

// —— Skill 卡片 ——
const SkillCard = ({ skill, onUse }) => {
  const [hover, setHover] = useStateSk(false);
  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onClick={() => onUse?.(skill)}
      style={{
        background: "#fff", borderRadius: 14, overflow: "hidden",
        border: "1px solid #EBEBEB", cursor: "pointer",
        transition: "transform 0.18s, box-shadow 0.18s",
        transform: hover ? "translateY(-3px)" : "none",
        boxShadow: hover ? "0 10px 28px rgba(10,10,15,0.08)" : "none",
        display: "flex", flexDirection: "column",
      }}>
      <SkillThumb skill={skill} />
      <div style={{ padding: "12px 14px 14px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: BLACK, flex: 1,
                        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {skill.name}
          </div>
          {skill.hot && (
            <span style={{ fontSize: 9.5, padding: "1px 6px", borderRadius: 4,
                           background: "#FFF1E5", color: "#E37418", fontWeight: 700 }}>HOT</span>
          )}
        </div>
        <div style={{ fontSize: 11.5, color: "#6E6E6E", lineHeight: 1.45,
                      display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical",
                      overflow: "hidden", minHeight: 32 }}>
          {skill.desc}
        </div>
        <div style={{ marginTop: 10, paddingTop: 10, borderTop: "1px solid #F5F5F5",
                      display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 11, color: "#999999", display: "flex", alignItems: "center", gap: 4 }}>
            <IconPlay size={10} />
            <span style={{ color: "#4F4F4F", fontWeight: 600 }}>{skill.uses}</span> 次
          </div>
          <button onClick={(e) => { e.stopPropagation(); onUse?.(skill); }}
            style={{ padding: "4px 12px", borderRadius: 999, border: "none",
                     background: hover ? BLACK : "#F5F5F5",
                     color: hover ? "#fff" : "#4F4F4F",
                     fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
                     transition: "all 0.15s" }}>
            使用
          </button>
        </div>
      </div>
    </div>
  );
};

// —— 创作者计划 banner（顶部介绍）——
const CreatorBanner = () => (
  <div style={{
    background: BLACK, color: "#fff",
    borderRadius: 16, padding: "22px 28px",
    display: "flex", alignItems: "center", gap: 24, marginBottom: 24,
    position: "relative", overflow: "hidden",
  }}>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 10.5, letterSpacing: 2, color: LIME, fontWeight: 700 }}>
        SKILL 创作者计划
      </div>
      <div style={{ fontSize: 20, fontWeight: 800, marginTop: 6, letterSpacing: -0.3 }}>
        把你的设计经验封装成 Skill · 每次调用获得分成
      </div>
      <div style={{ fontSize: 12, opacity: 0.7, marginTop: 4 }}>
        当前 248 个 Skill 在线 · 累计调用 2.3M 次 · 平均创作者月分成 ¥4,800
      </div>
    </div>
    <button style={{
      padding: "9px 18px", borderRadius: 999, border: "none",
      background: LIME, color: BLACK, fontSize: 13, fontWeight: 700,
      cursor: "pointer", fontFamily: "inherit", flexShrink: 0,
      display: "flex", alignItems: "center", gap: 4,
    }}>
      上传我的 Skill <IconChevronRight size={12} />
    </button>
  </div>
);

const SkillsPage = ({ accent, onUseSkill }) => {
  const [cat, setCat] = useStateSk("all");
  const [search, setSearch] = useStateSk("");
  const [sort, setSort] = useStateSk("hot");

  // 给一些 skill 加 hot 标志
  const SKILL_LIST = SKILLS.map((s, i) => ({ ...s, hot: i < 4 }));

  const filtered = SKILL_LIST.filter(s =>
    (cat === "all" || s.cat === cat) &&
    (s.name.includes(search) || s.desc.includes(search))
  );

  return (
    <div style={{ height: "100vh", overflowY: "auto", background: "#F5F5F5" }}>
      <div style={{ padding: "28px 32px", maxWidth: 1400, margin: "0 auto" }}>
        {/* 标题区 */}
        <div style={{ display: "flex", alignItems: "flex-end", gap: 20, marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, color: BLACK }}>
              Skill 广场
            </div>
            <div style={{ fontSize: 13, color: "#6E6E6E", marginTop: 4 }}>
              {SKILL_LIST.length} 个可用 Skill · 每个都是即开即用的 AI 能力
            </div>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ position: "relative" }}>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="搜索 Skill 名称或描述"
              style={{ width: 280, padding: "9px 14px 9px 36px", borderRadius: 999,
                       border: "1px solid #E0E0E0", outline: "none", background: "#fff",
                       fontSize: 12.5, fontFamily: "inherit", color: BLACK }} />
            <div style={{ position: "absolute", left: 12, top: 9, color: "#999999" }}>
              <IconSearch size={15} />
            </div>
          </div>
        </div>

        {/* 创作者 banner */}
        <CreatorBanner />

        {/* 分类 tab 行 + 排序 */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", flex: 1 }}>
            {SKILL_CATEGORIES.map(c => (
              <button key={c.key} onClick={() => setCat(c.key)}
                style={{
                  padding: "7px 14px", borderRadius: 999, border: "1px solid",
                  background: cat === c.key ? BLACK : "#fff",
                  borderColor: cat === c.key ? BLACK : "#E0E0E0",
                  color: cat === c.key ? "#fff" : "#4F4F4F",
                  fontSize: 12.5, fontWeight: cat === c.key ? 600 : 500,
                  cursor: "pointer", fontFamily: "inherit",
                  display: "inline-flex", alignItems: "center", gap: 5,
                }}>
                {c.label}
                <span style={{ opacity: 0.55, fontSize: 11 }}>{c.count}</span>
              </button>
            ))}
          </div>
          {/* 排序 */}
          <div style={{ display: "flex", gap: 4, padding: 3, borderRadius: 999, background: "#fff",
                        border: "1px solid #E0E0E0" }}>
            {[
              { key: "hot",  label: "热门" },
              { key: "new",  label: "最新" },
              { key: "free", label: "免费" },
            ].map(s => (
              <button key={s.key} onClick={() => setSort(s.key)}
                style={{
                  padding: "5px 12px", borderRadius: 999, border: "none",
                  background: sort === s.key ? BLACK : "transparent",
                  color: sort === s.key ? "#fff" : "#4F4F4F",
                  fontSize: 12, fontWeight: sort === s.key ? 600 : 500,
                  cursor: "pointer", fontFamily: "inherit",
                }}>
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skill 卡片网格 */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                      gap: 14, paddingBottom: 40 }}>
          {filtered.map(s => (
            <SkillCard key={s.id} skill={s} onUse={onUseSkill} />
          ))}
        </div>
      </div>
    </div>
  );
};

window.SkillsPage = SkillsPage;
