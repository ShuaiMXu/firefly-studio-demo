/* global React */
// Mock data + 作品占位组件（CSS 画的"假设计图"，比纯灰块更像真作品）

// ============= 侧边栏导航（5 个主入口，参考堆友）=============
const NAV_ITEMS = [
  { key: "home",     label: "首页",     icon: "IconNavHome" },
  { key: "agent",    label: "创作",     icon: "IconNavCreate" },
  { key: "workflow", label: "画布",     icon: "IconNavCanvas" },
  { key: "assets",   label: "资产",     icon: "IconNavAssets" },
  { key: "review",   label: "生产", icon: "IconNavReview" },
];

// Skills 入口已移除
const NAV_BOTTOM = null;

// ============= 顶部 4 大功能入口 =============
// kind 对应 home.jsx 里的 CategoryThumb 示意图
const HERO_CATEGORIES = [
  {
    key: "daren", title: "达人带货", kind: "daren", thumb: "cat/daren.jpg",
    tpls: [
      { title: "直播带货脚本", desc: "节奏紧凑，高转化话术" },
      { title: "短视频带货分镜", desc: "种草到下单，一镜到底" },
      { title: "达人种草文案", desc: "真实测评感，自然安利" },
    ],
  },
  {
    key: "note", title: "图文笔记创作", kind: "note", thumb: "cat/note2.jpg",
    tpls: [
      { title: "小红书爆款笔记", desc: "高互动封面 + 卡点文案" },
      { title: "好物测评图文", desc: "卖点清晰，图文并茂" },
      { title: "探店打卡笔记", desc: "氛围感排版，强种草" },
    ],
  },
  {
    key: "ec", title: "电商营销", kind: "ec", thumb: "cat/ec.jpg",
    tpls: [
      { title: "618 大促主图", desc: "高点击转化，促销氛围拉满" },
      { title: "商品详情页", desc: "卖点清晰，转化导向" },
      { title: "直播间背景图", desc: "氛围感强，助力促单" },
    ],
  },
  {
    key: "poster", title: "视频创作", kind: "poster", thumb: "cat/poster.jpg",
    tpls: [
      { title: "产品展示视频", desc: "多机位运镜，质感拉满" },
      { title: "口播讲解视频", desc: "数字人上镜，口型同步" },
      { title: "动态封面视频", desc: "卡点节奏，一键生成" },
    ],
  },
];

// ============= 顶部 tab + 子品类 =============
const TOP_TABS = ["发现", "运动户外", "女装服饰", "家具家电"];
const SUB_TAGS = ["全部", "图文笔记", "视频笔记", "通用"];
const SUB_TAGS_OLD = [
  "全部", "电商营销", "创意建筑", "热点节日", "视频生成", "时令节气",
  "ICON&LOGO", "字体设计", "IP设计", "文旅传传", "创意人物", "艺术风格", "商务科技",
];

// ============= Skills 节点广场分类 =============
const SKILL_CATEGORIES = [
  { key: "all",    label: "全部", count: 248 },
  { key: "img",    label: "图像", count: 86 },
  { key: "video",  label: "视频", count: 32 },
  { key: "text",   label: "文本", count: 41 },
  { key: "3d",     label: "3D",  count: 18 },
  { key: "audio",  label: "音频", count: 14 },
  { key: "tool",   label: "工具", count: 57 },
];

// Skills（原子能力节点）—— 每个 Skill 是一个 ComfyUI 风格的节点
const SKILLS = [
  { id:1, img: "feed/1.jpg", type: "图文", cat: "img",   name: "文生图 · Flux Pro",      desc: "高质量文本到图像生成，1024px",      io: ["text→image"], color: "#a468ff", uses: "12.4k" },
  { id:2, img: "feed/2.jpg", type: "通用", cat: "img",   name: "智能抠图",                desc: "一键去除背景，发丝级精细度",          io: ["image→mask"], color: "#22c55e", uses: "8.7k" },
  { id:3, img: "feed/3.jpg", type: "短视频", cat: "img",   name: "局部重绘",                desc: "基于蒙版的局部修改",                 io: ["image+mask→image"], color: "#0ea5e9", uses: "5.2k" },
  { id:4, img: "feed/4.jpg", type: "图文", cat: "img",   name: "高清放大",                desc: "4x 无损放大，细节增强",              io: ["image→image"], color: "#f59e0b", uses: "9.1k" },
  { id:5, img: "feed/5.jpg", type: "通用", cat: "video", name: "图生视频 · Kling",         desc: "首帧 + Prompt 生成 5s 视频",         io: ["image→video"], color: "#ec4899", uses: "3.6k" },
  { id:6, img: "feed/9.jpg", type: "短视频", cat: "video", name: "数字人对口型",             desc: "音频驱动的人物面部动画",              io: ["video+audio→video"], color: "#8b5cf6", uses: "1.8k" },
  { id:7, img: "feed/10.jpg", type: "图文", cat: "text",  name: "文案润色 · GPT",           desc: "营销文案生成 + 多版本",               io: ["text→text"], color: "#06b6d4", uses: "15.2k" },
  { id:8, img: "feed/11.jpg", type: "通用", cat: "text",  name: "标题生成",                 desc: "电商商品 / 海报标题",                io: ["text→text"], color: "#10b981", uses: "6.4k" },
  { id:9, img: "feed/12.jpg", type: "短视频", cat: "3d",    name: "图生 3D 模型",             desc: "单图生成可旋转的 3D 资产",            io: ["image→3d"], color: "#f97316", uses: "920" },
  { id:10, img: "feed/13.jpg", type: "图文", cat: "audio", name: "TTS 语音合成",             desc: "100+ 音色，多情感",                 io: ["text→audio"], color: "#3b82f6", uses: "4.3k" },
  { id:11, img: "feed/1.jpg", type: "通用", cat: "tool",  name: "色彩提取",                 desc: "从图像提取主色调色板",                io: ["image→palette"], color: "#ef4444", uses: "2.1k" },
  { id:12, img: "feed/2.jpg", type: "短视频", cat: "tool",  name: "字体识别",                 desc: "识别图像中的字体名称",                io: ["image→text"], color: "#6366f1", uses: "1.5k" },
];

// ============= 作品瀑布流数据 =============
// cat = 商品品类（顶部 tab 筛选）；type = 内容类型（子标签筛选 + 右上角标签）
const FEED_CATS = [
  { cat: "运动户外", start: 101 },
  { cat: "女装服饰", start: 201 },
  { cat: "家具家电", start: 301 },
];
const FEED_TYPES = ["图文笔记", "通用", "视频笔记", "图文笔记", "通用", "图文笔记", "视频笔记", "通用", "图文笔记", "视频笔记"];
// 精选好图（置顶展示）—— 按品类分组
const FEED_NICE = {
  "运动户外": ["s1.jpg","s2.jpg","s3.jpg","s4.jpg","s5.jpg","s6.jpg","s7.jpg"],
  "女装服饰": ["w1.jpg","w2.jpg","w3.jpg","w4.jpg","w5.jpg","w6.jpg","w7.jpg","w8.jpg","w9.jpg","w10.jpg"],
  "家具家电": ["h1.jpg","h2.jpg","h3.jpg","h4.jpg","h5.jpg"],
};
// 风格标签池（按品类）—— 卡片左下角展示，最多 2 个
const FEED_STYLES = {
  "运动户外": ["户外实拍", "元气活力", "运动机能", "山系风"],
  "女装服饰": ["法式简约", "街拍风", "复古胶片", "轻熟通勤"],
  "家具家电": ["奶油风", "日式原木", "极简黑白", "侘寂风"],
};
const _niceByCat = FEED_CATS.map(({ cat, start }) =>
  (FEED_NICE[cat] || []).map((f, i) => ({
    id: 9000 + start + i,
    img: `home-feed-min/${f}`,
    cat,
    styleTags: (p => [p[i % p.length], p[(i + 1) % p.length]])(FEED_STYLES[cat] || []).filter(Boolean),
    type: FEED_TYPES[(i * 2 + 1) % FEED_TYPES.length],
    oneClick: (start + i) % 3 !== 0, // 约 2/3 的卡片带「一键同款」，其余仅「查看模版」
    title: `${cat} · 精选灵感 ${String(i + 1).padStart(2, "0")}`,
  }))
);
// 交错工具
const _interleave = (groups) => {
  const out = [];
  const maxLen = Math.max(0, ...groups.map(a => a.length));
  for (let i = 0; i < maxLen; i++) for (const g of groups) if (g[i]) out.push(g[i]);
  return out;
};
// 重复铺排精选好图，构成近似「无限」的美观 feed（展示用）
const _niceFlat = _interleave(_niceByCat);
const FEED_REPEAT = 14;
// 先生成全部副本
const _pool = [];
for (let r = 0; r < FEED_REPEAT; r++) {
  for (const w of _niceFlat) {
    _pool.push({ ...w, id: w.id + r * 1000, type: FEED_TYPES[(w.id + r) % FEED_TYPES.length] });
  }
}
// 打散：贪心排布，保证同一张图至少间隔 GAP 张，避免重复图扎堆
const WORKS = (() => {
  let seed = 20260605;
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  const GAP = 7;
  const remaining = _pool.slice();
  const out = [];
  while (remaining.length) {
    const recent = out.slice(-GAP).map(w => w.img);
    // 候选：最近 GAP 张里没出现过的图
    let idxs = remaining.map((w, i) => i).filter(i => !recent.includes(remaining[i].img));
    if (!idxs.length) idxs = remaining.map((_, i) => i); // 兜底
    const pick = idxs[Math.floor(rnd() * idxs.length)];
    out.push(remaining[pick]);
    remaining.splice(pick, 1);
  }
  return out;
})();

const WORK_AUTHORS = ["小白设计", "Mona-AI", "夜行设计师", "拓野工作室", "三木", "Luna.D", "白噪音", "PixelPanda"];

// ============= 作品占位艺术（PlaceholderArt）=============
// 用 CSS + 简单 SVG 模拟真实作品，避免外链
const PlaceholderArt = ({ work }) => {
  const { kind, title, subtitle, grad, accent, tag } = work;

  // —— 真实图片占位（后续用模板封面替换）——
  if (work.img) {
    return (
      <img src={work.img} alt={title || ""} loading="lazy"
           style={{ display: "block", width: "100%", height: "auto" }} />
    );
  }

  // —— 字体海报类（标题占主导）——
  if (kind === "typo" || kind === "city-cn" || kind === "city-mod" || kind === "city-bg" || kind === "yangtze") {
    return (
      <div style={{ position: "absolute", inset: 0, background: grad, color: "#fff",
                    display: "flex", flexDirection: "column", justifyContent: "space-between",
                    padding: "20px 22px", overflow: "hidden" }}>
        <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: 2 }}>EAST · 2025</div>
        <div style={{ fontSize: 56, fontWeight: 900, lineHeight: 0.95, letterSpacing: -1,
                      textShadow: "0 4px 24px rgba(0,0,0,0.3)", marginBottom: 8 }}>
          {title}
        </div>
        {subtitle && <div style={{ fontSize: 14, opacity: 0.85, marginTop: -4 }}>{subtitle}</div>}
        <div style={{ fontSize: 10, opacity: 0.55, letterSpacing: 1 }}>MADE WITH LYNCRA · AI</div>
      </div>
    );
  }

  // —— 古韵 / 膝王阁 类型 ——
  if (kind === "tengwang") {
    return (
      <div style={{ position: "absolute", inset: 0, background: grad, color: "#fff",
                    display: "flex", flexDirection: "column", justifyContent: "flex-end",
                    padding: "24px 22px", overflow: "hidden" }}>
        {/* 中文大字 */}
        <div style={{ position: "absolute", top: 30, left: 22, fontSize: 64, fontWeight: 900,
                      writingMode: "vertical-rl", color: "#ffd060", letterSpacing: 8 }}>膝王阁</div>
        <div style={{ position: "absolute", top: 60, right: 22, fontSize: 24, fontWeight: 700,
                      color: "#ff8a4d" }}>2050<br/>NEW · ERA</div>
        {/* 山形 */}
        <svg viewBox="0 0 200 120" style={{ position: "absolute", bottom: 0, left: 0, width: "100%" }}>
          <path d="M0,120 L0,80 L40,40 L80,70 L120,30 L160,60 L200,20 L200,120 Z" fill="#0a0418" opacity="0.9" />
          <path d="M0,120 L0,90 L30,70 L60,85 L100,60 L140,75 L180,50 L200,65 L200,120 Z" fill="#3a1a4a" opacity="0.7" />
        </svg>
        <div style={{ position: "relative", fontSize: 11, opacity: 0.7, letterSpacing: 1 }}>CYBER EAST</div>
      </div>
    );
  }

  // —— 夏季冰品类 ——
  if (kind === "summer") {
    return (
      <div style={{ position: "absolute", inset: 0, background: grad,
                    display: "flex", flexDirection: "column", padding: "20px 22px", overflow: "hidden" }}>
        <div style={{ fontSize: 32, fontWeight: 900, color: "#fff",
                      textShadow: "2px 3px 0 #ff9a4d", lineHeight: 1, letterSpacing: 1 }}>
          chill<br/>甜品一夏
        </div>
        <div style={{ fontSize: 11, color: "#fff", opacity: 0.9, marginTop: 6, fontStyle: "italic" }}>
          Sweet Treats Market
        </div>
        {/* 棒冰 */}
        <div style={{ position: "absolute", bottom: 12, right: 18, display: "flex", gap: 8 }}>
          {["#ff8aaf", "#ffd66a", "#88e0c8", "#a8b8ff"].map((c, i) => (
            <div key={i} style={{ width: 18, height: 56, borderRadius: "9px 9px 6px 6px",
                                  background: c, border: "2px solid #fff",
                                  transform: `rotate(${(i-1.5)*6}deg)` }} />
          ))}
        </div>
        <div style={{ position: "absolute", top: 24, right: 24, width: 36, height: 36, borderRadius: "50%",
                      background: "#fff7c2", opacity: 0.85 }} />
      </div>
    );
  }

  // —— 儿童手绘类 ——
  if (kind === "kids") {
    return (
      <div style={{ position: "absolute", inset: 0, background: grad, padding: "20px 22px", overflow: "hidden" }}>
        <div style={{ fontSize: 38, fontWeight: 900, color: "#fff", lineHeight: 1,
                      textShadow: "2px 3px 0 #ff8a4d" }}>儿童<br/>快乐</div>
        <div style={{ fontSize: 10, color: "#fff", opacity: 0.85, marginTop: 6 }}>HAPPY KIDS DAY</div>
        {/* 太阳 */}
        <div style={{ position: "absolute", top: 16, right: 18, width: 40, height: 40, borderRadius: "50%",
                      background: "#fff066", boxShadow: "0 0 0 6px #fff7c2" }} />
        {/* 云朵 */}
        <div style={{ position: "absolute", top: 60, right: 30, width: 60, height: 18, borderRadius: 999,
                      background: "#fff", opacity: 0.7 }} />
        {/* 草地小屋 */}
        <svg viewBox="0 0 200 90" style={{ position: "absolute", bottom: 0, left: 0, width: "100%" }}>
          <path d="M0,90 Q50,60 100,75 T200,65 L200,90 Z" fill="#3aa050" />
          <rect x="120" y="50" width="34" height="28" fill="#fff" />
          <path d="M118,52 L137,32 L156,52 Z" fill="#ff6a6a" />
          <rect x="132" y="62" width="10" height="16" fill="#7a4a2a" />
          <circle cx="60" cy="68" r="3" fill="#ff8aaf" />
          <circle cx="80" cy="72" r="3" fill="#fff066" />
          <circle cx="180" cy="60" r="3" fill="#a868ff" />
        </svg>
      </div>
    );
  }

  // —— 雪山姑娘 ——
  if (kind === "tibet") {
    return (
      <div style={{ position: "absolute", inset: 0, background: grad, overflow: "hidden" }}>
        {/* 雪山 */}
        <svg viewBox="0 0 200 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <path d="M0,140 L40,90 L70,110 L110,60 L150,95 L200,75 L200,200 L0,200 Z" fill="#fff" opacity="0.85" />
          <path d="M0,160 L30,130 L60,145 L100,110 L140,135 L180,115 L200,125 L200,200 L0,200 Z" fill="#8a78aa" opacity="0.6" />
          <path d="M0,180 Q50,160 100,170 T200,165 L200,200 L0,200 Z" fill="#4a7a3a" />
        </svg>
        {/* 人 */}
        <div style={{ position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)" }}>
          <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#3a2a1a", margin: "0 auto" }} />
          <div style={{ width: 26, height: 50, background: "#3a7a3a", marginTop: 2, borderRadius: "8px 8px 4px 4px" }} />
        </div>
        {/* 鸟 */}
        <div style={{ position: "absolute", top: 30, left: 24, fontSize: 16, color: "#3a2a4a" }}>✦</div>
      </div>
    );
  }

  // —— 长江索道 ——
  if (kind === "yangtze") {
    return (
      <div style={{ position: "absolute", inset: 0, background: grad,
                    padding: "24px 22px", color: "#fff", overflow: "hidden" }}>
        <div style={{ fontSize: 28, fontWeight: 900, lineHeight: 1, letterSpacing: -0.5 }}>
          CHONGQING<br/>YANGTZE RIVER<br/>CABLE CAR
        </div>
        {/* 索道线 */}
        <svg viewBox="0 0 200 100" style={{ position: "absolute", bottom: 10, left: 0, width: "100%" }}>
          <path d="M0,30 L200,80" stroke="#fff" strokeWidth="1" opacity="0.5" />
          <rect x="80" y="38" width="36" height="18" rx="3" fill="#ffaa6a" />
          <rect x="84" y="42" width="6" height="6" fill="#3a2a4a" />
          <rect x="106" y="42" width="6" height="6" fill="#3a2a4a" />
        </svg>
      </div>
    );
  }

  // —— 伊犁 ——
  if (kind === "yili") {
    return (
      <div style={{ position: "absolute", inset: 0, background: grad,
                    padding: "20px 22px", overflow: "hidden" }}>
        <div style={{ fontSize: 26, fontWeight: 800, fontStyle: "italic",
                      color: "#3a2a1a", letterSpacing: -0.5 }}>Yili, Xinjiang</div>
        <div style={{ fontSize: 10, color: "#5a3a2a", marginTop: 8, letterSpacing: 1 }}>
          薰衣草·从七月到八月的紫色海洋
        </div>
        {/* 越野车 */}
        <svg viewBox="0 0 200 100" style={{ position: "absolute", bottom: 18, right: 12, width: 120 }}>
          <rect x="20" y="40" width="120" height="30" rx="6" fill="#3a2a1a" />
          <rect x="40" y="22" width="80" height="22" rx="6" fill="#5a4a3a" />
          <circle cx="45" cy="75" r="11" fill="#1a0a0a" />
          <circle cx="125" cy="75" r="11" fill="#1a0a0a" />
        </svg>
        {/* 山 */}
        <svg viewBox="0 0 200 80" style={{ position: "absolute", top: 60, left: 0, width: "100%", opacity: 0.5 }}>
          <path d="M0,60 L50,30 L100,50 L150,25 L200,45 L200,80 L0,80 Z" fill="#8a6848" />
        </svg>
      </div>
    );
  }

  // —— 人像 ——
  if (kind === "portrait") {
    return (
      <div style={{ position: "absolute", inset: 0, background: grad, overflow: "hidden" }}>
        {/* 渐变背景层 */}
        <div style={{ position: "absolute", inset: 0,
                      background: "radial-gradient(circle at 50% 30%, #c8a878 0%, transparent 60%)" }} />
        {/* 头像形 */}
        <div style={{ position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)",
                      width: "60%", aspectRatio: "1", borderRadius: "50%",
                      background: "linear-gradient(180deg,#3a2a1a,#1a0f0a)" }} />
        {/* 脸部高光 */}
        <div style={{ position: "absolute", top: "30%", left: "45%",
                      width: "30%", aspectRatio: "0.7", borderRadius: "50%",
                      background: "linear-gradient(180deg,#e8c8a8,#a87a5a)", opacity: 0.9 }} />
        {/* 服装 */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "30%",
                      background: "linear-gradient(180deg,transparent,#1a0f08)" }} />
      </div>
    );
  }

  // —— 运动员/赛事 ——
  if (kind === "athlete") {
    return (
      <div style={{ position: "absolute", inset: 0, background: grad, padding: "20px", overflow: "hidden" }}>
        <div style={{ fontSize: 11, color: "#fff", opacity: 0.7, letterSpacing: 2 }}>FOX SPORTS</div>
        {/* 人物剪影 */}
        <svg viewBox="0 0 200 200" style={{ position: "absolute", bottom: 0, right: 0, width: "70%" }}>
          <circle cx="100" cy="60" r="22" fill="#e8c8a8" />
          <path d="M70,180 Q70,100 100,90 Q130,100 130,180 Z" fill="#ce2a3a" />
        </svg>
        <div style={{ position: "absolute", bottom: 16, left: 16, color: "#fff", fontSize: 22,
                      fontWeight: 900, lineHeight: 1 }}>胜负<br/>之间</div>
      </div>
    );
  }

  // —— 零食 ——
  if (kind === "snack") {
    return (
      <div style={{ position: "absolute", inset: 0, background: grad, padding: "18px 22px", overflow: "hidden" }}>
        <div style={{ fontSize: 24, fontWeight: 900, color: "#3a1a0a", lineHeight: 1 }}>
          下午三点<br/>能量补给
        </div>
        <div style={{ fontSize: 10, color: "#6a3a0a", marginTop: 6 }}>3:00PM · 来点儿好的</div>
        <div style={{ position: "absolute", bottom: 14, left: 14, padding: "4px 10px",
                      background: "#3a1a0a", color: "#ffd66a", borderRadius: 8,
                      fontSize: 22, fontWeight: 900 }}>DESK<br/>CRUNCH</div>
        <div style={{ position: "absolute", bottom: 18, right: 14, width: 36, height: 50,
                      background: "#fff", borderRadius: 4, padding: 4, fontSize: 9,
                      color: "#3a1a0a", textAlign: "center", fontWeight: 700 }}>
          100%<br/>NATURAL
        </div>
      </div>
    );
  }

  // —— AI 设计部 / Agent 萌团 ——
  if (kind === "agent-pose") {
    return (
      <div style={{ position: "absolute", inset: 0, background: grad,
                    padding: "20px 22px", overflow: "hidden", display: "flex",
                    flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ fontSize: 22, fontWeight: 900, color: "#3a2a0a", lineHeight: 1.1 }}>
          你的<br/>AI设计部来了
        </div>
        <div style={{ fontSize: 11, color: "#6a4a0a" }}>快来试试你的设计好队友吧</div>
        {/* 三个萌虫排队 */}
        <div style={{ position: "absolute", bottom: 14, right: 12, display: "flex", gap: 4 }}>
          {[1,2,3].map(i => (
            <div key={i} style={{ width: 28, height: 32, background: "#1a0a26", borderRadius: "14px 14px 10px 10px",
                                  position: "relative" }}>
              <div style={{ position: "absolute", top: 6, left: 6, width: 5, height: 6, borderRadius: "50%", background: "#fff" }} />
              <div style={{ position: "absolute", top: 6, right: 6, width: 5, height: 6, borderRadius: "50%", background: "#fff" }} />
              <div style={{ position: "absolute", bottom: -6, left: 6, width: 16, height: 8, borderRadius: "50%", background: "#ffd066" }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // —— Skill 招募活动 banner（深色）——
  if (kind === "skill-banner") {
    return (
      <div style={{ position: "absolute", inset: 0, background: grad,
                    padding: "20px 22px", color: "#fff", overflow: "hidden" }}>
        <div style={{ fontSize: 10, opacity: 0.7, letterSpacing: 2, marginBottom: 8 }}>2025 创作者计划</div>
        <div style={{ fontSize: 13, opacity: 0.85, lineHeight: 1.4 }}>
          10年品牌直觉<br/>IP 叙事哲学<br/>Logo 美学<br/>电商实战经验
        </div>
        <div style={{ fontSize: 16, fontWeight: 800, marginTop: 14, color: "#ffd066" }}>
          MindMarket·把大厂设计经验<br/>变为你的 Skill 技能
        </div>
        {/* 人物头像 */}
        <div style={{ position: "absolute", top: 16, right: 14, display: "flex", gap: -4 }}>
          {["#ff8aaf","#88e0c8","#ffd066","#a8b8ff","#ff9a4d","#c2a8ff"].map((c, i) => (
            <div key={i} style={{ width: 26, height: 26, borderRadius: "50%", background: c,
                                  border: "2px solid #1a1240", marginLeft: i ? -8 : 0 }} />
          ))}
        </div>
        <div style={{ position: "absolute", bottom: 16, left: 22,
                      padding: "6px 14px", background: "#fff", color: "#3a2570",
                      borderRadius: 999, fontSize: 11, fontWeight: 700 }}>查看活动 →</div>
      </div>
    );
  }

  // —— IP 形象 ——
  if (kind === "ipchar") {
    return (
      <div style={{ position: "absolute", inset: 0, background: grad, overflow: "hidden", padding: "18px" }}>
        <div style={{ fontSize: 11, color: "#3a1a0a", opacity: 0.7 }}>原创 IP · 小狐狸</div>
        {/* 狐狸 */}
        <svg viewBox="0 0 200 200" style={{ position: "absolute", bottom: 10, left: "50%", transform: "translateX(-50%)", width: "70%" }}>
          <path d="M100,170 Q60,170 50,130 Q40,90 60,70 L80,90 L100,75 L120,90 L140,70 Q160,90 150,130 Q140,170 100,170 Z" fill="#ff8a3a" />
          <path d="M60,80 L72,98 L80,90 Z" fill="#3a1a0a" />
          <path d="M140,80 L128,98 L120,90 Z" fill="#3a1a0a" />
          <circle cx="82" cy="120" r="5" fill="#1a0a0a" />
          <circle cx="118" cy="120" r="5" fill="#1a0a0a" />
          <ellipse cx="100" cy="140" rx="6" ry="4" fill="#1a0a0a" />
        </svg>
      </div>
    );
  }

  // —— Logo 设计 ——
  if (kind === "logo") {
    return (
      <div style={{ position: "absolute", inset: 0, background: grad, overflow: "hidden",
                    display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 1 }}>
        {[
          { bg: "#1a1a1a", txt: "M", color: "#fff" },
          { bg: "#fff", txt: "◯Δ", color: "#1a1a1a" },
          { bg: "#ff6a4d", txt: "▲", color: "#fff" },
          { bg: "#f0f0f0", txt: "✧", color: "#1a1a1a" },
        ].map((c, i) => (
          <div key={i} style={{ background: c.bg, display: "flex", alignItems: "center",
                                justifyContent: "center", color: c.color, fontSize: 32, fontWeight: 900 }}>
            {c.txt}
          </div>
        ))}
      </div>
    );
  }

  // —— 科技感 ——
  if (kind === "tech") {
    return (
      <div style={{ position: "absolute", inset: 0, background: grad, padding: "20px", color: "#fff", overflow: "hidden" }}>
        <div style={{ fontSize: 11, opacity: 0.65, letterSpacing: 2 }}>TECH · 2025</div>
        <div style={{ fontSize: 24, fontWeight: 900, marginTop: 8, lineHeight: 1, letterSpacing: -0.5 }}>
          数据·未来
        </div>
        {/* 网格 */}
        <svg viewBox="0 0 200 200" style={{ position: "absolute", inset: 0, opacity: 0.4, width: "100%", height: "100%" }}>
          {[...Array(8)].map((_, i) => (
            <line key={"h"+i} x1="0" y1={i*30} x2="200" y2={i*30} stroke="#a8b8ff" strokeWidth="0.3" />
          ))}
          {[...Array(8)].map((_, i) => (
            <line key={"v"+i} x1={i*30} y1="0" x2={i*30} y2="200" stroke="#a8b8ff" strokeWidth="0.3" />
          ))}
          <circle cx="100" cy="120" r="40" fill="none" stroke="#a8d8ff" strokeWidth="1" />
          <circle cx="100" cy="120" r="60" fill="none" stroke="#a8d8ff" strokeWidth="0.5" opacity="0.5" />
        </svg>
      </div>
    );
  }

  // 默认
  return (
    <div style={{ position: "absolute", inset: 0, background: grad, padding: "20px",
                  color: "#fff", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
      <div style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.2 }}>{title}</div>
    </div>
  );
};

// ============= 用户头像（CSS）=============
const Avatar = ({ name, size = 28, color }) => {
  return (
    <img src="assets/avatar.svg?v=6" alt={name || "用户"}
         style={{ width: size, height: size, borderRadius: "50%", objectFit: "cover",
                  flexShrink: 0, display: "block" }} />
  );
};

Object.assign(window, {
  NAV_ITEMS, NAV_BOTTOM, HERO_CATEGORIES, TOP_TABS, SUB_TAGS, SKILL_CATEGORIES, SKILLS,
  WORKS, WORK_AUTHORS, PlaceholderArt, Avatar,
});
