/* global React */
// 简洁线性图标库（24px viewBox）+ 萤火虫吉祥物

const Icon = ({ d, size = 20, stroke = 1.6, fill = "none", style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor"
       strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {typeof d === "string" ? <path d={d} /> : d}
  </svg>
);

const IconHome = (p) => <Icon {...p} d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />;
const IconAgent = (p) => <Icon {...p} d={<>
  <circle cx="12" cy="12" r="3.2" />
  <path d="M12 4v2.2M12 17.8V20M4 12h2.2M17.8 12H20M6.3 6.3l1.6 1.6M16.1 16.1l1.6 1.6M6.3 17.7l1.6-1.6M16.1 7.9l1.6-1.6" />
</>} />;
const IconWorkflow = (p) => <Icon {...p} d={<>
  <rect x="3" y="3.5" width="6" height="5" rx="1.2" />
  <rect x="15" y="3.5" width="6" height="5" rx="1.2" />
  <rect x="9" y="15.5" width="6" height="5" rx="1.2" />
  <path d="M6 8.5v3a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-3M12 13.5v2" />
</>} />;
const IconSkill = (p) => <Icon {...p} d={<>
  <path d="M12 3l2.5 5.2L20 9l-4 3.9.9 5.6L12 16l-4.9 2.5L8 12.9 4 9l5.5-.8L12 3z" />
</>} />;
const IconFeed = (p) => <Icon {...p} d={<>
  <rect x="3" y="3" width="8" height="11" rx="1.5" />
  <rect x="13" y="3" width="8" height="6" rx="1.5" />
  <rect x="13" y="11" width="8" height="10" rx="1.5" />
  <rect x="3" y="16" width="8" height="5" rx="1.5" />
</>} />;
const IconInspire = (p) => <Icon {...p} d={<>
  <path d="M9 18h6M10 21h4" />
  <path d="M12 3a6 6 0 0 0-3.5 10.9c.5.4.9 1 1 1.6l.1.5h4.8l.1-.5c.1-.6.5-1.2 1-1.6A6 6 0 0 0 12 3z" />
</>} />;
const IconAsset = (p) => <Icon {...p} d={<>
  <path d="M3 7.5l9-4.5 9 4.5-9 4.5z" />
  <path d="M3 12l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5" />
</>} />;
const IconMyWork = (p) => <Icon {...p} d={<>
  <rect x="3" y="4" width="18" height="14" rx="2" />
  <path d="M3 9h18M7 13h4" />
</>} />;
const IconLabel = (p) => <Icon {...p} d={<>
  <path d="M3 12l9-9 9 9-9 9z" />
  <circle cx="9" cy="9" r="1.4" fill="currentColor" stroke="none" />
</>} />;
const IconReview = (p) => <Icon {...p} d={<>
  <rect x="3" y="4" width="18" height="16" rx="2" />
  <path d="M8 12l3 3 5-6" />
</>} />;
const IconPublish = (p) => <Icon {...p} d={<>
  <path d="M12 16V4M7 9l5-5 5 5" />
  <path d="M5 20h14" />
</>} />;
const IconMonitor = (p) => <Icon {...p} d={<>
  <path d="M3 17l5-6 4 4 4-7 5 8" />
  <path d="M3 21h18" />
</>} />;
// 生产（工厂/堆叠层 + 齿轮）
const IconProduction = (p) => <Icon {...p} d={<>
  <rect x="3" y="13" width="6" height="8" rx="1.5" />
  <rect x="10" y="9" width="6" height="12" rx="1.5" />
  <circle cx="19" cy="6" r="2.5" />
  <path d="M19 2.2v1.6M19 8.2v1.6M22.6 6h-1.6M17 6h-1.6" />
</>} />;
const IconSearch = (p) => <Icon {...p} d={<>
  <circle cx="11" cy="11" r="6.5" />
  <path d="M16 16l4.5 4.5" />
</>} />;
const IconBell = (p) => <Icon {...p} d={<>
  <path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2H4.5z" />
  <path d="M10 21h4" />
</>} />;
const IconPlus = (p) => <Icon {...p} d="M12 5v14M5 12h14" />;
const IconArrowUp = (p) => <Icon {...p} d="M12 19V5M6 11l6-6 6 6" />;
const IconArrowRight = (p) => <Icon {...p} d="M5 12h14M13 6l6 6-6 6" />;
const IconImage = (p) => <Icon {...p} d={<>
  <rect x="3" y="4" width="18" height="16" rx="2" />
  <circle cx="9" cy="10" r="1.8" />
  <path d="M21 16l-5-5L7 20" />
</>} />;
const IconVideo = (p) => <Icon {...p} d={<>
  <rect x="3" y="5" width="14" height="14" rx="2" />
  <path d="M17 10l4-2v8l-4-2z" />
</>} />;
const IconUpload = (p) => <Icon {...p} d={<>
  <path d="M21 15v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3" />
  <path d="M12 16V4M7 9l5-5 5 5" />
</>} />;
const IconClose = (p) => <Icon {...p} d="M6 6l12 12M18 6L6 18" />;
const IconChevronRight = (p) => <Icon {...p} d="M9 6l6 6-6 6" />;
const IconChevronDown = (p) => <Icon {...p} d="M6 9l6 6 6-6" />;
const IconSparkle = (p) => <Icon {...p} d={<>
  <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z" />
  <path d="M19 16l.6 1.8L21.5 18.5l-1.9.7L19 21l-.6-1.8L16.5 18.5l1.9-.7z" />
</>} />;
const IconHeart = (p) => <Icon {...p} d="M12 20s-7-4.5-9.5-9A4.7 4.7 0 0 1 12 6.2 4.7 4.7 0 0 1 21.5 11c-2.5 4.5-9.5 9-9.5 9z" />;
const IconBookmark = (p) => <Icon {...p} d="M6 4h12v17l-6-4-6 4z" />;
const IconMore = (p) => <Icon {...p} d={<>
  <circle cx="5" cy="12" r="1.2" fill="currentColor" stroke="none" />
  <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
  <circle cx="19" cy="12" r="1.2" fill="currentColor" stroke="none" />
</>} />;
const IconPlay = (p) => <Icon {...p} d="M7 4v16l13-8z" fill="currentColor" />;
const IconHeadset = (p) => <Icon {...p} d={<>
  <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
  <path d="M4 14a2 2 0 0 1 2-2h1v6H6a2 2 0 0 1-2-2z" />
  <path d="M20 14a2 2 0 0 0-2-2h-1v6h1a2 2 0 0 0 2-2z" />
  <path d="M20 16v1a3 3 0 0 1-3 3h-3" />
</>} />;
const IconSetting = (p) => <Icon {...p} d={<>
  <circle cx="12" cy="12" r="3" />
  <path d="M19.4 15a1.7 1.7 0 0 0 .4 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.4 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.6 1.7 1.7 0 0 0-1.9.4l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .4-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1.1 1.7 1.7 0 0 0-.4-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.4H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.4l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.4 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
</>} />;

// 萤火虫吉祥物 —— 圆滚滚的小虫子带光晕
const Firefly = ({ size = 56, glow = true }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{ display: "block" }}>
    <defs>
      <radialGradient id="ff-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fff7c2" stopOpacity="0.9" />
        <stop offset="40%" stopColor="#ffe066" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#ffe066" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="ff-body" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#3a2570" />
        <stop offset="100%" stopColor="#0f0a26" />
      </linearGradient>
      <linearGradient id="ff-tail" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff8a8" />
        <stop offset="100%" stopColor="#ffd24d" />
      </linearGradient>
    </defs>
    {glow && <circle cx="32" cy="44" r="22" fill="url(#ff-glow)" />}
    {/* wings */}
    <ellipse cx="20" cy="22" rx="9" ry="6" fill="#a468ff" opacity="0.65" transform="rotate(-20 20 22)" />
    <ellipse cx="44" cy="22" rx="9" ry="6" fill="#a468ff" opacity="0.65" transform="rotate(20 44 22)" />
    {/* body */}
    <ellipse cx="32" cy="32" rx="14" ry="16" fill="url(#ff-body)" />
    {/* eyes */}
    <ellipse cx="27" cy="29" rx="2.4" ry="3" fill="#fff" />
    <ellipse cx="37" cy="29" rx="2.4" ry="3" fill="#fff" />
    <circle cx="27.4" cy="29.6" r="1.2" fill="#0f0a26" />
    <circle cx="37.4" cy="29.6" r="1.2" fill="#0f0a26" />
    {/* smile */}
    <path d="M28 36c1.5 1.5 6.5 1.5 8 0" stroke="#fff" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    {/* tail glow */}
    <ellipse cx="32" cy="48" rx="6" ry="3.5" fill="url(#ff-tail)" />
    <circle cx="32" cy="48" r="2.2" fill="#fff8a8" />
  </svg>
);

// 萤火虫 logo —— 黑底圆形 + 荧光黄绿（静态 SVG）
const FireflyLogo = ({ size = 32 }) => (
  <img src="assets/logo.svg" alt="萤火虫 AI"
       width={size} height={size}
       style={{ display: "block", borderRadius: "50%" }} />
);

// 导航图标（来自 icon222.svg 切片）—— 直接以 img 显示深色字形，稳妥且各处一致
const NavMaskIcon = ({ src, size = 22 }) => (
  <img src={src} alt="" width={size} height={size}
       style={{ display: "block", objectFit: "contain" }} />
);
const IconNavHome   = (p) => <NavMaskIcon {...p} src="assets/nav/home2.png" />;
const IconNavCreate = (p) => <NavMaskIcon {...p} src="assets/nav/create7.png" />;
const IconNavCanvas = (p) => <NavMaskIcon {...p} src="assets/nav/canvas2.png" />;
const IconNavAssets = (p) => <NavMaskIcon {...p} src="assets/nav/assets2.png" />;
const IconNavReview = (p) => <NavMaskIcon {...p} src="assets/nav/review2.png" />;
const IconNavLabel  = (p) => <NavMaskIcon {...p} src="assets/nav/label.png?v=2" />;

Object.assign(window, {
  Icon, IconHome, IconAgent, IconWorkflow, IconSkill, IconFeed, IconInspire,
  IconAsset, IconMyWork, IconLabel, IconReview, IconPublish, IconMonitor, IconProduction,
  IconSearch, IconBell, IconPlus, IconArrowUp, IconArrowRight, IconImage,
  IconVideo, IconUpload, IconClose, IconChevronRight, IconChevronDown,
  IconSparkle, IconHeart, IconBookmark, IconMore, IconPlay, IconSetting, IconHeadset,
  Firefly, FireflyLogo,
  NavMaskIcon, IconNavHome, IconNavCreate, IconNavCanvas, IconNavAssets, IconNavReview, IconNavLabel,
});
