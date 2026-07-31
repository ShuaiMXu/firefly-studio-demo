/* global React, WORKS, TOP_TABS, SUB_TAGS, PlaceholderArt, WORK_AUTHORS, Avatar, IconSearch, IconHeart, IconBookmark, IconMore, IconChevronDown */

// 创意广场 —— 全屏作品瀑布流
const { useState: useStateFd } = React;

const FeedPage = ({ accent, onOpen }) => {
  const [tab, setTab] = useStateFd("精选");
  const [tag, setTag] = useStateFd("全部");

  // 多组作品（复制扩展数据）
  const items = [...WORKS, ...WORKS.map(w => ({ ...w, id: w.id + 100 }))];

  return (
    <div style={{ height: "100vh", overflowY: "auto", padding: "24px 28px 40px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "flex-end", marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5 }}>创意广场</div>
            <div style={{ fontSize: 13, color: "#5E6253", marginTop: 4 }}>
              社区作品 · 一键复用其工作流和 Skill 配方
            </div>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ position: "relative" }}>
            <input placeholder="搜索作品 / 作者 / 风格"
              style={{ width: 320, padding: "9px 14px 9px 36px", borderRadius: 999,
                       border: "1px solid #E1E3D8", outline: "none", background: "#fff",
                       fontSize: 12.5, fontFamily: "inherit" }} />
            <div style={{ position: "absolute", left: 12, top: 9, color: "#7E8273" }}>
              <IconSearch size={15} />
            </div>
          </div>
        </div>

        {/* tab + sub */}
        <div style={{ display: "flex", alignItems: "center", gap: 4,
                      borderBottom: "1px solid #E1E3D8", marginBottom: 10 }}>
          {TOP_TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              style={{ position: "relative", padding: "12px 16px", border: "none",
                       background: "transparent", cursor: "pointer", fontSize: 14,
                       fontWeight: tab === t ? 700 : 500,
                       color: tab === t ? "#16180F" : "#5E6253", fontFamily: "inherit" }}>
              {t}
              {tab === t && <div style={{ position: "absolute", left: 16, right: 16, bottom: -1, height: 3,
                                          background: accent, borderRadius: 3 }} />}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 6, padding: "8px 0 14px", overflowX: "auto", scrollbarWidth: "none" }}>
          {SUB_TAGS.map(t => (
            <button key={t} onClick={() => setTag(t)}
              style={{
                padding: "5px 12px", borderRadius: 999, border: "1px solid",
                background: tag === t ? "#16180F" : "#fff",
                borderColor: tag === t ? "#16180F" : "#E1E3D8",
                color: tag === t ? "#fff" : "#43473A",
                fontSize: 12.5, fontWeight: tag === t ? 600 : 500, cursor: "pointer",
                whiteSpace: "nowrap", flexShrink: 0, fontFamily: "inherit",
              }}>{t}</button>
          ))}
        </div>

        {/* 瀑布流 */}
        <div style={{ columnCount: 5, columnGap: 12 }}>
          {items.map(w => {
            const author = WORK_AUTHORS[w.id % WORK_AUTHORS.length];
            return (
              <div key={w.id} style={{ breakInside: "avoid", marginBottom: 12, position: "relative",
                                        height: w.h, borderRadius: 14, overflow: "hidden", cursor: "pointer" }}
                   onClick={() => onOpen?.(w)}>
                <PlaceholderArt work={w} />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0,
                              background: "linear-gradient(180deg, transparent, rgba(0,0,0,0.6))",
                              padding: "30px 12px 10px", display: "flex", alignItems: "center", gap: 8 }}>
                  <Avatar name={author} size={20} />
                  <span style={{ fontSize: 11, color: "#fff", fontWeight: 600, flex: 1,
                                 textShadow: "0 1px 2px rgba(0,0,0,0.5)" }}>{author}</span>
                  <span style={{ fontSize: 10.5, color: "#fff", opacity: 0.9, display: "flex",
                                 alignItems: "center", gap: 2 }}>
                    <IconHeart size={11} /> {(w.id * 73) % 999}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

window.FeedPage = FeedPage;
