/* global React, IconPlay, IconPlus, IconWorkflow, IconChevronRight, IconSparkle, Avatar */

// 工作流页面 —— ComfyUI 风格画布预览（保留作为高级模式）

const { useState: useStateWf } = React;

// 节点库窄图标栏 —— 参考上传设计：顶部 + 按钮、竖排图标、选中高亮、二级弹出
const RAIL_LIME = "#CFEF00", RAIL_INK = "#0C0D0A";
const RAIL_ICON_SRC = {
  add: "assets/rail/svg/add.svg", compose: "assets/rail/svg/compose.svg",
  text: "assets/rail/svg/text.svg", image: "assets/rail/svg/image.svg",
  process: "assets/rail/svg/process.svg", video: "assets/rail/svg/video.svg",
  audio: "assets/rail/svg/audio.svg", fashion: "assets/rail/svg/fashion.svg",
  template: "assets/rail/svg/template.svg",
};
const RAIL_ICON_SIZE = { compose: 24, template: 24 };
const railIconImg = (key) => {
  const s = RAIL_ICON_SIZE[key] || 20;
  const svg = (window.RAIL_ICON_SVG || {})[key] || "";
  return (
    <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: s, height: s }}
          dangerouslySetInnerHTML={{ __html: svg }} />
  );
};
const RAIL_ITEMS = [
  { key: "add", label: "输入", subs: ["添加文本", "上传图片", "上传音频", "添加商品"] },
  { key: "compose", label: "输出", subs: ["图文笔记", "通用产物", "视频笔记"] },
  { key: "text", label: "生文本", subs: ["文生文"] },
  { key: "image", label: "生图片", subs: ["文生图", "图生图"] },
  { key: "process", label: "处理", subs: ["抠图", "图像放大", "扩图"] },
  { key: "video", label: "生视频", subs: ["文生视频", "图生视频", "视频合并"] },
  { key: "fashion", label: "生穿搭", subs: ["模特推荐", "搭配推荐", "场景推荐", "上身图", "多姿势图", "笔记生成"] },
  { key: "template", label: "模板" },
];

const RAIL_COLOR = { add: "#B2CE00", text: "#22c55e", image: "#a468ff", process: "#0ea5e9", video: "#f59e0b",
  audio: "#06b6d4", fashion: "#ec4899", compose: "#FFE500", template: "#7E8273" };

const NodeLibraryRail = ({ onAddCompose, onSpawn }) => {
  const [hover, setHover] = useStateWf(null);
  const [hoverTop, setHoverTop] = useStateWf(0);
  const [lit, setLit] = useStateWf(null); // 鼠标在二级浮窗上时,对应一级项变绿
  const flyItem = RAIL_ITEMS.find(i => i.key === hover && i.subs);

  const railRef = React.useRef(null);
  const renderItem = (it) => {
    const isLit = lit === it.key;
    return (
      <div key={it.key}
        onMouseEnter={(e) => { setHover(it.key);
          const wrap = railRef.current; const r = e.currentTarget.getBoundingClientRect();
          setHoverTop(wrap ? (r.top - wrap.getBoundingClientRect().top) : 0);
          if (!isLit) e.currentTarget.style.background = "#F6F7F1"; }}
        onMouseLeave={(e) => { if (!isLit) e.currentTarget.style.background = "transparent"; }}
        style={{ width: 56, padding: "8px 0", borderRadius: 12, cursor: "pointer",
                 display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
                 background: isLit ? "#F2FCB8" : "transparent",
                 color: isLit ? "#5F6E00" : "#7E8273",
                 fontWeight: isLit ? 700 : 500, transition: "background .14s, color .14s" }}>
        {railIconImg(it.key)}
        <span style={{ fontSize: 11, fontFamily: "var(--font-cjk)" }}>{it.label}</span>
      </div>
    );
  };
  const terminals = RAIL_ITEMS.filter(it => it.key === "add" || it.key === "compose");
  const process = RAIL_ITEMS.filter(it => it.key !== "add" && it.key !== "compose" && it.key !== "template");
  const template = RAIL_ITEMS.find(it => it.key === "template");
  const pillStyle = { width: 68, background: "#fff", border: "1px solid #E1E3D8",
    borderRadius: "var(--radius-xl)", boxShadow: "0 12px 32px rgba(20,22,14,0.12)",
    display: "flex", flexDirection: "column", alignItems: "center", padding: "14px 0", gap: 6 };
  return (
    <div ref={railRef} style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)", zIndex: 12,
                  display: "flex", flexDirection: "column", gap: 12 }}
         onMouseLeave={() => { setHover(null); setLit(null); }}>
      {/* 终端能力：添加 / 合成 */}
      <div style={pillStyle}>{terminals.map((it, i) => (
        <React.Fragment key={it.key}>
          {renderItem(it)}
          {i === 0 && <div style={{ width: 44, height: 1, background: "#E1E3D8", margin: "2px 0" }} />}
        </React.Fragment>
      ))}</div>
      {/* 过程能力 */}
      <div style={pillStyle}>{process.map(renderItem)}</div>
      {/* 模板 */}
      {template && <div style={pillStyle}>{renderItem(template)}</div>}
      {/* 二级功能弹出——贴着节点库右侧,中间透明桌面作热区桥,避免 hover 断层 */}
      {flyItem && (
        <div style={{ position: "absolute", left: 60, top: hoverTop, zIndex: 10, paddingLeft: 12 }}
             onMouseEnter={() => setLit(flyItem.key)}
             onMouseLeave={() => setLit(null)}>
          <div style={{ background: "#fff", border: "1px solid #E1E3D8", borderRadius: 12,
                        boxShadow: "0 12px 32px rgba(20,22,14,0.14)", padding: 6, minWidth: 132 }}>
            {flyItem.subs.map((s, i) => (
              <div key={s} style={{ padding: "9px 14px", borderRadius: 8, fontSize: 13,
                                    color: "#16180F", fontFamily: "var(--font-cjk)", cursor: "grab",
                                    background: "transparent", transition: "background .12s", userSelect: "none" }}
                   onPointerDown={(e) => { e.preventDefault(); e.stopPropagation();
                     if (onSpawn) onSpawn(s, RAIL_COLOR[flyItem.key], e.clientX, e.clientY);
                     setHover(null); setLit(null); }}
                   onMouseEnter={e => e.currentTarget.style.background = "#F2FCB8"}
                   onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                {s}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ——「添加」输入节点模板（对齐参考结构 + 项目配色）——
const INPUT_TEMPLATES = {
  "添加文本": { title: "文本输入", sub: "上传文本", w: 200, color: "#B2CE00", titleColor: "#5F6E00",
    outs: [{ label: "文本", color: "#22c55e" }],
    body: { type: "field", label: "文本", placeholder: "请输入文本" } },
  "上传图片": { title: "图片上传", sub: "上传图片", w: 200, color: "#B2CE00", titleColor: "#5F6E00",
    outs: [{ label: "图片", color: "#a468ff" }],
    body: { type: "upload", label: "图片", title: "上传图片", hint: "可将文件拖入此处", h: 180 } },
  "上传音频": { title: "音频上传", sub: "上传音频", w: 200, color: "#B2CE00", titleColor: "#5F6E00",
    outs: [{ label: "音频", color: "#06b6d4" }],
    body: { type: "upload", label: "音频", title: "上传音频", hint: "可将文件拖入此处", h: 180 } },
  "添加商品": { title: "商品加载", sub: "根据 id 查询商品基础信息和商品主页", w: 200, color: "#B2CE00", titleColor: "#5F6E00",
    outs: [{ label: "商品信息", color: "#22c55e" }, { label: "商品图", color: "#a468ff" }, { label: "文本信息", color: "#22c55e" }],
    body: { type: "field", label: "商品编号", placeholder: "请输入商品 id" } },
};
// ——「合成」节点模板（输入端口 + 输出端口 + 文案长度）——
const COMPOSE_TEMPLATES = {
  "图文笔记": { title: "图文笔记", sub: "生成穿搭笔记，包括标题和文字", w: 200, color: "#FFE500", titleColor: "#9E8D00",
    ins: [{ label: "商品信息", color: "#22c55e" }, { label: "多姿势图", color: "#a468ff" }],
    outs: [{ label: "标题", color: "#22c55e" }, { label: "笔记内容", color: "#22c55e" }, { label: "多姿势图", color: "#a468ff" }],
    body: { type: "field", label: "文案长度", placeholder: "50" },
    result: { label: "生成结果", hint: "点击「运行」开始合成" } },
  "通用产物": { title: "通用产物", sub: "支持商品信息、文本、图片、音频、视频组合为通用产品", w: 200, color: "#FFE500", titleColor: "#9E8D00",
    ins: [{ label: "输入", color: "#7E8273" }],
    outs: [{ label: "合并输出", color: "#7E8273" }],
    result: { label: "生成结果", hint: "点击「运行」开始合成" } },
  "视频笔记": { title: "视频笔记", sub: "生成视频笔记，包括标题和文字", w: 200, color: "#FFE500", titleColor: "#9E8D00",
    ins: [{ label: "商品信息", color: "#22c55e" }, { label: "视频封面", color: "#a468ff" }, { label: "视频", color: "#f59e0b" }],
    outs: [{ label: "标题", color: "#22c55e" }, { label: "笔记内容", color: "#22c55e" }, { label: "视频封面", color: "#a468ff" }, { label: "视频", color: "#f59e0b" }],
    body: { type: "field", label: "文案长度", placeholder: "50" },
    result: { label: "生成结果", hint: "点击「运行」开始合成" } },
};
// ——「生文本」节点模板（参考图列表 + 模型选择 + 提示词 + 生成结果）——
const TEXTGEN_TEMPLATES = {
  "文生文": { title: "文生文", sub: "根据提示词生成文本", w: 200, color: "#22c55e", titleColor: "#15803D",
    ins: [{ label: "文本", color: "#22c55e" }, { label: "参考图片列表", color: "#a468ff" }],
    outs: [{ label: "生成文本", color: "#22c55e" }],
    refList: { label: "参考图片列表", imgs: ["home-feed-min/s5.jpg"] },
    model: { label: "模型", value: "Gemini 3.1 专业预览版" },
    prompt: { label: "提示词", text: "根据参考图生成一组同组的图片，图中的角色对着镜头做出不同的动作（主要是向镜头展示衣服的细节、卖点），表情看起来很开心且自然，场景与参考图保持一致。" },
    result: { label: "生成文本", text: "作为一个人工智能，我无法直接为你“渲染”或“绘画”出图片文件，但我可以为你提供最高质量的 AI 绘画提示词。你可以将这些提示词直接复制到 Midjourney、Stable Diffusion 或 DALL·E 3 等主流 AI 绘图工具中，就能精准生成符合你要求的高清图片。为了保证角色的长相、服装和背景高度一致，而且动作自然有趣，我为你设计了以下几个不同动作的独特提示词。" } },
};
// ——「生图片」节点模板（模型/宽高比/分辨率/数量 + 提示词 + 生成图片）——
const IMG_MODEL_OPTS = ["豆宝种子梦4-5-251128", "Flux Pro 1.1", "SDXL 1.0", "Midjourney v6", "DALL·E 3", "可灵 1.5"];
const IMG_RATIO_OPTS = ["1:1", "3:4", "4:3", "9:16", "16:9"];
const IMG_RES_OPTS = ["1K", "2K", "4K"];
const IMG_COUNT_OPTS = ["1", "2", "3", "4"];
const IMAGEGEN_TEMPLATES = {
  "文生图": { title: "文生图", sub: "根据提示词生成图片", w: 200, color: "#a468ff", titleColor: "#7E22CE",
    ins: [{ label: "文本", color: "#22c55e" }, { label: "参考图列表", color: "#a468ff" }],
    outs: [{ label: "生成图片", color: "#a468ff" }],
    refList: { label: "参考图片列表", imgs: ["home-feed-min/w1.jpg"] },
    selects: [
      { label: "模型", value: "豆宝种子梦4-5-251128", options: IMG_MODEL_OPTS },
      { label: "宽高比", value: "3:4", options: IMG_RATIO_OPTS },
      { label: "分辨率", value: "2K", options: IMG_RES_OPTS },
      { label: "图片数量", value: "1", options: IMG_COUNT_OPTS },
    ],
    prompt: { label: "提示词", placeholder: "请输入提示词" },
    result: { label: "生成图片", hint: "点击节点右上角运行图标开始生成" } },
  "图生图": { title: "图生图", sub: "根据参考图和提示词生成图片", w: 200, color: "#a468ff", titleColor: "#7E22CE",
    ins: [{ label: "文本", color: "#22c55e" }, { label: "参考图列表", color: "#a468ff" }],
    outs: [{ label: "生成图片", color: "#a468ff" }],
    refList: { label: "参考图片列表", imgs: ["home-feed-min/s5.jpg"] },
    selects: [
      { label: "模型", value: "豆宝种子梦4-5-251128", options: IMG_MODEL_OPTS },
      { label: "宽高比", value: "3:4", options: IMG_RATIO_OPTS },
      { label: "分辨率", value: "2K", options: IMG_RES_OPTS },
      { label: "图片数量", value: "1", options: IMG_COUNT_OPTS },
    ],
    prompt: { label: "提示词", placeholder: "请输入提示词" },
    result: { label: "生成图片", hint: "点击节点右上角运行图标开始生成" } },
};
// ——「生视频」节点模板（结构同生图片，末尾生成视频）——
const VID_MODEL_OPTS = ["Kling-V2-5-Turbo", "Kling V1.6", "可灵 2.0", "Runway Gen-3", "Pika 2.0", "Vidu"];
const VID_DUR_OPTS = ["5", "10"];
const VID_RATIO_OPTS = ["16:9", "9:16", "1:1", "4:3"];
const VID_MODE_OPTS = ["标准", "高质量", "快速"];
const VIDEOGEN_TEMPLATES = {
  "文生视频": { title: "文生视频", sub: "根据提示词制作视频", w: 200, color: "#f59e0b", titleColor: "#B45309", audioToggle: true,
    ins: [{ label: "文本", color: "#22c55e" }, { label: "参考图列表", color: "#a468ff" }],
    outs: [{ label: "视频", color: "#f59e0b" }],
    refList: { label: "参考图片列表", imgs: ["home-feed-min/w1.jpg"] },
    selects: [
      { label: "模型", value: "Kling-V2-5-Turbo", options: VID_MODEL_OPTS },
      { label: "时长", value: "5", options: VID_DUR_OPTS },
      { label: "宽高比", value: "16:9", options: VID_RATIO_OPTS },
      { label: "生成模式", value: "标准", options: VID_MODE_OPTS },
    ],
    prompt: { label: "提示词", placeholder: "请输入提示词" },
    result: { label: "生成视频", hint: "点击节点右上角运行图标开始生成" } },
  "图生视频": { title: "图生视频", sub: "根据参考图片列表制作视频", w: 200, color: "#f59e0b", titleColor: "#B45309", audioToggle: true,
    ins: [{ label: "文本", color: "#22c55e" }, { label: "参考图列表", color: "#a468ff" }],
    outs: [{ label: "视频", color: "#f59e0b" }],
    refList: { label: "参考图片列表", imgs: ["home-feed-min/s5.jpg"] },
    selects: [
      { label: "模型", value: "Kling-V2-5-Turbo", options: VID_MODEL_OPTS },
      { label: "时长", value: "5", options: VID_DUR_OPTS },
      { label: "宽高比", value: "16:9", options: VID_RATIO_OPTS },
      { label: "生成模式", value: "标准", options: VID_MODE_OPTS },
    ],
    prompt: { label: "提示词", placeholder: "请输入提示词" },
    result: { label: "生成视频", hint: "点击节点右上角运行图标开始生成" } },
  "视频合并": { title: "视频合并", sub: "将多个视频片段合并为一个视频", w: 200, color: "#f59e0b", titleColor: "#B45309",
    ins: [{ label: "视频片段", color: "#f59e0b" }, { label: "视频封面", color: "#a468ff" }],
    outs: [{ label: "视频", color: "#f59e0b" }],
    selects: [
      { label: "宽高比", value: "16:9", options: VID_RATIO_OPTS },
      { label: "模板", value: "", placeholder: "视频合并模板", options: ["横版混剪", "竖版卡点", "产品轮播", "口播合成"] },
    ],
    result: { label: "生成视频", hint: "点击节点右上角运行图标开始生成" } },
};
// ——「生音频」节点模板（模型 + 语速 + 生成音频）——
const AUDIO_MODEL_OPTS = ["jd-tts", "Azure TTS", "ElevenLabs", "CosyVoice", "火山语音", "minimax-audio"];
const AUDIOGEN_TEMPLATES = {
  "文生音频": { title: "文生音频", sub: "根据文本和参考音频生成语音", w: 200, color: "#06b6d4", titleColor: "#0E7490",
    ins: [{ label: "文本", color: "#22c55e" }, { label: "参考音频", color: "#06b6d4" }],
    outs: [{ label: "生成音频", color: "#06b6d4" }],
    selects: [{ label: "模型", value: "jd-tts", options: AUDIO_MODEL_OPTS }],
    body: { type: "field", label: "语速", placeholder: "1" },
    result: { label: "生成音频", hint: "点击节点右上角运行图标开始生成" } },
  "文生语音": { title: "文生语音", sub: "根据文本生成语音", w: 200, color: "#06b6d4", titleColor: "#0E7490",
    ins: [{ label: "文本", color: "#22c55e" }],
    outs: [{ label: "生成音频", color: "#06b6d4" }],
    selects: [{ label: "模型", value: "jd-tts", options: AUDIO_MODEL_OPTS }],
    body: { type: "field", label: "语速", placeholder: "1" },
    result: { label: "生成音频", hint: "点击节点右上角运行图标开始生成" } },
};
// ——「生穿搭」节点模板（端口 + 配置 + 生成结果）——
const FASH_RES_OPTS = ["1k", "2k", "4k"];
const FASHIONGEN_TEMPLATES = {
  "模特推荐": { title: "模特推荐", sub: "根据商品信息推荐合适的模特图", w: 200, color: "#ec4899", titleColor: "#BE185D",
    ins: [{ label: "商品信息", color: "#22c55e" }, { label: "商品图", color: "#a468ff" }],
    outs: [{ label: "模特图", color: "#a468ff" }],
    result: { label: "模特推荐", hint: "点击节点右上角运行图标开始生成" } },
  "搭配推荐": { title: "搭配推荐", sub: "根据商品信息和商品图生成穿搭创意", w: 200, color: "#ec4899", titleColor: "#BE185D",
    ins: [{ label: "商品信息", color: "#22c55e" }, { label: "商品图", color: "#a468ff" }],
    outs: [{ label: "参考图", color: "#a468ff" }],
    result: { label: "生成搭配", hint: "点击节点右上角运行图标开始生成" } },
  "场景推荐": { title: "场景推荐", sub: "根据商品信息和商品图生成穿搭创意", w: 200, color: "#ec4899", titleColor: "#BE185D",
    ins: [{ label: "商品信息", color: "#22c55e" }, { label: "商品图", color: "#a468ff" }],
    outs: [{ label: "参考图", color: "#a468ff" }],
    toggle: { label: "去重开关", on: true },
    result: { label: "生成场景", hint: "点击节点右上角运行图标开始生成" } },
  "上身图": { title: "上身图", sub: "根据商品图和模特图生成模特上身图", w: 200, color: "#ec4899", titleColor: "#BE185D",
    ins: [{ label: "商品信息", color: "#22c55e" }, { label: "商品图", color: "#a468ff" }, { label: "参考图", color: "#a468ff" }, { label: "模特图", color: "#a468ff" }],
    outs: [{ label: "模特上身图", color: "#a468ff" }],
    selects: [
      { label: "宽高比", value: "3:4", options: IMG_RATIO_OPTS },
      { label: "分辨率", value: "1k", options: FASH_RES_OPTS },
    ],
    result: { label: "模特上身图", hint: "点击节点右上角运行图标开始生成" } },
  "多姿势图": { title: "多姿势图", sub: "根据创意生成模特多姿势图", w: 200, color: "#ec4899", titleColor: "#BE185D",
    ins: [{ label: "上身图", color: "#22c55e" }, { label: "参考图", color: "#a468ff" }],
    outs: [{ label: "多姿势图", color: "#a468ff" }],
    selects: [
      { label: "宽高比", value: "3:4", options: IMG_RATIO_OPTS },
      { label: "分辨率", value: "1k", options: FASH_RES_OPTS },
    ],
    result: { label: "多姿势图", hint: "点击节点右上角运行图标开始生成" } },
  "笔记生成": { title: "笔记生成", sub: "根据素材生成图文笔记", w: 200, color: "#ec4899", titleColor: "#BE185D",
    ins: [{ label: "商品信息", color: "#22c55e" }, { label: "图片", color: "#a468ff" }],
    outs: [{ label: "标题", color: "#22c55e" }, { label: "笔记内容", color: "#22c55e" }],
    result: { label: "生成笔记", hint: "点击节点右上角运行图标开始生成" } },
};
const INPUT_HEAD_H = 30;        // 头部 + 分隔线高度
const INPUT_ROW_PAD = 10;       // 端口区上内边距
const INPUT_PORT_GAP = 24;      // 端口行高/间距
// 端口在「端口行容器」内的中心 y（用于绝对定位 handle）
const inputRowCenter = (i) => INPUT_ROW_PAD + 12 + i * INPUT_PORT_GAP;
// 端口相对节点根的中心 y（用于连线坐标）
const inputOutY = (i) => INPUT_HEAD_H + inputRowCenter(i);

// 节点内开关（去重开关等）
const WfToggle = ({ label, on }) => {
  const [val, setVal] = React.useState(!!on);
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "8px 10px 2px" }}>
      <span style={{ fontSize: 10.5, color: "#43473A", fontFamily: "var(--font-cjk)" }}>{label}</span>
      <div onPointerDown={(e) => e.stopPropagation()} onClick={() => setVal(v => !v)}
        style={{ width: 30, height: 17, borderRadius: 999, background: val ? "var(--lime-400)" : "#CDD0C2",
          position: "relative", cursor: "pointer", transition: "background 0.18s ease", flexShrink: 0 }}>
        <span style={{ position: "absolute", top: 2, left: val ? 15 : 2, width: 13, height: 13, borderRadius: "50%",
          background: "#fff", transition: "left 0.18s ease", boxShadow: "0 1px 2px rgba(20,22,14,0.2)" }} />
      </div>
    </div>
  );
};

// 节点内下拉选择（独立状态，用于模型/宽高比/分辨率等）
const WfSelect = ({ label, value, options, placeholder, onChange }) => {
  const [open, setOpen] = React.useState(false);
  const [val, setVal] = React.useState(value);
  const opts = options || [];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, padding: "6px 10px 0", position: "relative" }}>
      <span style={{ fontSize: 10, color: "#7E8273", fontFamily: "var(--font-cjk)" }}>{label}</span>
      <div onPointerDown={(e) => e.stopPropagation()} onClick={() => setOpen(o => !o)}
        style={{ width: "100%", minHeight: 32, boxSizing: "border-box",
          border: "1px solid " + (open ? "#CDD0C2" : "#E1E3D8"), borderRadius: 6,
          background: open ? "#F6F7F1" : "#fff", padding: "6px 9px", display: "flex",
          alignItems: "center", justifyContent: "space-between", gap: 6, cursor: "pointer" }}>
        <span style={{ fontSize: 10.5, color: val ? "#16180F" : "#A9AC9C", fontFamily: "var(--font-cjk)", whiteSpace: "nowrap",
          overflow: "hidden", textOverflow: "ellipsis" }}>{val || placeholder}</span>
        <span style={{ display: "flex", color: "#7E8273", flexShrink: 0,
          transform: open ? "rotate(180deg)" : "none", transition: "transform 0.18s ease" }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6"/></svg>
        </span>
      </div>
      {open && (
        <div onPointerDown={(e) => e.stopPropagation()}
          style={{ position: "absolute", top: "100%", left: 10, right: 10, marginTop: 4, zIndex: 80,
            background: "#fff", borderRadius: 8, border: "1px solid #E1E3D8",
            boxShadow: "0 12px 32px rgba(20,22,14,0.16)", padding: 4 }}>
          {opts.map(opt => {
            const active = opt === val;
            return (
              <div key={opt} onClick={() => { setVal(opt); setOpen(false); if (onChange) onChange(opt); }}
                style={{ padding: "7px 8px", borderRadius: 6, cursor: "pointer",
                  background: active ? "#F2F3EC" : "transparent", display: "flex", alignItems: "center", gap: 6,
                  fontSize: 10.5, fontWeight: active ? 700 : 400, color: "#16180F", fontFamily: "var(--font-cjk)" }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = "#F6F7F1"; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}>
                <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{opt}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// 结构化输入节点
const WfInputNode = ({ node, onNodeDown, onPortDown, onPortUp, connectingFrom }) => {
  const t = node.tpl;
  const ins = t.ins || [];
  const outs = t.outs || [];
  const rows = Math.max(ins.length, outs.length);
  const [modelOpen, setModelOpen] = React.useState(false);
  const [modelVal, setModelVal] = React.useState(t.model && t.model.value);
  const [showAudio, setShowAudio] = React.useState(false);
  const MODEL_OPTS = (t.model && t.model.options) || ["DeepSeek-R1-0528", "DeepSeek-V3.2", "Gemini 3-Pro-Preview", "Gemini-3-Flash-Preview", "Gemini-3.1-Pro-Preview", "gpt-5", "GPT 5.2"];
  return (
    <div style={{ position: "absolute", left: node.x, top: node.y, width: t.w, background: "#fff",
      border: "1px solid #E1E3D8", borderRadius: 10,
      boxShadow: "0 4px 16px rgba(20,22,14,0.08), 0 0 0 1px rgba(20,22,14,0.02)",
      fontSize: 11, userSelect: "none", overflow: "visible" }}>
      {/* 头部（拖拽把手）—— 沿用过程节点的彩色调头部 */}
      <div onPointerDown={(e) => onNodeDown(e, node.id)}
           style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 10px", cursor: "grab",
             background: `${t.color}15`, borderBottom: `1px solid ${t.color}30`, borderRadius: "10px 10px 0 0" }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: t.color, flexShrink: 0 }} />
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: t.titleColor || t.color, fontFamily: "var(--font-cjk)",
            whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t.title}</div>
        </div>
        {t.result && (
          <span onPointerDown={(e) => e.stopPropagation()} title="运行此节点"
            style={{ display: "flex", alignItems: "center", justifyContent: "center",
              width: 20, height: 20, borderRadius: 5, cursor: "pointer", color: "#7E8273",
              flexShrink: 0, transition: "color .15s" }}
            onMouseEnter={e => e.currentTarget.style.color = "#16180F"}
            onMouseLeave={e => e.currentTarget.style.color = "#7E8273"}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </span>
        )}
      </div>
      <div style={{ height: 1, background: "#EDEFE6" }} />
      {/* 端口行：左输入 + 右输出 */}
      <div style={{ position: "relative", paddingTop: INPUT_ROW_PAD }}>
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} style={{ height: INPUT_PORT_GAP, display: "flex", alignItems: "center",
            justifyContent: "space-between", padding: "0 14px", gap: 10 }}>
            <span style={{ fontSize: 10.5, color: "#43473A", fontFamily: "var(--font-cjk)" }}>{ins[i] ? ins[i].label : ""}</span>
            <span style={{ fontSize: 10.5, color: "#43473A", fontFamily: "var(--font-cjk)" }}>{outs[i] ? outs[i].label : ""}</span>
          </div>
        ))}
        {ins.map((o, i) => (
          <div key={"li"+i} title="拖入连接"
            onPointerUp={(e) => onPortUp && onPortUp(e, node.id, "in", i)}
            style={{ position: "absolute", left: -5, top: inputRowCenter(i) - 5, width: 10, height: 10,
              borderRadius: "50%", background: "#fff", border: "2px solid " + o.color, cursor: "crosshair",
              boxShadow: connectingFrom ? `0 0 0 4px ${o.color}33` : "none" }} />
        ))}
        {outs.map((o, i) => (
          <div key={"ro"+i} title="拖出连接"
            onPointerDown={(e) => onPortDown(e, node.id, i)}
            style={{ position: "absolute", right: -5, top: inputRowCenter(i) - 5, width: 10, height: 10,
              borderRadius: "50%", background: o.color, border: "2px solid #fff", cursor: "crosshair",
              boxShadow: "0 0 0 1px " + o.color }} />
        ))}
      </div>
      {(t.refList || t.model || t.selects || t.toggle || t.prompt || t.body || t.result) && (
        <div style={{ height: 1, background: "#EDEFE6" }} />
      )}
      {/* 参考图片列表 */}
      {t.refList && (
      <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: "8px 10px 4px" }}>
        <span style={{ fontSize: 10, color: "#7E8273", fontFamily: "var(--font-cjk)" }}>{t.refList.label}</span>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {t.refList.imgs.map((src, i) => (
            <div key={i} style={{ position: "relative", width: 44, height: 44, borderRadius: 6,
              overflow: "hidden", border: "1px solid #E1E3D8" }}>
              <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <span style={{ position: "absolute", top: 2, right: 2, minWidth: 13, height: 13, padding: "0 3px",
                borderRadius: 7, background: "rgba(20,22,14,0.6)", color: "#fff", fontSize: 8, fontWeight: 700,
                display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
      )}
      {/* 模型选择 */}
      {t.model && (
      <div style={{ display: "flex", flexDirection: "column", gap: 4, padding: "6px 10px 0", position: "relative" }}>
        <span style={{ fontSize: 10, color: "#7E8273", fontFamily: "var(--font-cjk)" }}>{t.model.label}</span>
        <div onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setModelOpen(o => !o)}
          style={{ width: "100%", minHeight: 32, boxSizing: "border-box",
          border: "1px solid " + (modelOpen ? "#CDD0C2" : "#E1E3D8"),
          borderRadius: 6, background: modelOpen ? "#F6F7F1" : "#fff", padding: "6px 9px", display: "flex", alignItems: "center",
          justifyContent: "space-between", gap: 6, cursor: "pointer" }}>
          <span style={{ fontSize: 10.5, color: "#16180F", fontFamily: "var(--font-cjk)", whiteSpace: "nowrap",
            overflow: "hidden", textOverflow: "ellipsis" }}>{modelVal}</span>
          <span style={{ display: "flex", color: "#7E8273", flexShrink: 0,
            transform: modelOpen ? "rotate(180deg)" : "none", transition: "transform 0.18s ease" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6"/></svg>
          </span>
        </div>
        {modelOpen && (
          <div onPointerDown={(e) => e.stopPropagation()}
            style={{ position: "absolute", top: "100%", left: 10, right: 10, marginTop: 4, zIndex: 80,
              background: "#fff", borderRadius: 8, border: "1px solid #E1E3D8",
              boxShadow: "0 12px 32px rgba(20,22,14,0.16)", padding: 4 }}>
            {MODEL_OPTS.map(opt => {
              const active = opt === modelVal;
              return (
                <div key={opt} onClick={() => { setModelVal(opt); setModelOpen(false); }}
                  style={{ padding: "7px 8px", borderRadius: 6, cursor: "pointer",
                    background: active ? "#F2F3EC" : "transparent",
                    display: "flex", alignItems: "center", gap: 6, fontSize: 10.5,
                    fontWeight: active ? 700 : 400, color: "#16180F",
                    fontFamily: "var(--font-cjk)" }}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.background = "#F6F7F1"; }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}>
                  <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{opt}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
      )}
      {/* 多项配置下拉（生图片等）*/}
      {t.toggle && (
        <WfToggle label={t.toggle.label} on={t.toggle.on} />
      )}
      {t.selects && t.selects.map((s, i) => (
        <WfSelect key={i} label={s.label} value={s.value} options={s.options} placeholder={s.placeholder}
          onChange={t.audioToggle && s.label === "模型" ? (v => setShowAudio(v !== (t.selects.find(x => x.label === "模型") || {}).value)) : undefined} />
      ))}
      {t.audioToggle && showAudio && (
        <WfToggle label="生成音频" on={true} />
      )}
      {/* 提示词 */}
      {t.prompt && (
      <div style={{ display: "flex", flexDirection: "column", gap: 4, padding: "8px 10px 0" }}>
        <span style={{ fontSize: 10, color: "#7E8273", fontFamily: "var(--font-cjk)" }}>{t.prompt.label}</span>
        {t.prompt.text ? (
          <div style={{ width: "100%", maxHeight: 72, overflowY: "auto", boxSizing: "border-box",
            border: "1px solid #E1E3D8", borderRadius: 6, background: "#F6F7F1", padding: "6px 9px",
            fontSize: 10.5, lineHeight: 1.5, color: "#43473A", fontFamily: "var(--font-cjk)" }}>{t.prompt.text}</div>
        ) : (
          <div style={{ width: "100%", minHeight: 72, boxSizing: "border-box",
            border: "1px solid #E1E3D8", borderRadius: 6, background: "#F6F7F1", padding: "6px 9px",
            fontSize: 10.5, lineHeight: 1.5, color: "#A9AC9C", fontFamily: "var(--font-cjk)" }}>{t.prompt.placeholder}</div>
        )}
      </div>
      )}
      {/* 主体：上标签 + 下信息 */}
      {t.body && (
      <div style={{ display: "flex", flexDirection: "column", gap: 4, padding: "6px 10px 10px" }}>
        <span style={{ fontSize: 10, color: "#7E8273", fontFamily: "var(--font-cjk)" }}>{t.body.label}</span>
        {t.body.type === "field" ? (
          <div style={{ width: "100%", minHeight: 32, boxSizing: "border-box",
            border: "1px solid #E1E3D8", borderRadius: 6, background: "#F6F7F1",
            padding: "6px 9px", fontSize: 10.5, color: "#A9AC9C", fontFamily: "var(--font-cjk)" }}>{t.body.placeholder}</div>
        ) : t.body.type === "desc" ? (
          <div style={{ width: "100%", minHeight: 72, boxSizing: "border-box",
            border: "1.5px dashed #CDD0C2", borderRadius: 8, background: "#F6F7F1",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 10.5, color: "#A9AC9C", fontFamily: "var(--font-cjk)" }}>{t.body.placeholder}</div>
        ) : (
          <div style={{ width: "100%", height: t.body.h, boxSizing: "border-box",
            border: "1.5px dashed #CDD0C2", borderRadius: 10, background: "#FBFCF7",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <span style={{ width: 40, height: 40, borderRadius: "50%", background: "#fff",
              boxShadow: "0 2px 8px rgba(20,22,14,0.08)", display: "flex", alignItems: "center", justifyContent: "center",
              color: "#43473A" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
            </span>
            <span style={{ fontSize: 12, fontWeight: 700, color: "#16180F", fontFamily: "var(--font-cjk)" }}>{t.body.title}</span>
            <span style={{ fontSize: 10, color: "#A9AC9C", fontFamily: "var(--font-cjk)", marginTop: -4 }}>{t.body.hint}</span>
          </div>
        )}
      </div>
      )}
      {/* 生成结果预留区（合成节点）—— 结构同「添加」节点下半部分 */}
      {t.result && (
      <div style={{ display: "flex", flexDirection: "column", gap: 4, padding: "8px 10px 10px" }}>
        <span style={{ fontSize: 10, color: "#7E8273", fontFamily: "var(--font-cjk)" }}>{t.result.label}</span>
        {t.result.text ? (
          <div style={{ width: "100%", maxHeight: 150, overflowY: "auto", boxSizing: "border-box",
            border: "1.5px dashed #CDD0C2", borderRadius: 10, background: "#FBFCF7",
            padding: "10px 12px", fontSize: 10, lineHeight: 1.6, color: "#43473A",
            fontFamily: "var(--font-cjk)", whiteSpace: "pre-wrap" }}>{t.result.text}</div>
        ) : (
          <div style={{ width: "100%", minHeight: 120, boxSizing: "border-box",
            border: "1.5px dashed #CDD0C2", borderRadius: 10, background: "#FBFCF7",
            display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center",
            padding: "10px 12px", fontSize: 10.5, color: "#A9AC9C", fontFamily: "var(--font-cjk)" }}>
            {t.result.hint === "点击节点右上角运行图标开始生成" ? (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 3, flexWrap: "wrap", justifyContent: "center" }}>
                点击节点右上角
                <svg width="11" height="11" viewBox="0 0 24 24" fill="#A9AC9C" style={{ verticalAlign: "middle" }}><path d="M8 5v14l11-7z"/></svg>
                开始生成
              </span>
            ) : t.result.hint}
          </div>
        )}
      </div>
      )}
    </div>
  );
};
const WfNode = ({ node, accent, onNodeDown, onPortDown, onPortUp, connectingFrom }) => (
  <div style={{
    position: "absolute", left: node.x, top: node.y,
    width: node.w || 200, background: "#fff",
    border: node.role === "io" ? `1.5px solid #0C0D0A` : `1px solid ${node.color}40`,
    borderRadius: 10,
    boxShadow: node.role === "io"
      ? "0 6px 20px rgba(20,22,14,0.16), 0 0 0 1px rgba(20,22,14,0.04)"
      : "0 4px 16px rgba(20,22,14,0.08), 0 0 0 1px rgba(20,22,14,0.02)",
    fontSize: 11, overflow: "visible", userSelect: "none",
  }}>
    {/* 头部（拖拽把手）—— io 终端节点用墨黑实心头 + 白字,过程节点用浅色调头 */}
    <div onPointerDown={(e) => onNodeDown(e, node.id)}
         style={node.role === "io" ? {
           background: "#0C0D0A", padding: "7px 11px", display: "flex", alignItems: "center", gap: 7,
           color: "#fff", fontWeight: 700, cursor: "grab", borderRadius: "10px 10px 0 0" }
         : {
           background: `${node.color}15`, borderBottom: `1px solid ${node.color}30`,
           padding: "7px 10px", display: "flex", alignItems: "center", gap: 6,
           color: node.titleColor || node.color, fontWeight: 700, cursor: "grab", borderRadius: "10px 10px 0 0" }}>
      {node.role === "io"
        ? <span style={{ display: "inline-flex", width: 14, height: 14, borderRadius: 4,
                         background: node.color, alignItems: "center", justifyContent: "center",
                         color: "#fff", fontSize: 9, flexShrink: 0 }}>{node.io === "out" ? "↓" : "↑"}</span>
        : <div style={{ width: 8, height: 8, borderRadius: "50%", background: node.color }} />}
      {node.title}
    </div>
    {/* 配置 */}
    <div style={{ padding: "8px 10px", display: "flex", flexDirection: "column", gap: 6 }}>
      {node.configs?.map((c, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <span style={{ fontSize: 10, color: "#5E6253" }}>{c.label}</span>
          {c.type === "text" ? (
            <div style={{ padding: "5px 7px", borderRadius: 5, background: "#F6F7F1",
                          fontSize: 10.5, color: "#16180F", lineHeight: 1.4,
                          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {c.value}
            </div>
          ) : c.type === "image" ? (
            <div style={{ height: 56, borderRadius: 5, background: c.preview || "#1a1240",
                          backgroundSize: "cover", backgroundPosition: "center",
                          border: "1px dashed #CDD0C2" }} />
          ) : (
            <div style={{ padding: "5px 7px", borderRadius: 5, background: "#F6F7F1",
                          fontSize: 10.5, color: "#16180F" }}>{c.value}</div>
          )}
        </div>
      ))}
    </div>

    {/* 输入输出 handle */}
    {node.inputs?.map((h, i) => (
      <div key={"in"+i} title="拖入连接"
        onPointerUp={(e) => onPortUp(e, node.id, "in", i)}
        style={{
        position: "absolute", left: -6, top: 38 + i * 18, width: 12, height: 12, borderRadius: "50%",
        background: "#fff", border: `2px solid ${node.color}`, cursor: "crosshair",
        boxShadow: connectingFrom ? `0 0 0 4px ${node.color}33` : "none", transition: "box-shadow .12s",
      }} />
    ))}
    {node.outputs?.map((h, i) => (
      <div key={"out"+i} title="拖出连接"
        onPointerDown={(e) => onPortDown(e, node.id, i)}
        style={{
        position: "absolute", right: -6, top: 38 + i * 18, width: 12, height: 12, borderRadius: "50%",
        background: node.color, border: "2px solid #fff", cursor: "crosshair",
        boxShadow: "0 0 0 1px " + node.color,
      }} />
    ))}
  </div>
);

// 连线
const WfEdge = ({ from, to, color, dim, onDelete }) => {
  const dx = to.x - from.x;
  const c1x = from.x + dx * 0.5;
  const path = `M ${from.x} ${from.y} C ${c1x} ${from.y}, ${c1x} ${to.y}, ${to.x} ${to.y}`;
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  const [hov, setHov] = React.useState(false);
  return (
    <g>
      <path d={path} stroke={hov ? "#E8453C" : color} strokeWidth={hov ? 3 : 2} fill="none"
            opacity={dim ? 0.5 : (hov ? 1 : 0.7)} strokeDasharray={dim ? "5 4" : "none"} />
      {!dim && onDelete && (
        <path d={path} stroke="transparent" strokeWidth="14" fill="none"
              style={{ pointerEvents: "stroke", cursor: "pointer" }}
              onPointerEnter={() => setHov(true)} onPointerLeave={() => setHov(false)}
              onPointerDown={(e) => { e.stopPropagation(); onDelete(); }}>
          <title>点击删除连线</title>
        </path>
      )}
      {!dim && onDelete && hov && (
        <g style={{ cursor: "pointer" }}
           onPointerEnter={() => setHov(true)} onPointerLeave={() => setHov(false)}
           onPointerDown={(e) => { e.stopPropagation(); onDelete(); }}>
          <circle cx={midX} cy={midY} r="10" fill="#E8453C" stroke="#fff" strokeWidth="2" />
          <path d={`M ${midX - 3.6} ${midY - 3.6} L ${midX + 3.6} ${midY + 3.6} M ${midX + 3.6} ${midY - 3.6} L ${midX - 3.6} ${midY + 3.6}`}
                stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

const WorkflowPage = ({ accent, onBack }) => {
  const [running, setRunning] = useStateWf(false);
  const [composeConnected, setComposeConnected] = useStateWf(true);

  const [nodes, setNodes] = React.useState([
    { id: "add_txt", x: 100, y: 200, kind: "input", tpl: INPUT_TEMPLATES["添加文本"], w: 200 },
    { id: "img_gen", x: 380, y: 20,  kind: "input", tpl: IMAGEGEN_TEMPLATES["文生图"], w: 200 },
    { id: "txt_gen", x: 420, y: 680, kind: "input", tpl: TEXTGEN_TEMPLATES["文生文"], w: 200 },
    { id: "note",    x: 780, y: 260, kind: "input", tpl: COMPOSE_TEMPLATES["图文笔记"], w: 200 },
  ])
  const [edges, setEdges] = React.useState([
    { fromN: "add_txt", fromI: 0, toN: "img_gen", toI: 0, color: "#22c55e" },
    { fromN: "add_txt", fromI: 0, toN: "txt_gen", toI: 0, color: "#22c55e" },
    { fromN: "img_gen", fromI: 0, toN: "note",    toI: 1, color: "#a468ff" },
    { fromN: "txt_gen", fromI: 0, toN: "note",    toI: 0, color: "#22c55e" },
  ])

  const canvasRef = React.useRef(null);
  const drag = React.useRef(null);          // 节点拖拽
  const [conn, setConn] = React.useState(null); // 端口连线过程 {fromN, fromI, color, x, y}
  const connRef = React.useRef(null);

  // 画布视口：平移 tx/ty + 缩放 scale
  const [view, setView] = React.useState({ tx: 0, ty: 0, scale: 1 });
  const viewRef = React.useRef(view);
  viewRef.current = view;
  const pan = React.useRef(null);

  const nodeById = (id) => nodes.find(n => n.id === id);
  const outPos = (id, i) => { const n = nodeById(id); if (!n) return { x: 0, y: 0 }; const oy = n.outYs ? n.outYs[i] : (43 + i * 18); return { x: n.x + (n.w || 200), y: n.y + oy }; };
  const inPos  = (id, i) => { const n = nodeById(id); if (!n) return { x: 0, y: 0 }; const iy = n.inYs ? n.inYs[i] : (43 + i * 18); return { x: n.x, y: n.y + iy }; };

  // 屏幕坐标 → 画布模型坐标（去除平移与缩放）
  const toCanvas = (e) => {
    const r = canvasRef.current.getBoundingClientRect();
    const v = viewRef.current;
    return { x: (e.clientX - r.left - v.tx) / v.scale, y: (e.clientY - r.top - v.ty) / v.scale };
  };

  // 滚轮/触控板：Ctrl/⌘ 按住或双指捏合 → 缩放；否则平移
  React.useEffect(() => {
    const el = canvasRef.current; if (!el) return;
    const onWheel = (e) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const v = viewRef.current;
      if (e.ctrlKey || e.metaKey) {
        const factor = Math.exp(-e.deltaY * 0.01);
        const ns = Math.min(2.5, Math.max(0.35, v.scale * factor));
        const mx = e.clientX - r.left, my = e.clientY - r.top;
        setView({ tx: mx - (mx - v.tx) * (ns / v.scale), ty: my - (my - v.ty) * (ns / v.scale), scale: ns });
      } else {
        setView({ tx: v.tx - e.deltaX, ty: v.ty - e.deltaY, scale: v.scale });
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const zoomBy = (mult) => {
    const v = viewRef.current;
    const r = canvasRef.current.getBoundingClientRect();
    const ns = Math.min(2.5, Math.max(0.35, v.scale * mult));
    const cx = r.width / 2, cy = r.height / 2;
    setView({ tx: cx - (cx - v.tx) * (ns / v.scale), ty: cy - (cy - v.ty) * (ns / v.scale), scale: ns });
  };
  const resetView = () => setView({ tx: 0, ty: 0, scale: 1 });
  const ctrlBtn = { width: 30, height: 30, borderRadius: 8, border: "none", background: "transparent",
    cursor: "pointer", fontSize: 17, color: "#43473A", fontFamily: "inherit", display: "flex",
    alignItems: "center", justifyContent: "center" };

  const onNodeDown = (e, id) => {
    e.stopPropagation();
    const n = nodeById(id); if (!n) return;
    const p = toCanvas(e);
    drag.current = { id, dx: p.x - n.x, dy: p.y - n.y };
    attachWindow();
  };
  const onPortDown = (e, id, i) => {
    e.stopPropagation();
    const p = toCanvas(e);
    const c = { fromN: id, fromI: i, color: (nodeById(id) || {}).color, x: p.x, y: p.y };
    connRef.current = c; setConn(c);
    attachWindow();
  };
  const onPortUp = (e, id, i) => {
    e.stopPropagation();
    const c = connRef.current;
    if (c && c.fromN !== id) {
      setEdges(es => [...es.filter(ed => !(ed.toN === id && ed.toI === i)),
                      { fromN: c.fromN, fromI: c.fromI, toN: id, toI: i, color: c.color }]);
    }
    connRef.current = null; setConn(null);
  };
  const onMove = (e) => {
    if (drag.current) {
      const p = toCanvas(e);
      const { id, dx, dy } = drag.current;
      setNodes(ns => ns.map(n => n.id === id ? { ...n, x: Math.round(p.x - dx), y: Math.round(p.y - dy) } : n));
    } else if (connRef.current) {
      const p = toCanvas(e);
      const c = { ...connRef.current, x: p.x, y: p.y };
      connRef.current = c; setConn(c);
    } else if (pan.current) {
      const v0 = pan.current;
      setView({ tx: v0.tx + (e.clientX - v0.sx), ty: v0.ty + (e.clientY - v0.sy), scale: v0.scale });
    }
  };
  const onUp = () => { drag.current = null; pan.current = null; if (connRef.current) { connRef.current = null; setConn(null); } detachWindow(); };
  const attachWindow = () => { window.addEventListener("pointermove", onMove); window.addEventListener("pointerup", onUp); };
  const detachWindow = () => { window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); };

  // 空白区按住拖动 → 平移画布
  const onBgDown = (e) => {
    if (e.button !== 0) return;
    const v = viewRef.current;
    pan.current = { sx: e.clientX, sy: e.clientY, tx: v.tx, ty: v.ty, scale: v.scale };
    attachWindow();
  };

  const spawnSeq = React.useRef(0);
  // 从节点库拖出/点击：立即在光标处生成真节点,并立即进入拖拽态跟随鼠标
  const beginSpawnDrag = (label, color, clientX, clientY) => {
    if (!canvasRef.current) return;
    const r = canvasRef.current.getBoundingClientRect();
    const id = "n" + (++spawnSeq.current);
    const x = Math.round(clientX - r.left - 90);
    const y = Math.round(clientY - r.top - 16);
    const tpl = INPUT_TEMPLATES[label] || COMPOSE_TEMPLATES[label] || TEXTGEN_TEMPLATES[label] || IMAGEGEN_TEMPLATES[label] || VIDEOGEN_TEMPLATES[label] || AUDIOGEN_TEMPLATES[label] || FASHIONGEN_TEMPLATES[label];
    if (tpl) {
      setNodes(ns => [...ns, { id, x, y, kind: "input", tpl, w: tpl.w,
        outYs: (tpl.outs || []).map((_, i) => inputOutY(i)),
        inYs: (tpl.ins || []).map((_, i) => inputOutY(i)) }]);
      drag.current = { id, dx: 90, dy: 16 };
      attachWindow();
      if (COMPOSE_TEMPLATES[label]) setComposeConnected(true);
      return;
    }
    setNodes(ns => [...ns, { id, x, y, w: 200, color, title: label,
      titleColor: { "#B2CE00": "#5F6E00", "#06b6d4": "#0E7490", "#f59e0b": "#B45309", "#22c55e": "#15803D" }[color],
      configs: [{ label: "参数", type: "text", value: "默认配置" }],
      inputs: [{}], outputs: [{}] }]);
    if (label && label.indexOf("合成") >= 0) setComposeConnected(true);
    drag.current = { id, dx: 90, dy: 16 };
    attachWindow();
  };

  return (
    <div style={{ position: "relative", height: "100vh", overflow: "hidden" }}>
      {/* 悬浮顶栏·左（Figma 式胶囊）*/}
      <div style={{ position: "absolute", top: 18, left: 18, zIndex: 20, display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {onBack && (
              <button onClick={onBack} title="返回画布"
                style={{ width: 30, height: 30, borderRadius: "50%", border: "none",
                         background: "transparent", cursor: "pointer", display: "flex", alignItems: "center",
                         justifyContent: "center", color: "#16180F", flexShrink: 0 }}
                onMouseEnter={e => e.currentTarget.style.background = "#F6F7F1"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
              </button>
            )}
            <div style={{ fontSize: 14, fontWeight: 700, fontFamily: "var(--font-cjk)" }}>618 化妆品海报工作流</div>
            <button title="重命名项目"
              style={{ width: 28, height: 28, borderRadius: 7, border: "none", background: "transparent",
                       cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
              onMouseEnter={e => e.currentTarget.style.background = "#F6F7F1"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              <span style={{ display: "inline-block", width: 18, height: 18, background: "#7E8273",
                             WebkitMaskImage: "url(assets/rail/rename.png)", maskImage: "url(assets/rail/rename.png)",
                             WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat",
                             WebkitMaskPosition: "center", maskPosition: "center",
                             WebkitMaskSize: "contain", maskSize: "contain" }} />
            </button>
          </div>
          <span style={{ fontSize: 12, color: "#5E6253", fontFamily: "var(--font-cjk)", whiteSpace: "nowrap", paddingLeft: onBack ? 36 : 0 }}>更新于 7月22日</span>
        </div>
      </div>

      {/* 悬浮顶栏·右 */}
      <div style={{ position: "absolute", top: 18, right: 18, zIndex: 20, height: 52, display: "flex", alignItems: "center", gap: 0 }}>
        <div style={{ height: 52, display: "flex", alignItems: "center", gap: 8,
                      background: "#fff", border: "1px solid #E1E3D8", borderRadius: 9999,
                      boxShadow: "0 2px 8px rgba(20,22,14,0.05)", padding: "0 8px" }}>
          <button title="历史记录"
            style={{ width: 36, height: 36, borderRadius: "50%", border: "none", background: "transparent",
                     cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                     color: "#5E6253", flexShrink: 0 }}
            onMouseEnter={e => e.currentTarget.style.background = "#F6F7F1"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v5h5"/><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/><path d="M12 7v5l4 2"/></svg>
          </button>
          <div style={{ width: 1, height: 22, background: "#E7E9DF" }} />
          <button style={{ padding: "9px 18px", borderRadius: 9999, border: "none",
                           background: "transparent", fontSize: 12, fontWeight: 600, cursor: "pointer",
                           fontFamily: "var(--font-cjk)", color: "#16180F" }}
            onMouseEnter={e => e.currentTarget.style.background = "#F6F7F1"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>发布模版</button>
          <button onClick={() => { if (composeConnected) setRunning(r => !r); }}
            disabled={!composeConnected}
            title={composeConnected ? "" : "请先连接一个「合成」节点"}
            style={{ padding: "10px 18px", borderRadius: 9999, border: "none",
                     background: !composeConnected ? "#EDEFE6" : "#E7FA85",
                     color: !composeConnected ? "#A9AC9C" : "#0C0D0A",
                     fontSize: 12, fontWeight: 700, cursor: composeConnected ? "pointer" : "not-allowed",
                     display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-cjk)" }}>
            {running ? "暂停" : "开始运行"}
            {!running && (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 2 }}>
                <svg width="16" height="16" viewBox="0 0 24.878 25.878" fill="none" style={{ display: "block", flexShrink: 0, color: "#0C0D0A" }}>
                  <g transform="matrix(0.999981,-0.006181,0.006181,0.999981,-0.092757,0.055913)">
                    <path d="M0 2.904C0 4.5079999 1.3 5.809 2.904 5.809C4.5079999 5.809 5.809 4.5079999 5.809 2.904C5.809 1.3 4.5079999 0 2.904 0C1.3 0 0 1.3 0 2.904Z" fill="currentColor" transform="translate(9, 15.036)" />
                  </g>
                  <g transform="matrix(0.784703,0.619872,-0.619872,0.784703,3.723803,-6.721379)">
                    <path d="M0 1.767C-0.014 0.65399998 1.02 -0.18700001 2.1289999 0.035999998L15.582 2.7449999C17.302999 3.0910001 17.518999 5.4250002 15.89 6.0710001L11.426 7.8439999C11.045 7.9949999 10.607 7.8860002 10.345 7.5739999L9.8219995 6.9520001C8.743 5.6669998 6.809 5.487 5.5029998 6.5489998C4.198 7.6110001 4.0139999 9.5129995 5.0939999 10.797L5.7119999 11.534C5.974 11.845 6.0009999 12.288 5.7779999 12.628L3.438 16.198C2.4860001 17.65 0.197 17.003 0.17399999 15.275L0 1.767Z" fill="currentColor" transform="translate(11.538, 2)" />
                  </g>
                </svg>
                10
              </span>
            )}
          </button>
        </div>
        <div style={{ width: 1, height: 22, background: "#E1E3D8", margin: "0 0 0 12px" }} />
        <button title="我的积分：1,280"
          style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 12px", borderRadius: 8,
                   border: "none", background: "transparent", cursor: "pointer", fontFamily: "var(--font-sans)",
                   transition: "background .15s" }}
          onMouseEnter={e => { e.currentTarget.style.background = "#EDEFE6"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
          <svg width="22" height="22" viewBox="0 0 24.878 25.878" fill="none" style={{ display: "block", flexShrink: 0, color: "#5E6253" }}>
            <g transform="matrix(0.999981,-0.006181,0.006181,0.999981,-0.092757,0.055913)">
              <path d="M0 2.904C0 4.5079999 1.3 5.809 2.904 5.809C4.5079999 5.809 5.809 4.5079999 5.809 2.904C5.809 1.3 4.5079999 0 2.904 0C1.3 0 0 1.3 0 2.904Z" fill="currentColor" transform="translate(9, 15.036)" />
            </g>
            <g transform="matrix(0.784703,0.619872,-0.619872,0.784703,3.723803,-6.721379)">
              <path d="M0 1.767C-0.014 0.65399998 1.02 -0.18700001 2.1289999 0.035999998L15.582 2.7449999C17.302999 3.0910001 17.518999 5.4250002 15.89 6.0710001L11.426 7.8439999C11.045 7.9949999 10.607 7.8860002 10.345 7.5739999L9.8219995 6.9520001C8.743 5.6669998 6.809 5.487 5.5029998 6.5489998C4.198 7.6110001 4.0139999 9.5129995 5.0939999 10.797L5.7119999 11.534C5.974 11.845 6.0009999 12.288 5.7779999 12.628L3.438 16.198C2.4860001 17.65 0.197 17.003 0.17399999 15.275L0 1.767Z" fill="currentColor" transform="translate(11.538, 2)" />
            </g>
          </svg>
          <span style={{ fontSize: 16, fontWeight: 700, letterSpacing: -0.3, lineHeight: 1, color: "#656565", fontFamily: "\"PingFang SC\"" }}>280</span>
        </button>
      </div>

      {/* 画布 + 节点面板 */}
      <div style={{ position: "absolute", inset: 0, display: "flex", overflow: "hidden" }}>
        {/* 左侧：节点库（窄图标栏 + 二级弹出）*/}
        <NodeLibraryRail accent={accent} onAddCompose={() => setComposeConnected(true)} onSpawn={beginSpawnDrag} />

        {/* 画布区 */}
        <div ref={canvasRef} onPointerDown={(e) => { if (e.target.dataset && e.target.dataset.wfbg) onBgDown(e); }}
             style={{ flex: 1, position: "relative", overflow: "hidden",
                      background: "#F6F7F1",
                      backgroundImage: "radial-gradient(circle, #E0E2D8 1px, transparent 1px)",
                      backgroundSize: `${20 * view.scale}px ${20 * view.scale}px`,
                      backgroundPosition: `${view.tx}px ${view.ty}px`,
                      cursor: pan.current ? "grabbing" : "grab",
                      touchAction: "none" }}
             data-wfbg="1">
          {/* 世界层（随平移/缩放变换）*/}
          <div data-wfbg="1" style={{ position: "absolute", inset: 0,
                      transform: `translate(${view.tx}px, ${view.ty}px) scale(${view.scale})`,
                      transformOrigin: "0 0" }}>
            {/* SVG 连线层 */}
            <svg style={{ position: "absolute", left: 0, top: 0, width: 6000, height: 4000, overflow: "visible", pointerEvents: "none" }}>
              <g style={{ pointerEvents: "auto" }}>
              {edges.map((e, i) => {
                const f = outPos(e.fromN, e.fromI), t = inPos(e.toN, e.toI);
                return <WfEdge key={i} from={f} to={t} color={e.color}
                  onDelete={() => setEdges(es => es.filter((_, j) => j !== i))} />;
              })}
              {conn && (() => { const f = outPos(conn.fromN, conn.fromI);
                return <WfEdge from={f} to={{ x: conn.x, y: conn.y }} color={conn.color || accent} dim />; })()}
              </g>
            </svg>
            {/* 节点层 */}
            {nodes.map(n => n.kind === "input"
              ? <WfInputNode key={n.id} node={n} onNodeDown={onNodeDown} onPortDown={onPortDown}
                  onPortUp={onPortUp} connectingFrom={!!conn} />
              : <WfNode key={n.id} node={n} accent={accent}
                  onNodeDown={onNodeDown} onPortDown={onPortDown} onPortUp={onPortUp} connectingFrom={!!conn} />)}
          </div>

          {/* 小地图 + 缩放控件 */}
          {(() => {
            const MM_W = 168, MM_H = 112, PAD = 12;
            // 计算所有节点的包围盒
            let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
            nodes.forEach(n => { const w = n.w || 180, h = 120;
              minX = Math.min(minX, n.x); minY = Math.min(minY, n.y);
              maxX = Math.max(maxX, n.x + w); maxY = Math.max(maxY, n.y + h); });
            if (!isFinite(minX)) { minX = 0; minY = 0; maxX = 800; maxY = 600; }
            const bw = Math.max(maxX - minX, 300), bh = Math.max(maxY - minY, 200);
            const mscale = Math.min((MM_W - PAD * 2) / bw, (MM_H - PAD * 2) / bh);
            const ox = PAD - minX * mscale + ((MM_W - PAD * 2) - bw * mscale) / 2;
            const oy = PAD - minY * mscale + ((MM_H - PAD * 2) - bh * mscale) / 2;
            // 视口矩形（画布可见区在模型坐标系的映射）
            const r = canvasRef.current ? canvasRef.current.getBoundingClientRect() : { width: 800, height: 600 };
            const vx = (-view.tx) / view.scale, vy = (-view.ty) / view.scale;
            const vw = r.width / view.scale, vh = r.height / view.scale;
            const onMini = (e) => {
              const mr = e.currentTarget.getBoundingClientRect();
              const mx = (e.clientX - mr.left - ox) / mscale, my = (e.clientY - mr.top - oy) / mscale;
              setView({ scale: view.scale, tx: r.width / 2 - mx * view.scale, ty: r.height / 2 - my * view.scale });
            };
            return (
              <div style={{ position: "absolute", right: 16, bottom: 16, display: "flex", alignItems: "flex-end", gap: 10 }}>
                {/* 竖向控件条 */}
                <div style={{ display: "flex", flexDirection: "column", gap: 4, background: "#fff",
                              borderRadius: 12, padding: 4, border: "1px solid #E1E3D8", boxShadow: "0 2px 8px rgba(20,22,14,0.06)" }}>
                  <button onClick={() => zoomBy(1.2)} title="放大" style={ctrlBtn}>+</button>
                  <button onClick={() => zoomBy(1 / 1.2)} title="缩小" style={ctrlBtn}>−</button>
                  <button onClick={resetView} title="重置视图" style={ctrlBtn}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>
                  </button>
                </div>
                {/* 小地图 */}
                <div style={{ background: "#fff", borderRadius: 12, padding: 6, border: "1px solid #E1E3D8",
                              boxShadow: "0 2px 8px rgba(20,22,14,0.06)" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 4px 5px" }}>
                    <span style={{ fontSize: 10.5, color: "#A9AC9C", fontFamily: "var(--font-cjk)" }}>小地图</span>
                    <span style={{ fontSize: 10.5, color: "#7E8273", fontFamily: "var(--font-cjk)" }}>{Math.round(view.scale * 100)}%</span>
                  </div>
                  <div onPointerDown={onMini} style={{ position: "relative", width: MM_W, height: MM_H,
                                background: "#FBFCF8", borderRadius: 8, overflow: "hidden", cursor: "pointer" }}>
                    {nodes.map(n => (
                      <div key={n.id} style={{ position: "absolute",
                        left: n.x * mscale + ox, top: n.y * mscale + oy,
                        width: (n.w || 180) * mscale, height: 120 * mscale,
                        background: "#D2D5CB", borderRadius: 2 }} />
                    ))}
                    {/* 视口矩形：框内保持明亮，框外用半透明暗层压暗 */}
                    <div style={{ position: "absolute", left: vx * mscale + ox, top: vy * mscale + oy,
                      width: vw * mscale, height: vh * mscale,
                      borderRadius: 3, border: "1px solid rgba(255,255,255,0.9)",
                      boxShadow: "0 0 0 9999px rgba(20,22,14,0.16)", pointerEvents: "none" }} />
                  </div>
                </div>
              </div>
            );
          })()}

          {/* 运行指示 */}
          {running && (
            <div style={{ position: "absolute", left: 16, top: 16, padding: "8px 14px",
                          background: "#fff", borderRadius: 10, border: "1px solid #E1E3D8",
                          fontSize: 12, color: "#16180F", display: "flex",
                          alignItems: "center", gap: 8, boxShadow: "0 4px 16px rgba(20,22,14,0.08)" }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e",
                            animation: "pulse 1.4s ease-in-out infinite" }} />
              <style>{`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }`}</style>
              工作流执行中 · 已完成 2 / 6 节点
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

window.WorkflowEditor = WorkflowPage;

// —— 默认封面 —— 工作流未运行、无生成结果时的占位封面：迷你工作流画布预览
const DefaultCover = () => (
  <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden",
                background: "#EDEEE8",
                backgroundImage: "radial-gradient(#DADDD2 1px, transparent 1.3px)",
                backgroundSize: "16px 16px" }}>
    {/* 中心柔光 */}
    <div style={{ position: "absolute", left: "50%", top: "48%", width: "78%", height: "78%",
                  transform: "translate(-50%,-50%)", borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(207,239,0,0.16) 0%, rgba(207,239,0,0) 68%)" }} />
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet"
         style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <defs>
        <filter id="dcShadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#1E2A0E" floodOpacity="0.08" />
        </filter>
      </defs>
      {/* 连线 */}
      <path d="M138 101 H182" fill="none" stroke="#CDD3BD" strokeWidth="2" strokeLinecap="round" />
      {/* 萤火虫流光点 */}
      <circle cx="160" cy="101" r="5.5" fill="#CFEF00" opacity="0.35" />
      <circle cx="160" cy="101" r="2.6" fill="#B2CE00" />
      {/* 左节点 */}
      <g filter="url(#dcShadow)">
        <rect x="52" y="74" width="86" height="54" rx="12" fill="#fff" stroke="#E4E7DA" strokeWidth="1.4" />
        <rect x="64" y="88" width="50" height="6" rx="3" fill="#CFEF00" opacity="0.5" />
        <rect x="64" y="102" width="62" height="5" rx="2.5" fill="#E7EADE" />
        <rect x="64" y="113" width="40" height="5" rx="2.5" fill="#EDEFE6" />
      </g>
      <circle cx="138" cy="101" r="3.4" fill="#fff" stroke="#BFC6AE" strokeWidth="1.6" />
      {/* 右节点 */}
      <g filter="url(#dcShadow)">
        <rect x="182" y="74" width="86" height="54" rx="12" fill="#fff" stroke="#E4E7DA" strokeWidth="1.4" />
        <rect x="194" y="88" width="40" height="6" rx="3" fill="#D8DCCB" />
        <rect x="194" y="102" width="62" height="5" rx="2.5" fill="#E7EADE" />
        <rect x="194" y="113" width="48" height="5" rx="2.5" fill="#EDEFE6" />
      </g>
      <circle cx="182" cy="101" r="3.4" fill="#fff" stroke="#BFC6AE" strokeWidth="1.6" />
    </svg>
  </div>
);

// —— 「我的项目」画廊页 —— 画布入口先进此页,点项目卡再进工作流编辑器
const WF_CATS = ["运动户外", "女装服饰", "家具家电"];
const WF_STYLES = ["户外实拍", "法式简约", "奶油风", "街拍风", "日式原木", "复古胶片"];
const WfFilterSelect = ({ label, value, options, onChange }) => {
  const [open, setOpen] = React.useState(false);
  const ALL = "全部";
  const items = [ALL, ...options];
  return (
    <div style={{ position: "relative", flexShrink: 0 }}
         onMouseEnter={() => setOpen(true)}
         onMouseLeave={() => setOpen(false)}>
      <button style={{ height: 32, padding: "0 11px", borderRadius: 8,
                       border: "1px solid " + (open ? "#CDD0C2" : "#E1E3D8"),
                       background: open ? "#F6F7F1" : "#fff",
                       fontSize: 12, color: "#14160E", cursor: "pointer",
                       display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-cjk)",
                       whiteSpace: "nowrap" }}>
        {value === ALL ? label : value}
        <span style={{ display: "flex", color: "#7E8273",
                       transform: open ? "rotate(180deg)" : "none", transition: "transform .18s ease" }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6"/></svg>
        </span>
      </button>
      {open && (
        <div style={{ position: "absolute", top: "100%", left: 0, minWidth: 160, paddingTop: 8, zIndex: 60 }}>
          <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E1E3D8",
                        boxShadow: "0 16px 44px rgba(20,22,14,0.18)", padding: 6 }}>
            {items.map(o => {
              const active = value === o;
              return (
                <button key={o} onClick={() => { onChange(o); setOpen(false); }}
                  style={{ width: "100%", padding: "8px 10px", marginTop: 4, borderRadius: 8, border: "none",
                           background: active ? "#F2F3EC" : "transparent", cursor: "pointer",
                           display: "flex", alignItems: "center", gap: 9, fontFamily: "var(--font-cjk)",
                           fontSize: 13, color: "#14160E", textAlign: "left" }}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.background = "#F6F7F1"; }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}>
                  <span style={{ flex: 1 }}>{o === ALL ? label : o}</span>
                  {active && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16180F" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 6"/></svg>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
// 「我的画布」示例数据
const WF_PROJECTS = (() => {
  const covers = ["home-feed-min/w1.jpg", "home-feed-min/s5.jpg", null, "home-feed-min/s1.jpg", "home-feed-min/w4.jpg", null, "home-feed-min/w7.jpg", null, "home-feed-min/w9.jpg", "home-feed-min/h1.jpg", null, "home-feed-min/w5.jpg", null, "home-feed-min/w10.jpg"];
  const titles = ["珠宝 1", "未命名", "未命名", "珠宝 1", "评价批量跑", "未命名", "未命名", "未命名", "未命名", "未命名", "未命名", "未命名", "未命名", "未命名"];
  const dates = ["2026-05-28 17:16:16","2026-05-27 07:03:13","2026-05-27 10:39:30","2026-05-20 19:06:04","2026-05-19 20:15:07","2026-05-20 17:27:19","2026-05-19 05:57:08","2026-05-18 09:57:30","2026-05-18 09:56:26","2026-05-17 14:22:11","2026-05-16 08:30:45","2026-05-15 11:12:33","2026-05-14 16:40:02","2026-05-13 09:08:17"];
  return Array.from({ length: 14 }).map((_, i) => ({
    id: 286 - i, cover: covers[i % covers.length], title: titles[i], date: dates[i],
    cat: WF_CATS[i % WF_CATS.length], style: WF_STYLES[i % WF_STYLES.length],
  }));
})();
// 「模板列表」示例数据
const TPL_LIST = [
  ["多姿势v2测试", "2026-07-02 22:25:13", "w2.jpg"],
  ["美妆护肤_行业服饰模版", "2026-06-30 17:05:27", "w3.jpg"],
  ["四宫格女生展示项链", "2026-06-30 14:36:37", "w6.jpg"],
  ["左滑帮我戴上项链", "2026-06-29 22:05:05", "w8.jpg"],
  ["四宫格女士展示戒指", "2026-06-29 22:03:45", "h2.jpg"],
  ["服美首焦图片测试V1", "2026-06-26 18:14:11", "h3.jpg"],
  ["棚拍模特品牌感视频展示模板", "2026-06-26 16:13:04", "w1.jpg"],
  ["ugc手表四宫格女生", "2026-06-26 16:01:28", "s2.jpg"],
  ["场景自适应三分图穿搭", "2026-06-26 15:38:39", "s3.jpg"],
  ["日常百搭文胸摆拍模版", "2026-06-26 14:51:27", "h4.jpg"],
  ["女生简约手表UGC摆拍模版", "2026-06-26 14:34:31", "w4.jpg"],
  ["运动风鞋履创意摄影模版", "2026-06-26 14:19:33", "s4.jpg"],
  ["户外街景对镜拍连衣裙视频笔记", "2026-06-26 13:59:18", "w5.jpg"],
  ["户外露营", "2026-06-26 13:00:54", "s5.jpg"],
  ["牵手服装展示模版", "2026-06-26 11:15:08", "w7.jpg"],
  ["室外生命力感运动风", "2026-06-26 10:32:11", "s6.jpg"],
  ["宜家男上衣", "2026-06-25 23:16:23", "h5.jpg"],
  ["户外街景对镜拍连衣裙视频笔记", "2026-06-25 18:28:27", "w9.jpg"],
  ["拍立得相纸风格625", "2026-06-25 18:15:10", "w10.jpg"],
  ["开车穿搭视频模版", "2026-06-25 17:54:36", "s7.jpg"],
].map(([title, date, img], i) => ({
  id: 51230 - i * 7, title, date, cover: "home-feed-min/" + img,
  cat: WF_CATS[i % WF_CATS.length], style: WF_STYLES[i % WF_STYLES.length],
}));
// 查询状态：单一搜索框（名称 / ID，实时）+ 类目/风格筛选
const useCanvasFilter = (items) => {
  const [query, setQuery] = React.useState("");
  const [catF, setCatF] = React.useState("全部");
  const [styleF, setStyleF] = React.useState("全部");
  const q = query.trim();
  const qId = q.replace(/^[#＃]|^id\s*/i, "");
  const filtered = items.filter(p =>
    (catF === "全部" || p.cat === catF) &&
    (styleF === "全部" || p.style === styleF) &&
    (!q || p.title.includes(q) || (qId && String(p.id).includes(qId)))
  );
  return { filtered, toolbar: { query, setQuery, catF, setCatF, styleF, setStyleF } };
};
// 紧凑查询条：类目 | 风格 | 搜索（名称 / ID），右对齐
const CanvasToolbar = ({ noun, query, setQuery, catF, setCatF, styleF, setStyleF }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
    <WfFilterSelect label="全部类目" value={catF} options={WF_CATS} onChange={setCatF} />
    <div style={{ position: "relative", width: 300 }}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A9AC9C" strokeWidth="2" strokeLinecap="round"
        style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
        <circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/>
      </svg>
      <input placeholder={"搜索" + noun + "名称 / ID"} value={query} onChange={e => setQuery(e.target.value)}
        style={{ width: "100%", height: 32, padding: "0 14px 0 40px",
                 borderRadius: 9999, border: "1px solid #E1E3D8", background: "#fff", outline: "none",
                 fontSize: 13.5, color: "#14160E", fontFamily: "var(--font-cjk)" }} />
    </div>
  </div>
);
// 共用「类目标签」（我的画布已移除，模板列表沿用同一样式）
const CatTag = ({ t }) => (
  <span style={{ fontSize: 10.5, fontWeight: 600, color: "#7E8273", background: "#F0F2E8", whiteSpace: "nowrap", flexShrink: 0,
                 borderRadius: 999, padding: "1px 8px", fontFamily: "var(--font-cjk)" }}>{t}</span>
);
// 「我的画布」单张卡片（hover 显示「...」；hover/点击弹出二级浮窗：重命名 / 删除）
const MyCanvasCard = ({ p, onOpen }) => {
  const [hover, setHover] = React.useState(false);
  const [menu, setMenu] = React.useState(false);
  const [moreHover, setMoreHover] = React.useState(false);
  const hoverTimer = React.useRef(null);
  const closeTimer = React.useRef(null);
  const menuMode = React.useRef(null); // 'hover' | 'click'
  const menuItems = [
    { k: "rename", label: "重命名" },
    { k: "delete", label: "删除", danger: true },
  ];
  return (
    <div onClick={onOpen}
      onMouseEnter={e => { setHover(true); e.currentTarget.style.boxShadow = "0 12px 28px rgba(20,22,14,0.12)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
      onMouseLeave={e => { setHover(false); e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "none"; }}
      style={{ position: "relative", zIndex: menu ? 50 : 1, borderRadius: 16, cursor: "pointer", background: "#fff",
               border: "1px solid #E1E3D8", transition: "box-shadow .16s, transform .16s" }}>
      <div style={{ position: "relative", aspectRatio: "1/1", overflow: "hidden", borderRadius: "16px 16px 0 0", background: "#EDEFE6" }}>
        {p.cover
          ? <img src={p.cover} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          : <DefaultCover />}
      </div>
      {/* 「...」更多操作 */}
      <div title="更多操作"
        onClick={e => { e.stopPropagation(); clearTimeout(hoverTimer.current); clearTimeout(closeTimer.current); menuMode.current = "click"; setMenu(m => !m); }}
        onMouseEnter={() => { setMoreHover(true); clearTimeout(closeTimer.current); clearTimeout(hoverTimer.current); hoverTimer.current = setTimeout(() => { menuMode.current = "hover"; setMenu(true); }, 120); }}
        onMouseLeave={() => { setMoreHover(false); clearTimeout(hoverTimer.current); if (menuMode.current === "hover") { clearTimeout(closeTimer.current); closeTimer.current = setTimeout(() => setMenu(false), 200); } }}
        style={{ position: "absolute", top: 10, right: 10, width: 30, height: 30, borderRadius: 8,
                 background: (moreHover || menu) ? "#fff" : "rgba(255,255,255,0.92)", boxShadow: "0 2px 8px rgba(20,22,14,0.16)",
                 display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
                 color: "#43473A", opacity: (hover || menu) ? 1 : 0, transition: "opacity .15s, background .12s" }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>
        {menu && (
          <div onClick={e => e.stopPropagation()}
            onMouseEnter={() => { clearTimeout(closeTimer.current); }}
            onMouseLeave={() => { if (menuMode.current === "hover") { clearTimeout(closeTimer.current); closeTimer.current = setTimeout(() => setMenu(false), 200); } }}
            style={{ position: "absolute", top: 34, right: 0, zIndex: 60, minWidth: 124,
              background: "#fff", border: "1px solid #E1E3D8", borderRadius: 10,
              boxShadow: "0 12px 32px rgba(20,22,14,0.14)", padding: 6 }}>
            {menuItems.map(mi => (
              <div key={mi.k} onClick={e => { e.stopPropagation(); setMenu(false); }}
                style={{ display: "flex", alignItems: "center", gap: 9, padding: "8px 12px", borderRadius: 7,
                  fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "var(--font-cjk)",
                  color: mi.danger ? "#E8453C" : "#16180F" }}
                onMouseEnter={e => e.currentTarget.style.background = mi.danger ? "#FCE9E7" : "#F6F7F1"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                {mi.k === "rename" && <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>}
                {mi.k === "delete" && <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/></svg>}
                {mi.label}
              </div>
            ))}
          </div>
        )}
      </div>
      <div style={{ padding: "11px 12px 13px" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#16180F", fontFamily: "var(--font-cjk)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.title}</div>
        <div style={{ fontSize: 11, color: "#A9AC9C", fontFamily: "var(--font-cjk)", marginTop: 7 }}>更新于 {p.date}</div>
      </div>
    </div>
  );
};
// 「我的画布」网格（一行 6 个，封面保持 1:1）
const MyCanvasGrid = ({ onOpen, filtered }) => {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 18 }}>
          {/* 新建项目 */}
          <div onClick={onOpen}
            style={{ borderRadius: 16, overflow: "hidden", cursor: "pointer", background: "#fff",
                     border: "1px solid #E1E3D8", transition: "box-shadow .16s, transform .16s" }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 12px 28px rgba(20,22,14,0.12)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "none"; }}>
            <div style={{ aspectRatio: "1/1", display: "flex", alignItems: "center", justifyContent: "center",
                          background: "#FCFDF8", color: "#A9AC9C" }}>
              <IconPlus size={32} stroke={1.6} />
            </div>
            <div style={{ padding: "11px 12px 13px" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#16180F", fontFamily: "var(--font-cjk)" }}>新建画布</div>
              <div style={{ fontSize: 11, color: "#A9AC9C", marginTop: 7, fontFamily: "var(--font-cjk)" }}>新建流程 批量产内容～</div>
            </div>
          </div>
          {/* 已有项目 */}
          {filtered.map((p, i) => (
            <MyCanvasCard key={i} p={p} onOpen={onOpen} />
          ))}
    </div>
  );
};

// 「我的画布」全部 —— 二级页（点击「更多画布」进入）
const AllCanvasPage = ({ onOpen, onBack }) => (
  <div style={{ height: "100vh", overflowY: "auto", width: "100%", background: "#F6F7F1" }}>
    <div style={{ padding: "0 40px 64px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "28px 0 0" }}>
        <button onClick={onBack}
          style={{ display: "flex", alignItems: "center", gap: 6, border: "none", background: "transparent", cursor: "pointer",
                   color: "#14160E", fontSize: 15, fontWeight: 600, fontFamily: "var(--font-cjk)", padding: 0 }}
          onMouseEnter={e => { e.currentTarget.style.opacity = 0.7; }}
          onMouseLeave={e => { e.currentTarget.style.opacity = 1; }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
          返回
        </button>
        <span style={{ width: 1, height: 16, background: "#D8DACE" }} />
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, margin: 0, color: "#14160E" }}>我的画布</h1>
      </div>
      <div style={{ marginTop: 28 }}>
        <MyCanvasGrid onOpen={onOpen} filtered={WF_PROJECTS} />
      </div>
      <div style={{ textAlign: "center", color: "#A9AC9C", fontSize: 13, marginTop: 44, fontFamily: "var(--font-cjk)" }}>没有更多了</div>
    </div>
  </div>
);

// —— 创意画布页：我的画布（一行预览 + 更多跳转二级页）+ 模板列表（筛选右对齐） ——
const CanvasGalleryPage = ({ onOpen }) => {
  const [view, setView] = React.useState("main");
  const [query, setQuery] = React.useState("");
  const [catF, setCatF] = React.useState("全部");
  const [styleF, setStyleF] = React.useState("全部");
  const apply = (items) => {
    const q = query.trim();
    const qId = q.replace(/^[#＃]|^id\s*/i, "");
    return items.filter(p =>
      (catF === "全部" || p.cat === catF) &&
      (styleF === "全部" || p.style === styleF) &&
      (!q || p.title.includes(q) || (qId && String(p.id).includes(qId)))
    );
  };
  const tpl = apply(TPL_LIST);
  const minePreview = WF_PROJECTS.slice(0, 5);
  if (view === "all") return <AllCanvasPage onOpen={onOpen} onBack={() => setView("main")} />;
  return (
    <div style={{ height: "100vh", overflowY: "auto", width: "100%", background: "#F6F7F1" }}>
      <div style={{ padding: "0 40px 64px" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 700, margin: 0, padding: "28px 0 0", color: "#14160E" }}>创意画布</h1>
        {/* 我的画布 */}
        <div style={{ display: "flex", alignItems: "center", margin: "24px 0 16px" }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0, color: "#14160E", fontFamily: "var(--font-cjk)" }}>我的画布</h2>
          <div style={{ flex: 1 }} />
          <button onClick={() => setView("all")}
            style={{ border: "none", background: "transparent", color: "#5E6253", fontSize: 13, cursor: "pointer", fontFamily: "var(--font-cjk)", display: "flex", alignItems: "center", gap: 4 }}
            onMouseEnter={e => { e.currentTarget.style.color = "#14160E"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "#5E6253"; }}>
            更多画布
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
          </button>
        </div>
        <MyCanvasGrid onOpen={onOpen} filtered={minePreview} />
        {/* 模板列表 —— 标题右侧右对齐的筛选 + 搜索 */}
        <div style={{ display: "flex", alignItems: "center", margin: "44px 0 16px", gap: 16 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0, color: "#14160E", fontFamily: "var(--font-cjk)" }}>模板列表</h2>
          <div style={{ flex: 1 }} />
          <CanvasToolbar noun="模板" query={query} setQuery={setQuery} catF={catF} setCatF={setCatF} styleF={styleF} setStyleF={setStyleF} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 24 }}>
          {tpl.map(t => (
            <div key={t.id} onClick={onOpen}
              style={{ borderRadius: 16, overflow: "hidden", cursor: "pointer", background: "#fff",
                       border: "1px solid #E1E3D8", transition: "box-shadow .16s, transform .16s" }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 12px 28px rgba(20,22,14,0.12)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "none"; }}>
              <div style={{ aspectRatio: "1/1", overflow: "hidden", background: "#EDEFE6" }}>
                <img src={t.cover} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div style={{ padding: "14px 14px 16px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: "#16180F", fontFamily: "var(--font-cjk)", flex: 1,
                                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t.title}</span>
                  <CatTag t={t.cat} />
                </div>
                <div style={{ display: "flex", alignItems: "center", marginTop: 8 }}>
                  <span style={{ fontSize: 11.5, color: "#A9AC9C", fontFamily: "var(--font-cjk)", flex: 1 }}>发布于 {t.date}</span>
                  <span style={{ fontSize: 10.5, color: "#A9AC9C", fontFamily: "var(--font-mono, monospace)", flexShrink: 0 }}>ID {t.id}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// —— 画布 Hub：先画廊,点项目进编辑器；带 initial(来自「编辑模版」)则直接进编辑器 ——
const CanvasHub = ({ accent, initial }) => {
  const [view, setView] = useStateWf(initial ? "editor" : "gallery");
  if (view === "editor") return (
    <div style={{ position: "fixed", inset: 0, zIndex: 60, background: "#F6F7F1" }}>
      <window.WorkflowEditor accent={accent} initial={initial} onBack={() => setView("gallery")} />
    </div>
  );
  return <CanvasGalleryPage onOpen={() => setView("editor")} />;
};
window.WorkflowPage = CanvasHub;
