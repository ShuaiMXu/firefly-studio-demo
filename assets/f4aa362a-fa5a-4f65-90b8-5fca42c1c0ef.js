/* global React, Avatar, IconHeart, IconBookmark, IconMore, IconImage, IconVideo, IconChevronRight, IconPlay, WORKS */
// 模板详情弹层 —— 点击 feed 卡「制作同款」后进入
// 三种形态：达人（作者人设）/ 图文（图文模板）/ 短视频（视频模板）
// 配色对齐设计系统：荧光绿 #CFEF00 主操作 + 墨黑 + 暖中性，大圆角

const TD_LIME = "#CFEF00";
const TD_INK = "#0C0D0A";
const TD_BG = "#F6F7F1";

// —— 通用：返回箭头 ——
const BackArrow = ({ onClick }) => (
  <button onClick={onClick}
    style={{ position: "absolute", top: 28, left: 28, zIndex: 5, width: 40, height: 40,
             borderRadius: "50%", border: "none", background: "transparent", cursor: "pointer",
             display: "flex", alignItems: "center", justifyContent: "center", color: TD_INK,
             transition: "background .15s" }}
    onMouseEnter={e => e.currentTarget.style.background = "rgba(20,22,14,0.06)"}
    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  </button>
);

// —— 二维码占位（简单格子）——
const MiniQR = () => (
  <svg width="46" height="46" viewBox="0 0 46 46" style={{ flexShrink: 0 }}>
    <rect width="46" height="46" fill="#fff" />
    {Array.from({ length: 11 }).map((_, r) =>
      Array.from({ length: 11 }).map((_, c) => {
        const corner = (r < 3 && c < 3) || (r < 3 && c > 7) || (r > 7 && c < 3);
        const on = corner ? (r === 0 || r === 2 || c === 0 || c === 2 || r === 8 || r === 10 || c === 8 || c === 10 || (r === 1 && c === 1) || (r === 1 && c === 9) || (r === 9 && c === 1)) : ((r * 7 + c * 13) % 3 === 0);
        return on ? <rect key={r + "-" + c} x={c * 4 + 1} y={r * 4 + 1} width="4" height="4" fill={TD_INK} /> : null;
      })
    )}
  </svg>
);

// —— 带货品类标签 ——
const CategoryTags = () => {
  const tags = ["潮牌服饰", "运动鞋", "个性配饰", "新品"];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {tags.map(t => (
        <span key={t} style={{ fontSize: 12, fontWeight: 600, color: "#5F6E00",
          background: "#F2FCB8", border: "1px solid #E7FA85", borderRadius: 6,
          padding: "3px 10px", fontFamily: "var(--font-cjk)" }}>{t}</span>
      ))}
    </div>
  );
};

// —— 相似内容网格（2×3）——
const SimilarGrid = ({ video }) => {
  const imgs = ["feed/2.jpg", "feed/3.jpg", "feed/12.jpg", "feed/5.jpg", "feed/9.jpg", "feed/13.jpg"];
  const titles = ["圣罗兰熬夜双精华旅行装全套试用", "北京白塔寺顶流咖啡胡同里做个紫色白日梦"];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
      {imgs.map((src, i) => (
        <div key={i} style={{ cursor: "pointer" }}>
          <div style={{ position: "relative", width: "100%", aspectRatio: "3/4",
                        borderRadius: 10, overflow: "hidden", background: "#EDEFE6" }}>
            <img src={src} alt="" loading="lazy"
                 style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            {video && (
              <div style={{ position: "absolute", top: 6, left: 6, width: 16, height: 16,
                            borderRadius: 4, background: "rgba(0,0,0,0.4)", display: "flex",
                            alignItems: "center", justifyContent: "center", color: "#fff" }}>
                <IconPlay size={9} />
              </div>
            )}
          </div>
          <div style={{ fontSize: 12, color: "#16180F", fontFamily: "var(--font-cjk)",
                        marginTop: 6, lineHeight: 1.35, display: "-webkit-box",
                        WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
            {titles[i % 2]}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
            <Avatar name={"海鱼头" + i} size={14} />
            <span style={{ fontSize: 11, color: "#7E8273", fontFamily: "var(--font-cjk)" }}>海鱼头</span>
            <span style={{ flex: 1 }} />
            <span style={{ fontSize: 11, color: "#A9AC9C", display: "flex", alignItems: "center", gap: 2 }}>
              <IconHeart size={10} /> 9999+
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

// —— SKU 输入弹窗（试试效果）——
const SkuModal = ({ open, onClose }) => {
  const [skuId, setSkuId] = React.useState("");
  if (!open) return null;
  return (
    <div onClick={onClose}
      style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.38)",
        display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(4px)" }}>
      <div onClick={e => e.stopPropagation()}
        style={{ width: 520, background: "#fff", borderRadius: 16, padding: "32px 32px 28px",
          boxShadow: "0 24px 64px rgba(20,22,14,0.18)", position: "relative" }}>
        {/* 关闭按钮 */}
        <button onClick={onClose}
          style={{ position: "absolute", top: 16, right: 16, width: 28, height: 28, borderRadius: "50%",
            border: "none", background: "transparent", cursor: "pointer", display: "flex",
            alignItems: "center", justifyContent: "center", color: "#7E8273", fontSize: 18 }}
          onMouseEnter={e => e.currentTarget.style.background = "#F2F3EC"}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}>✕</button>
        {/* 标题 */}
        <div style={{ fontSize: 18, fontWeight: 700, color: TD_INK, fontFamily: "var(--font-cjk)", marginBottom: 16 }}>生成笔记</div>
        {/* SKU 输入框 */}
        <input value={skuId} onChange={e => setSkuId(e.target.value)}
          placeholder="试试效果 请输入你要生成的 SKU ID"
          style={{ width: "100%", height: 44, borderRadius: 999, border: "1px solid #E1E3D8",
            padding: "0 18px", boxSizing: "border-box", fontSize: 14, color: TD_INK,
            outline: "none", fontFamily: "var(--font-cjk)", background: "#fff",
            transition: "border-color .15s" }}
          onFocus={e => e.target.style.borderColor = "#CFEF00"}
          onBlur={e => e.target.style.borderColor = "#E1E3D8"} />
        {/* 底部按钮 */}
        <div style={{ display: "flex", gap: 14, marginTop: 24 }}>
          <button onClick={onClose}
            style={{ flex: 1, height: 48, borderRadius: 12, border: "1.5px solid #E1E3D8",
              background: "#fff", color: TD_INK, fontSize: 16, fontWeight: 600, cursor: "pointer",
              fontFamily: "var(--font-cjk)", transition: "border-color .15s" }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "#CDD0C2"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "#E1E3D8"}>取消</button>
          <button onClick={() => { if (skuId.trim()) onClose(); }}
            style={{ flex: 1, height: 48, borderRadius: 12, border: "none",
              background: skuId.trim() ? TD_LIME : "#EDEFE6", color: TD_INK,
              fontSize: 16, fontWeight: 700, cursor: skuId.trim() ? "pointer" : "not-allowed",
              fontFamily: "var(--font-cjk)", opacity: skuId.trim() ? 1 : 0.6,
              boxShadow: skuId.trim() ? "0 6px 18px rgba(207,239,0,0.35)" : "none",
              transition: "background .15s, box-shadow .15s" }}>开始生产</button>
        </div>
      </div>
    </div>
  );
};

// —— 批量生产弹窗 ——
const BatchModal = ({ open, onClose }) => {
  const [strictAudit, setStrictAudit] = React.useState(true);
  const [uploaded, setUploaded] = React.useState(false);
  const [showPreview, setShowPreview] = React.useState(false);
  if (!open) return null;

  const previewCols = ["sku_id", "商品链接", "标题关键词", "风格偏好"];
  return (
    <div onClick={onClose}
      style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.38)",
        display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(4px)" }}>
      <div onClick={e => e.stopPropagation()}
        style={{ width: 580, background: "#fff", borderRadius: 16, padding: "32px 32px 28px",
          boxShadow: "0 24px 64px rgba(20,22,14,0.18)", position: "relative", maxHeight: "85vh", overflowY: "auto" }}>
        {/* 关闭 */}
        <button onClick={onClose}
          style={{ position: "absolute", top: 16, right: 16, width: 28, height: 28, borderRadius: "50%",
            border: "none", background: "transparent", cursor: "pointer", display: "flex",
            alignItems: "center", justifyContent: "center", color: "#7E8273", fontSize: 18 }}
          onMouseEnter={e => e.currentTarget.style.background = "#F2F3EC"}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}>✕</button>
        {/* 标题 */}
        <div style={{ fontSize: 18, fontWeight: 700, color: TD_INK, fontFamily: "var(--font-cjk)", marginBottom: 14 }}>批量生产</div>
        {/* 提示栏 */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px",
          background: "#FBFCF7", borderRadius: 10, border: "1px solid #EDEFE6", marginBottom: 14 }}>
          <span style={{ color: "#7E8273", fontSize: 15 }}></span>
          <span style={{ flex: 1, fontSize: 14, color: "#7E8273", fontFamily: "var(--font-cjk)", lineHeight: 1.5 }}>
            请严格按照模板格式填写并上传，系统将自动校验
          </span>
          <button style={{ padding: "3px 10px", borderRadius: 6, border: "none", fontSize: 12,
            background: "rgba(37,99,235,0.10)", color: "#2563eb", cursor: "pointer", fontFamily: "var(--font-cjk)", fontWeight: 600 }}>
            下载模板
          </button>
        </div>
        {/* 格式预览表 */}
        {showPreview && (
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 12, color: "#43473A", fontFamily: "var(--font-cjk)", marginBottom: 6 }}>CSV / Excel 格式预览示例</div>
            <div style={{ border: "1px solid #E1E3D8", borderRadius: 8, overflow: "hidden" }}>
              <div style={{ display: "grid", gridTemplateColumns: `repeat(${previewCols.length}, 1fr)`,
                background: "#FBFCF7", borderBottom: "1px solid #E1E3D8" }}>
                {previewCols.map(c => (
                  <div key={c} style={{ padding: "8px 12px", fontSize: 12, fontWeight: 600, color: "#43473A", fontFamily: "var(--font-cjk)", borderRight: "1px solid #E1E3D8" }}>{c}</div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: `repeat(${previewCols.length}, 1fr)` }}>
                {previewCols.map(c => (
                  <div key={c} style={{ padding: "8px 12px", fontSize: 12, color: "#A9AC9C", fontFamily: "var(--font-cjk)", borderRight: "1px solid #E1E3D8" }}>请填写对应数据</div>
                ))}
              </div>
            </div>
          </div>
        )}
        {/* 上传区域 */}
        {!uploaded ? (
          <div onClick={() => setUploaded(true)}
            style={{ height: 140, borderRadius: 12, border: "1.5px dashed #CDD0C2", background: "#FBFCF7",
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              gap: 6, cursor: "pointer", transition: "border-color .15s, background .15s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#CFEF00"; e.currentTarget.style.background = "rgba(207,239,0,0.04)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#CDD0C2"; e.currentTarget.style.background = "#FBFCF7"; }}>
            <span style={{ fontSize: 30, lineHeight: 1 }}>☁️</span>
            <span style={{ fontSize: 14, color: "#16180F", fontFamily: "var(--font-cjk)" }}>
              将填写好的文件拖拽到此区域或<span style={{ color: "#5F6E00", fontWeight: 600, cursor: "pointer" }}>点击上传</span>
            </span>
            <span style={{ fontSize: 12, color: "#A9AC9C", fontFamily: "var(--font-cjk)" }}>支持 CSV、Excel 格式，严格校验链接有效性。</span>
          </div>
        ) : (
          <div style={{ padding: "14px 16px", borderRadius: 10, border: "1px solid #d1fae5", background: "#f0fdf4", marginBottom: 4 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: "#059669", fontSize: 15 }}>✓</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#059669", fontFamily: "var(--font-cjk)" }}>解析校验完成</span>
              <span style={{ flex: 1 }} />
              <span onClick={() => setUploaded(false)} style={{ fontSize: 12, color: "#2563eb", cursor: "pointer", fontFamily: "var(--font-cjk)" }}>重新上传</span>
            </div>
            <div style={{ fontSize: 12, color: "#43473A", fontFamily: "var(--font-cjk)", marginTop: 6, lineHeight: 1.6 }}>
              共读取到 <b>120</b> 行数据，有效校验通过 <b style={{ color: "#059669" }}>118</b> 行，无效 2 行（系统将自动忽略无效行）。
            </div>

          </div>
        )}
        {/* 预估信息 */}
        {uploaded && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 14 }}>
            {[
              { label: "预估生产时间", value: "≈ 35 分钟", icon: "⏱" },
              { label: "生成图片", value: "472 张", icon: "🖼" },
              { label: "图文笔记", value: "10 套", icon: "📝" },
            ].map(item => (
              <div key={item.label}
                style={{ padding: "14px 16px", borderRadius: 10, border: "1px solid #EDEFE6",
                  background: "#FBFCF7", display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 14 }}>{item.icon}</span>
                  <span style={{ fontSize: 11, color: "#7E8273", fontFamily: "var(--font-cjk)" }}>{item.label}</span>
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#16180F", fontFamily: "var(--font-cjk)" }}>{item.value}</div>
              </div>
            ))}
          </div>
        )}
        {/* 审核模式复选 */}
        <label style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 16, cursor: "pointer" }}>
          <input type="checkbox" checked={strictAudit} onChange={e => setStrictAudit(e.target.checked)}
            style={{ width: 16, height: 16, accentColor: "#CFEF00" }} />
          <span style={{ fontSize: 14, color: "#16180F", fontFamily: "var(--font-cjk)" }}>生成完是否选择专业模式审核</span>
          <span title="专业模式支持复杂审核状态流转（待审、复审、抽检），适配审核团队大规模协作。"
            style={{ color: "#A9AC9C", fontSize: 14, cursor: "help" }}>ⓘ</span>
        </label>
        {/* 底部按钮 */}
        <div style={{ display: "flex", gap: 14, marginTop: 22 }}>
          <button onClick={onClose}
            style={{ flex: 1, height: 48, borderRadius: 12, border: "1.5px solid #E1E3D8",
              background: "#fff", color: TD_INK, fontSize: 16, fontWeight: 600, cursor: "pointer",
              fontFamily: "var(--font-cjk)", transition: "border-color .15s" }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "#CDD0C2"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "#E1E3D8"}>取消</button>
          <button onClick={() => { if (uploaded) onClose(); }}
            style={{ flex: 1, height: 48, borderRadius: 12, border: "none",
              background: uploaded ? TD_LIME : "#EDEFE6", color: TD_INK,
              fontSize: 16, fontWeight: 700, cursor: uploaded ? "pointer" : "not-allowed",
              fontFamily: "var(--font-cjk)", opacity: uploaded ? 1 : 0.6,
              boxShadow: uploaded ? "0 6px 18px rgba(207,239,0,0.35)" : "none",
              transition: "background .15s, box-shadow .15s" }}>开始生产</button>
        </div>
      </div>
    </div>
  );
};

// —— CTA 按钮组 ——
const DetailCTA = ({ onEdit }) => {
  const [skuOpen, setSkuOpen] = React.useState(false);
  const [batchOpen, setBatchOpen] = React.useState(false);
  return (
  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <button onClick={() => setSkuOpen(true)}
      style={{ height: 50, borderRadius: 12, border: "none", background: TD_LIME,
      color: TD_INK, fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font-cjk)",
      boxShadow: "0 8px 24px rgba(207,239,0,0.4)" }}>试试效果</button>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
      {["批量生产", "编辑模版"].map(t => (
        <button key={t} onClick={t === "编辑模版" ? onEdit : t === "批量生产" ? () => setBatchOpen(true) : undefined}
          style={{ height: 46, borderRadius: 12, border: "1.5px solid #E1E3D8",
          background: "#fff", color: "#16180F", fontSize: 15, fontWeight: 600, cursor: "pointer",
          fontFamily: "var(--font-cjk)", transition: "border-color .15s" }}
          onMouseEnter={e => e.currentTarget.style.borderColor = "#CDD0C2"}
          onMouseLeave={e => e.currentTarget.style.borderColor = "#E1E3D8"}>{t}</button>
      ))}
    </div>
    <SkuModal open={skuOpen} onClose={() => setSkuOpen(false)} />
    <BatchModal open={batchOpen} onClose={() => setBatchOpen(false)} />
  </div>
  );
};

// —— 左侧：图文笔记预览 ——
const NotePreview = ({ work }) => {
  const cover = work.img || "feed/1.jpg";
  const frames = ["feed/1.jpg", "feed/2.jpg", "feed/3.jpg", "feed/4.jpg", "feed/5.jpg", "feed/9.jpg", "feed/10.jpg", "feed/11.jpg", "feed/12.jpg"];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <div style={{ width: 320, background: "#fff", borderRadius: 14, overflow: "hidden",
                    boxShadow: "0 8px 28px rgba(20,22,14,0.08)" }}>
        {/* 头部 */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px" }}>
          <IconChevronRight size={16} style={{ transform: "rotate(180deg)", color: "#16180F" }} />
          <Avatar name="DaChu" size={28} />
          <span style={{ fontSize: 13, fontWeight: 700, color: "#16180F", fontFamily: "var(--font-cjk)" }}>DaChu</span>
          <span style={{ flex: 1 }} />
          <span style={{ fontSize: 11, fontWeight: 600, color: TD_INK, border: "1.5px solid " + TD_INK,
                         borderRadius: 999, padding: "2px 12px", fontFamily: "var(--font-cjk)" }}>关注</span>
          <IconBookmark size={16} style={{ color: "#16180F" }} />
        </div>
        {/* 图 */}
        <div style={{ position: "relative", width: "100%", aspectRatio: "3/4", background: "#EDEFE6" }}>
          <img src={cover} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          <span style={{ position: "absolute", top: 8, right: 8, fontSize: 10, color: "#fff",
            background: "rgba(0,0,0,0.4)", borderRadius: 999, padding: "1px 8px" }}>1/9</span>
        </div>
        {/* 文案 */}
        <div style={{ padding: "12px 14px 0" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#16180F", fontFamily: "var(--font-cjk)", marginBottom: 4 }}>
            今年手机产品多巴胺配色成主流🌈
          </div>
          <div style={{ fontSize: 12, color: "#43473A", fontFamily: "var(--font-cjk)", lineHeight: 1.6 }}>
            今年的手机市场，影像方面出了超轻薄的主题外配色也渐渐的多了起来，为了争取更多的女性，配色不再是那些单一的黑白灰红了。
          </div>
        </div>
        {/* 评论栏 */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 14px 10px" }}>
          <div style={{ flex: 1, height: 28, background: "#F6F7F1", borderRadius: 999, display: "flex",
            alignItems: "center", gap: 5, padding: "0 10px", color: "#7E8273", fontSize: 11 }}>
            <IconImage size={12} /> 说点什...
          </div>
          <span style={{ display: "flex", alignItems: "center", gap: 3, color: "#43473A", fontSize: 11 }}><IconHeart size={14} /> 30.2万</span>
          <span style={{ display: "flex", alignItems: "center", gap: 3, color: "#43473A", fontSize: 11 }}><IconMore size={14} /> 251</span>
          <span style={{ display: "flex", alignItems: "center", gap: 3, color: "#43473A", fontSize: 11 }}><IconBookmark size={14} /> 1456</span>
        </div>
      </div>
      {/* 缩略图条 */}
      <div style={{ display: "flex", gap: 6, width: 320, overflowX: "auto", scrollbarWidth: "none" }}>
        {frames.map((f, i) => (
          <div key={i} style={{ width: 40, height: 52, borderRadius: 6, overflow: "hidden", flexShrink: 0,
            border: i === 0 ? "2px solid " + TD_LIME : "2px solid transparent", cursor: "pointer" }}>
            <img src={f} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
        ))}
      </div>
    </div>
  );
};

// —— 左侧：竖屏视频预览 ——
const VideoPreview = ({ work }) => {
  const cover = work.img || "feed/3.jpg";
  return (
    <div style={{ position: "relative", width: 372, aspectRatio: "9/16", borderRadius: 24,
                  overflow: "hidden", background: TD_INK, boxShadow: "0 16px 48px rgba(20,22,14,0.22)" }}>
      <img src={cover} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: 0.92 }} />
      {/* 右侧操作栏 */}
      <div style={{ position: "absolute", right: 12, bottom: 96, display: "flex", flexDirection: "column",
                    alignItems: "center", gap: 18, color: "#fff" }}>
        <div style={{ position: "relative" }}>
          <Avatar name="灵小创" size={44} />
          <span style={{ position: "absolute", bottom: -7, left: "50%", transform: "translateX(-50%)",
            width: 18, height: 18, borderRadius: "50%", background: TD_LIME, color: TD_INK,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700 }}>+</span>
        </div>
        {[["♥", "34.5万"], ["💬", "3.0万"], ["★", "2345"], ["↗", "299"]].map(([ic, n], i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
            <span style={{ fontSize: 26, lineHeight: 1 }}>{ic}</span>
            <span style={{ fontSize: 12 }}>{n}</span>
          </div>
        ))}
      </div>
      {/* 作者 + 评论栏 */}
      <div style={{ position: "absolute", left: 16, right: 16, bottom: 56, color: "#fff" }}>
        <div style={{ fontSize: 15, fontWeight: 700, fontFamily: "var(--font-cjk)" }}>@灵小创</div>
      </div>
      <div style={{ position: "absolute", left: 16, right: 16, bottom: 14, height: 34,
        border: "1px solid rgba(255,255,255,0.4)", borderRadius: 999, display: "flex", alignItems: "center",
        padding: "0 14px", color: "rgba(255,255,255,0.7)", fontSize: 12.5, fontFamily: "var(--font-cjk)" }}>
        善语评论，文明发言
      </div>
    </div>
  );
};

// —— 右侧：达人人设面板 ——
const DarenPanel = () => (
  <>
    <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
      <Avatar name="DaChu" size={48} />
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 20, fontWeight: 700, color: "#16180F", fontFamily: "var(--font-cjk)" }}>DaChu</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: TD_INK, background: TD_LIME,
            borderRadius: 999, padding: "1px 9px", fontFamily: "var(--font-cjk)" }}>达人</span>
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 6, fontSize: 13, color: "#5E6253", fontFamily: "var(--font-cjk)" }}>
          <span>📈 提转化 30%</span><span>👤 使用 95w次</span>
        </div>
      </div>
      <MiniQR />
    </div>
    <Section title="达人人设：">
      <p style={{ margin: 0, fontSize: 14, color: "#43473A", lineHeight: 1.7, fontFamily: "var(--font-cjk)" }}>
        Max Lyn 是 Z 世代最爱的潮流博主，风格多变，充满活力。擅长街头潮牌、时尚穿搭，粉丝粘性极高。
      </p>
    </Section>
    <Section title="带货品类："><CategoryTags /></Section>
    <Section title="相似笔记："><SimilarGrid /></Section>
  </>
);

// —— 右侧：模板介绍面板 ——
const TemplatePanel = ({ video }) => (
  <>
    <div style={{ fontSize: 20, fontWeight: 700, color: "#16180F", fontFamily: "var(--font-cjk)" }}>
      宝丽来撕拉片摄影{video ? "视频" : "图文"}模版
    </div>
    <Section title="模版ID：">
      <p style={{ margin: 0, fontSize: 14, color: "#43473A", fontFamily: "var(--font-cjk)" }}>TPL-00120</p>
    </Section>
    <Section title="模版介绍：">
      <p style={{ margin: 0, fontSize: 14, color: "#43473A", lineHeight: 1.7, fontFamily: "var(--font-cjk)" }}>
        该模板主要针对于潮牌服饰与时尚新品精心打造，整体风格潮流前卫、视觉表现力强，能够充分凸显服饰的设计细节、质感与潮流属性，适配穿搭博主、时尚达人、潮流博主等众多达人账号使用，不管是新品首发、穿搭展示还是潮流趋势分享，都能快速抓住用户注意力，提升内容质感与传播效果。
      </p>
    </Section>
    <Section title="带货品类："><CategoryTags /></Section>
    <Section title={video ? "相似视频：" : "推荐模版："}><SimilarGrid video={video} /></Section>
  </>
);

const Section = ({ title, children }) => (
  <div style={{ marginTop: 22 }}>
    <div style={{ fontSize: 15, fontWeight: 700, color: "#16180F", fontFamily: "var(--font-cjk)", marginBottom: 12 }}>{title}</div>
    {children}
  </div>
);

// —— 主弹层（居中弹窗，非全屏）——
const TemplateDetailModal = ({ work, onClose, onEdit }) => {
  if (!work) return null;
  const type = work.type || "图文";
  const isVideo = type === "短视频";
  const isDaren = type === "达人";
  return (
    <div onClick={onClose}
      style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.45)",
        display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(6px)" }}>
      <div onClick={e => e.stopPropagation()}
        style={{ display: "flex", width: "min(1060px, 92vw)", maxHeight: "min(720px, 88vh)",
          background: "#fff", borderRadius: 20, overflow: "hidden",
          boxShadow: "0 32px 80px rgba(20,22,14,0.22)", position: "relative" }}>
        <BackArrow onClick={onClose} />
        {/* 左侧预览 */}
        <div style={{ flex: 1, minWidth: 0, background: TD_BG, display: "flex", alignItems: "center",
                      justifyContent: "center", padding: "24px 20px", overflow: "hidden" }}>
          {isVideo ? <VideoPreview work={work} /> : <NotePreview work={work} />}
        </div>
        {/* 右侧信息 */}
        <div style={{ width: 420, flexShrink: 0, borderLeft: "1px solid #E1E3D8", display: "flex",
                      flexDirection: "column", maxHeight: "min(720px, 88vh)" }}>
          <div style={{ flex: 1, overflowY: "auto", padding: "32px 32px 16px" }}>
            {isDaren ? <DarenPanel /> : <TemplatePanel video={isVideo} />}
          </div>
          <div style={{ padding: "12px 32px 24px", borderTop: "1px solid #EDEFE6", background: "#fff" }}>
            <DetailCTA onEdit={onEdit} />
          </div>
        </div>
      </div>
    </div>
  );
};

window.TemplateDetailModal = TemplateDetailModal;
