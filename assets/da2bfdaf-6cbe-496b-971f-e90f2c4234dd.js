/* global React, IconSearch, IconUpload, IconChevronDown */

const { useState: useStateAs } = React;

// ============ 我的作品 ============
const MyWorkPage = ({ accent }) => {
  const [filter, setFilter] = useStateAs("图片");
  const tags = ["图片", "视频", "笔记"];
  const imgs = ["home-feed-min/w7.jpg","home-feed-min/w1.jpg","home-feed-min/s1.jpg","home-feed-min/h3.jpg","home-feed-min/s5.jpg","home-feed-min/w3.jpg","home-feed-min/s3.jpg","home-feed-min/w4.jpg","home-feed-min/h2.jpg","home-feed-min/w9.jpg","home-feed-min/h4.jpg","home-feed-min/w5.jpg"];
  const items = imgs.map((img, i) => ({
    id: i, img, status: ["草稿","已发布","草稿","已归档"][i % 4], time: `${i+1} 小时前`,
  }));

  return (
    <div style={{ height: "100%", overflowY: "auto", padding: "24px 28px 40px" }}>
      <div style={{ width: "100%" }}>
        <div style={{ display: "flex", alignItems: "flex-end", marginBottom: 18, gap: 16 }}>
          <div>
            <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5 }}>我的作品</div>
            <div style={{ fontSize: 13, color: "#5E6253", marginTop: 4, fontFamily: "var(--font-cjk)" }}>你创作的全部内容 · 草稿 / 发布 / 归档</div>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ position: "relative" }}>
            <input placeholder="搜索..." style={{ width: 240, padding: "9px 14px 9px 36px", borderRadius: 999, border: "1px solid #E1E3D8", outline: "none", background: "#fff", fontSize: 12.5, fontFamily: "inherit" }} />
            <div style={{ position: "absolute", left: 12, top: 9, color: "#7E8273" }}><IconSearch size={15} /></div>
          </div>
          <button style={{ padding: "9px 14px", borderRadius: 10, border: "none", background: accent, color: "#fff", fontSize: 12.5, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit", boxShadow: `0 4px 12px ${accent}30` }}>
            <IconUpload size={13} /> 上传
          </button>
        </div>

        {/* 统计卡 */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
          {[
            { label: "草稿", value: 24, color: "#a468ff" },
            { label: "已发布", value: 87, color: "#22c55e" },
            { label: "本月新增", value: 12, color: "#f59e0b" },
            { label: "累计浏览", value: "23.4k", color: "#0ea5e9" },
          ].map(s => (
            <div key={s.label} style={{ background: "#fff", border: "1px solid #E1E3D8", borderRadius: 12, padding: "14px 16px" }}>
              <div style={{ fontSize: 11, color: "#7E8273", fontWeight: 600 }}>{s.label}</div>
              <div style={{ fontSize: 26, fontWeight: 800, color: "#16180F", marginTop: 4, display: "flex", alignItems: "baseline", gap: 6 }}>
                {s.value}
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.color }} />
              </div>
            </div>
          ))}
        </div>

        {/* 分类筛选 */}
        <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
          {tags.map(t => (
            <button key={t} onClick={() => setFilter(t)}
              style={{ padding: "6px 12px", borderRadius: 999, border: "1px solid", background: filter === t ? "#16180F" : "#fff", borderColor: filter === t ? "#16180F" : "#E1E3D8", color: filter === t ? "#fff" : "#43473A", fontSize: 12.5, fontWeight: filter === t ? 600 : 500, cursor: "pointer", fontFamily: "inherit" }}>{t}</button>
          ))}
          <div style={{ flex: 1 }} />
          <button style={{ padding: "6px 12px", borderRadius: 999, border: "1px solid #E1E3D8", background: "#fff", fontSize: 12.5, color: "#43473A", cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontFamily: "inherit" }}>
            最近上传 <IconChevronDown size={12} />
          </button>
        </div>

        {/* 网格 */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 14 }}>
          {items.filter(it => filter === "全部" || it.status === filter).map(item => (
            <div key={item.id} style={{ background: "#fff", border: "1px solid #E1E3D8", borderRadius: 12, overflow: "hidden", cursor: "pointer", transition: "all 0.18s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 22px rgba(20,22,14,0.10)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ position: "relative", height: 200, background: "#EDEFE6", overflow: "hidden" }}>
                <img src={item.img} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <div style={{ position: "absolute", top: 8, left: 8, padding: "2px 8px", borderRadius: 4, background: "rgba(0,0,0,0.6)", color: "#fff", fontSize: 10, fontWeight: 600 }}>
                  {item.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============ 商品介绍缩略图（点击放大）============
const SkuThumbs = ({ accent, img }) => {
  const [sel, setSel] = React.useState(null);
  const thumbs = [img, img, img, img, img];
  return (
    <React.Fragment>
      {sel !== null && (
        <div style={{ width: "100%", aspectRatio: "1/1", borderRadius: 10, overflow: "hidden", background: "#fff",
          border: "1px solid #EDEFE6", marginBottom: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <img src={thumbs[sel]} alt="" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", display: "block" }} />
        </div>
      )}
      <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8, scrollbarWidth: "none" }}>
        {thumbs.map((src, i) => (
          <div key={i} onClick={() => setSel(sel === i ? null : i)}
            style={{ width: 72, height: 72, borderRadius: 8, overflow: "hidden", flexShrink: 0, cursor: "pointer",
              border: i === sel ? "2px solid " + accent : "1px solid #E1E3D8", transition: "border-color .15s" }}>
            <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
        ))}
      </div>
      <div style={{ fontSize: 13, color: "#16180F", fontFamily: "var(--font-cjk)", marginTop: 10, lineHeight: 1.5 }}>
        萤火虫AI · 夏日清凉穿搭系列 · 女装图文笔记模版
      </div>
      <div style={{ fontSize: 11, color: "#A9AC9C", fontFamily: "var(--font-cjk)", marginTop: 4 }}>
        SKU: 10213054916785
      </div>
    </React.Fragment>
  );
};

// ============ 资产库 ============
const AssetsLibrary = ({ accent }) => {
  const [tab, setTab] = useStateAs("图片");
  const [noteDetail, setNoteDetail] = useStateAs(null);
  const tabs = ["图片", "视频", "笔记"];

  const tabData = {
    "图片": { groups: [
      { date: "5月28日", imgs: ["home-feed-min/w1.jpg","home-feed-min/s5.jpg","home-feed-min/w3.jpg","home-feed-min/w4.jpg","home-feed-min/s1.jpg","home-feed-min/h2.jpg","home-feed-min/w7.jpg"] },
      { date: "5月27日", imgs: ["home-feed-min/s3.jpg","home-feed-min/w9.jpg","home-feed-min/h4.jpg","home-feed-min/s6.jpg","home-feed-min/h1.jpg","home-feed-min/w5.jpg"] },
    ] },
    "视频": { groups: [
      { date: "5月26日", isVideo: true, imgs: ["home-feed-min/s3.jpg","home-feed-min/w9.jpg","home-feed-min/h4.jpg","home-feed-min/s6.jpg","home-feed-min/w5.jpg"] },
    ] },
    "笔记": { groups: [{ date: "5月25日", isNote: true, items: [
      { img: "home-feed-min/w5.jpg", title: "夏日清凉穿搭分享", desc: "今天给大家分享几套适合夏天的穿搭～",
        photos: ["home-feed-min/w5.jpg","home-feed-min/w1.jpg","home-feed-min/s5.jpg","home-feed-min/w3.jpg","home-feed-min/w4.jpg","home-feed-min/s1.jpg","home-feed-min/h2.jpg","home-feed-min/w7.jpg","home-feed-min/s3.jpg"] },
      { img: "home-feed-min/h1.jpg", title: "咖啡探店｜藏在巷子里的宝藏", desc: "周末探店记录，氛围感拉满！",
        photos: ["home-feed-min/h1.jpg","home-feed-min/h2.jpg","home-feed-min/h3.jpg","home-feed-min/h4.jpg","home-feed-min/w9.jpg","home-feed-min/w10.jpg","home-feed-min/s6.jpg"] },
    ] }] },
  };
  const currentData = tabData[tab] || tabData["图片"];

  return (
    <React.Fragment>
    <div style={{ height: "100%", overflowY: "auto", padding: "24px 28px 40px", background: "#F6F7F1" }}>
      <div style={{ width: "100%" }}>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 20 }}>
          <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, fontFamily: "var(--font-display)", color: "#14160E" }}>资产库</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}>
          {tabs.map(t => {
            const active = tab === t;
            return (
              <button key={t} onClick={() => setTab(t)}
                style={{ padding: "6px 12px", borderRadius: 999, border: "1px solid " + (active ? "#16180F" : "#E1E3D8"), background: active ? "#16180F" : "#fff", color: active ? "#fff" : "#43473A", fontSize: 12.5, fontWeight: active ? 600 : 500, cursor: "pointer", fontFamily: "inherit" }}>{t}</button>
            );
          })}
          <div style={{ flex: 1 }} />
          <button style={{ display: "flex", alignItems: "center", gap: 6, height: 32, padding: "0 14px", borderRadius: 9999, border: "1px solid #E1E3D8", background: "#fff", color: "#16180F", fontSize: 12.5, fontWeight: 500, cursor: "pointer", fontFamily: "var(--font-cjk)" }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 6"/></svg>
            批量选择
          </button>
        </div>

        <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #E1E3D8", padding: "20px 24px 24px" }}>

          {currentData.groups.map((group, gi) => (
            <div key={gi} style={{ marginBottom: gi < currentData.groups.length - 1 ? 28 : 0 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#14160E", fontFamily: "var(--font-cjk)" }}>{group.date}</div>
              <div style={{ height: 1, background: "#E1E3D8", margin: "10px 0 16px" }} />
              {group.isNote ? (
                <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 4, scrollbarWidth: "none" }}>
                  {group.items.map((item, i) => (
                    <div key={i} onClick={() => setNoteDetail({ ...item, groupItems: group.items, groupDate: group.date })}
                      style={{ width: 172, flexShrink: 0, borderRadius: 12, overflow: "hidden",
                      background: "#fff", border: "1px solid #E1E3D8", cursor: "pointer", transition: "transform .15s, box-shadow .15s" }}
                      onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.03)"; e.currentTarget.style.boxShadow = "0 8px 20px rgba(20,22,14,0.12)"; }}
                      onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}>
                      <div style={{ aspectRatio: "3/4", overflow: "hidden" }}>
                        <img src={item.img} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                      </div>
                      <div style={{ padding: "10px 12px" }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: "#16180F", fontFamily: "var(--font-cjk)",
                          whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.title}</div>
                        <div style={{ fontSize: 11, color: "#7E8273", fontFamily: "var(--font-cjk)", marginTop: 4,
                          whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : group.isVideo ? (
                <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 4, scrollbarWidth: "none" }}>
                  {group.imgs.map((src, i) => (
                    <div key={i} style={{ width: 240, flexShrink: 0, borderRadius: 12, overflow: "hidden",
                      background: "#0C0D0A", cursor: "pointer", position: "relative",
                      transition: "transform .15s, box-shadow .15s" }}
                      onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.boxShadow = "0 8px 20px rgba(20,22,14,0.15)"; }}
                      onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}>
                      <div style={{ aspectRatio: "16/9", overflow: "hidden", position: "relative" }}>
                        <img src={src} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                        {/* 底部播放器控制条 */}
                        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0,
                          background: "linear-gradient(transparent, rgba(0,0,0,0.7))", padding: "20px 10px 8px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg>
                            <span style={{ fontSize: 10, color: "#fff", fontFamily: "var(--font-cjk)" }}>0:00</span>
                            <div style={{ flex: 1 }} />
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07"/></svg>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3"/></svg>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/></svg>
                          </div>
                          <div style={{ height: 3, borderRadius: 2, background: "rgba(255,255,255,0.3)", marginTop: 6 }}>
                            <div style={{ width: "15%", height: "100%", borderRadius: 2, background: "#fff" }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
              <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 4, scrollbarWidth: "none" }}>
                {group.imgs.map((src, i) => (
                  <div key={i} style={{ width: 172, height: 172, borderRadius: 12, overflow: "hidden", flexShrink: 0, background: "#EDEFE6", cursor: "pointer", transition: "transform .15s, box-shadow .15s" }}
                    onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.03)"; e.currentTarget.style.boxShadow = "0 8px 20px rgba(20,22,14,0.12)"; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}>
                    <img src={src} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  </div>
                ))}
              </div>
              )}
            </div>
          ))}

          <div style={{ textAlign: "center", color: "#A9AC9C", fontSize: 12.5, marginTop: 24, fontFamily: "var(--font-cjk)" }}>没有更多了</div>
        </div>
      </div>
    </div>
    {/* 笔记详情弹层 */}
    {noteDetail && (
      <div onClick={() => setNoteDetail(null)}
        style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.4)",
          display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(5px)" }}>
        <div onClick={e => e.stopPropagation()}
          style={{ display: "flex", width: "min(680px, 92vw)", maxHeight: "min(780px, 90vh)",
            background: "#fff", borderRadius: 20, overflow: "hidden",
            boxShadow: "0 32px 80px rgba(20,22,14,0.22)", position: "relative" }}>
          {/* 返回箭头 */}
          <button onClick={() => setNoteDetail(null)}
            style={{ position: "absolute", top: 28, left: 28, zIndex: 10, width: 40, height: 40, borderRadius: "50%",
              border: "none", background: "transparent", cursor: "pointer", display: "flex",
              alignItems: "center", justifyContent: "center", color: "#16180F",
              transition: "background .15s" }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(20,22,14,0.06)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>
          {/* 左侧：笔记预览 */}
          <div style={{ flex: 1, minWidth: 0, background: "#F6F7F1", display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center", padding: "24px 32px" }}>
            <img src="assets/publish-preview.svg" alt="笔记预览" style={{ maxWidth: 380, maxHeight: "calc(100% - 80px)", objectFit: "contain", borderRadius: 16, boxShadow: "0 12px 40px rgba(20,22,14,0.10)" }} />
            {/* 缩略图行 — 笔记预览下方 */}
            <div style={{ display: "flex", gap: 6, marginTop: 12, justifyContent: "center", paddingBottom: 4 }}>
              {(noteDetail.photos || [noteDetail.img]).slice(0, 7).map((src, i) => (
                <div key={i}
                  style={{ width: 40, height: 52, borderRadius: 6, overflow: "hidden", cursor: "pointer",
                    border: src === noteDetail.img ? "2px solid " + accent : "1px solid #E1E3D8" }}>
                  <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </div>
              ))}
            </div>
          </div>
          {/* 右侧已去除 */}
        </div>
      </div>
    )}
    </React.Fragment>
  );
};

window.AssetsPage = AssetsLibrary;

// ============ 资产 Hub ============
const AssetsHub = ({ accent }) => {
  return <AssetsLibrary accent={accent} />;
};

window.AssetsHub = AssetsHub;
