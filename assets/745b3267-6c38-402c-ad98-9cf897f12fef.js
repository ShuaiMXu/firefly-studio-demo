/* global React, ReactDOM, Sidebar, HomePage, AgentPage, WorkflowPage, SkillsPage, FeedPage, AssetsHub, ProductionHub, useTweaks, TweaksPanel, TweakSection, TweakColor, TweakRadio, TweakToggle, TweakSelect */

// 萤火虫 AI · 创作工作台 —— App Shell + 路由 + Tweaks

const { useState, useEffect } = React;

// 默认 Tweak 值
const DEFAULTS = {
  accent: "#0C0D0A",
  density: 5,              // 瀑布流列数：4 / 5 / 6
  startRoute: "home",
};

// 主色调色板 —— 全部偏暗，保证在白底上有足够对比
const ACCENT_PALETTE = ["#0C0D0A", "#1f2937", "#7c3aed", "#0ea5e9", "#16a34a", "#dc2626", "#f59e0b"];
// 品牌固定的荧光黄绿（用于 badge / hero 高亮 / 装饰）
const LIME = "#CFEF00";

const App = () => {
  const { values, setTweak } = useTweaks(DEFAULTS);
  const [route, setRoute] = useState(values.startRoute || "home");
  const [pendingPrompt, setPendingPrompt] = useState(null);

  const accent = values.accent;

  // 当 startRoute tweak 改变时，跳转到对应页面
  // 守卫：tweak 初始未合并默认值时 values.startRoute 可能为 undefined，
  // 不可用它覆盖 route（否则路由变 undefined → 侧栏无激活态）
  useEffect(() => {
    if (values.startRoute) setRoute(values.startRoute);
  }, [values.startRoute]);

  // 从首页输入框 → 跳到对应模式页
  const sendPrompt = (text, mode) => {
    setPendingPrompt(text);
    if (mode === "agent") setRoute("agent");
    else if (mode === "workflow") setRoute("workflow");
    else if (mode === "skill") setRoute("skills");
  };

  const navigate = (key) => {
    setPendingPrompt(null);
    setRoute(key);
  };

  // 路由 → 页面
  let page = null;
  switch (route) {
    case "home":
      page = <HomePage accent={accent} density={values.density}
                       onAction={(w) => console.log("open work", w)}
                       sendPrompt={sendPrompt} />;
      break;
    case "feed":
    case "inspire":
      // 创意广场/灵感 已合并到首页瀑布流、在导航中隐藏；保留路由用于从品类入口作为广场详细页跳转
      page = <FeedPage accent={accent} onOpen={(w) => console.log("open work", w)} />;
      break;
    case "agent":
      // Agent 已合并到首页，但输入框 sendPrompt 会划过来进入对话模式
      page = <AgentPage accent={accent} initial={pendingPrompt}
                        key={pendingPrompt || "agent"} />;
      break;
    case "workflow":
      page = <WorkflowPage accent={accent} initial={pendingPrompt} />;
      break;
    case "skills":
      page = <SkillsPage accent={accent}
                          onUseSkill={(s) => { setPendingPrompt(s.name); setRoute("workflow"); }} />;
      break;
    case "mywork":
    case "assets":
      page = <AssetsHub accent={accent} />;
      break;
    case "production":
    case "label":
    case "review":
    case "publish":
    case "monitor":
      page = <ProductionHub accent={accent} />;
      break;
    default:
      page = <HomePage accent={accent} density={values.density}
                       sendPrompt={sendPrompt} />;
  }

  return (
    <>
      <div style={{ display: "flex", height: "100vh", background: "#F6F7F1" }}>
        <Sidebar currentRoute={route} onNav={navigate} />
        <main style={{ flex: 1, minWidth: 0, overflow: "hidden", display: "flex",
                       flexDirection: "column", background: "#F6F7F1" }}>
          {page}
        </main>
      </div>

      <TweaksPanel title="Tweaks">
        <TweakSection label="主题">
          <TweakColor label="品牌色"
                      value={values.accent}
                      options={ACCENT_PALETTE}
                      onChange={(v) => setTweak("accent", v)} />
        </TweakSection>

        <TweakSection label="布局">
          <TweakRadio label="瀑布流"
                      value={values.density}
                      options={[
                        { value: 4, label: "4 列" },
                        { value: 5, label: "5 列" },
                        { value: 6, label: "6 列" },
                      ]}
                      onChange={(v) => setTweak("density", v)} />
        </TweakSection>

        <TweakSection label="跳转">
          <TweakSelect label="当前页面"
                       value={route}
                       options={[
                         { value: "home", label: "首页" },
                         { value: "workflow", label: "画布" },
                         { value: "assets", label: "资产" },
                         { value: "production", label: "生产" },
                         { value: "skills", label: "Skill" },
                         { value: "agent", label: "Agent 对话（隐藏）" },
                         { value: "feed", label: "创意广场（隐藏）" },
                       ]}
                       onChange={(v) => { setTweak("startRoute", v); setRoute(v); }} />
        </TweakSection>
      </TweaksPanel>
    </>
  );
};

window.App = App;
(function(){
  var el = document.getElementById("root");
  if (!window.__appRoot) window.__appRoot = ReactDOM.createRoot(el);
  window.__appRoot.render(<App />);
})();
