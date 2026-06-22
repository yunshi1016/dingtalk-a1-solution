import { useCallback, useEffect, useRef, useState } from "react";

const assetUrl = (filename) => `${import.meta.env.BASE_URL}assets/${filename}`;

const SOURCE_URL =
  "https://docs.dingtalk.com/i/nodes/m9bN7RYPWdlGjGOmUk6zPqZxWZd1wyK0";

const ASSETS = {
  brand: assetUrl("dingtalk-ai-work.png"),
  a1Hero: assetUrl("a1-hero.png"),
  a1Capabilities: assetUrl("a1-capabilities.png"),
  minutesProduct: assetUrl("ai-minutes-real.png"),
  tableSync: assetUrl("ai-table-real.png"),
  salesDashboard: assetUrl("sales-dashboard-real.png"),
  managerInsight: assetUrl("manager-insight-push.png"),
  salesNotification: assetUrl("sales-visit-notification.png"),
};

function Visual({ src, alt, className = "" }) {
  const [status, setStatus] = useState("loading");

  return (
    <figure className={`visual ${className} visual-${status}`}>
      {status === "loading" && <span className="visual-skeleton" aria-hidden="true" />}
      {status === "error" && (
        <span className="visual-error" role="img" aria-label={alt}>
          图片暂未载入
        </span>
      )}
      <img
        src={src}
        alt={alt}
        onLoad={() => setStatus("ready")}
        onError={() => setStatus("error")}
      />
    </figure>
  );
}

function BrandHeader({ label, meta = "销售客户经营解决方案" }) {
  return (
    <header className="brand-header">
      <img src={ASSETS.brand} alt="钉钉，AI 时代的工作方式" />
      <div>
        <span>{label}</span>
        <b>{meta}</b>
      </div>
    </header>
  );
}

function Slide({ children, className = "" }) {
  return <section className={`slide ${className}`}>{children}</section>;
}

const slides = [
  {
    title: "让每次客户沟通都进入销售闭环",
    duration: "30 秒",
    notes:
      "这套方案关注的不是录音设备、纪要工具和表格各自有什么功能，而是如何让一场客户沟通从现场开始，持续变成团队可用的客户事实、销售行动和管理依据。",
    transition: "先看今天的客户沟通，为什么很难真正进入管理闭环。",
    content: (
      <Slide className="slide-cover">
        <div className="cover-brand">
          <img src={ASSETS.brand} alt="钉钉，AI 时代的工作方式" />
          <span>DingTalk A1 + AI 听记 + AI 表格</span>
        </div>
        <div className="cover-layout">
          <div className="cover-copy">
            <p className="eyebrow">销售客户经营一体化方案</p>
            <h1>让每次客户沟通<br />都进入销售闭环</h1>
            <p className="cover-summary">
              从现场记录到客户洞察，再到团队行动与管理复盘。
            </p>
            <div className="cover-path" aria-label="方案路径">
              <span>真实沟通</span><i />
              <span>AI 洞察</span><i />
              <span>结构化数据</span><i />
              <span>销售行动</span>
            </div>
          </div>
          <Visual
            className="cover-visual"
            src={ASSETS.a1Hero}
            alt="DingTalk A1 智能录音设备与钉钉应用能力"
          />
        </div>
        <p className="source-stamp">方案内容依据用户提供的钉钉文档与产品素材整理</p>
      </Slide>
    ),
  },
  {
    title: "信息在三次交接中逐渐失真",
    duration: "1 分 20 秒",
    notes:
      "销售不是缺少沟通，而是沟通结果很难被准确接住。销售凭记忆补小记，主管通过二次转述理解客户，客户成功接手时又缺少上下文。每一次交接都在损失细节，也让管理动作越来越滞后。",
    transition: "解决问题的关键，是让同一份真实沟通贯穿记录、理解和行动。",
    content: (
      <Slide className="slide-friction">
        <BrandHeader label="现状冲突" />
        <div className="slide-heading friction-heading">
          <p className="eyebrow">真正的损失不只是时间</p>
          <h2>信息在三次交接中，<br />逐渐失真</h2>
        </div>
        <div className="friction-layout">
          <article className="friction-primary">
            <span>一线销售</span>
            <strong>沟通结束后，再凭记忆手写拜访记录</strong>
            <p>时间被重复记录占用，客户异议、顾虑和承诺容易遗漏。</p>
          </article>
          <div className="friction-secondary">
            <article>
              <span>销售主管</span>
              <strong>通过二次转述理解客户</strong>
              <p>无法及时听见真实反馈，也难以统一辅导尺度。</p>
            </article>
            <article>
              <span>客户成功</span>
              <strong>接手时缺少完整上下文</strong>
              <p>需求、边界与历史沟通分散，服务衔接依赖个人。</p>
            </article>
          </div>
        </div>
        <div className="friction-question">
          <span>管理问题</span>
          <b>如何把一次沟通，转化为持续可用的客户资产和销售行动？</b>
        </div>
      </Slide>
    ),
  },
  {
    title: "一份真实沟通贯穿采集、理解、沉淀与行动",
    duration: "1 分 20 秒",
    notes:
      "方案只做一件事，让一份真实沟通贯穿四个环节。A1 在现场完成采集，AI 听记保留原文并形成纪要与待办，AI 表格把客户、拜访、机会和责任人组织起来，团队再围绕同一份事实协同推进。",
    transition: "第一步先解决现场记录能否自然发生。",
    content: (
      <Slide className="slide-loop">
        <BrandHeader label="方案主张" />
        <div className="loop-title">
          <p className="eyebrow">一份沟通，一条链路</p>
          <h2>从对话现场，直接走到销售行动</h2>
        </div>
        <div className="solution-track">
          {[
            ["DingTalk A1", "采集", "随身记录客户拜访、会议与通话"],
            ["AI 听记", "理解", "转写、区分发言人、生成纪要与待办"],
            ["AI 表格", "沉淀", "关联客户、拜访、机会、责任人与状态"],
            ["钉钉协同", "行动", "分享、辅导、跟进、复盘与跨团队交接"],
          ].map(([product, action, detail], index) => (
            <article key={product} style={{ "--step": index }}>
              <span>{action}</span>
              <h3>{product}</h3>
              <p>{detail}</p>
              {index < 3 && <i aria-hidden="true" />}
            </article>
          ))}
        </div>
        <div className="loop-result">
          <span>原始事实保留</span>
          <span>分析结果可追溯</span>
          <span>跟进动作有责任人</span>
          <strong>管理从汇报驱动转向事实驱动</strong>
        </div>
      </Slide>
    ),
  },
  {
    title: "A1 让真实沟通自然被记录",
    duration: "1 分 20 秒",
    notes:
      "A1 的价值不是多一台设备，而是降低现场记录的阻力。销售可以在拜访、会议或通话场景中完成采集，不需要改变主要沟通动作。设备参数和具体能力以实际采购版本为准，本方案重点验证记录覆盖和内容可用性。",
    transition: "记录只是输入，下一步需要把声音变成团队能理解和执行的内容。",
    content: (
      <Slide className="slide-a1">
        <BrandHeader label="现场采集" />
        <div className="a1-layout">
          <div className="a1-copy">
            <p className="eyebrow">DingTalk A1</p>
            <h2>让真实沟通，<br />自然被记录</h2>
            <div className="reason-list">
              <div><b>现场即记录</b><span>减少会后补录和记忆重构</span></div>
              <div><b>多场景进入</b><span>客户拜访、会议与通话统一沉淀</span></div>
              <div><b>内容可追溯</b><span>保留原始沟通，为后续分析提供依据</span></div>
            </div>
            <p className="boundary-note">设备能力与参数以企业实际采购版本为准</p>
          </div>
          <Visual
            className="a1-capability-visual"
            src={ASSETS.a1Capabilities}
            alt="DingTalk A1 轻薄机身、录音、拾音、续航与多平台能力全景"
          />
        </div>
      </Slide>
    ),
  },
  {
    title: "AI 听记把声音变成可核对的业务内容",
    duration: "1 分 20 秒",
    notes:
      "AI 听记承接的是内容理解。它把录音转成可检索文本，区分发言人，并按场景生成纪要和待办。关键不是让 AI 代替判断，而是让销售和主管能快速回到原文核对，再确认客户需求、风险和下一步。",
    transition: "有了纪要和洞察，还需要进入统一的数据结构，才能形成团队视角。",
    content: (
      <Slide className="slide-minutes">
        <BrandHeader label="内容理解" />
        <div className="minutes-layout">
          <Visual
            className="minutes-main-visual"
            src={ASSETS.minutesProduct}
            alt="钉钉 AI 听记转写原文并生成可视化 AI 纪要的真实界面"
          />
          <div className="minutes-copy">
            <p className="eyebrow">AI 听记</p>
            <h2>把声音变成<br />可核对的业务内容</h2>
            <div className="minutes-evidence">
              <div><span>还原</span><b>转写并区分发言人</b></div>
              <div><span>提炼</span><b>按场景生成纪要</b></div>
              <div><span>执行</span><b>提取待办与责任线索</b></div>
            </div>
            <p>人的职责是复核关键判断，AI 负责降低回看和整理成本。</p>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    title: "AI 表格把单次纪要变成持续经营的数据",
    duration: "1 分 20 秒",
    notes:
      "单篇纪要解决个人复盘，AI 表格解决团队经营。把 AI 小助理的分析结果同步到表格后，可以围绕客户、拜访、机会、异议、待办和责任人形成统一视图。字段、自动化和外部系统同步需要按企业版本与数据条件配置。",
    transition: "当数据进入同一张表，管理者就能从单次记录看见团队趋势。",
    content: (
      <Slide className="slide-table">
        <BrandHeader label="结构化沉淀" />
        <div className="table-layout">
          <div className="table-copy">
            <p className="eyebrow">AI 表格</p>
            <h2>把单次纪要，<br />变成持续经营的数据</h2>
            <div className="data-fields" aria-label="建议数据对象">
              {[
                ["客户", "基本信息与历史沟通"],
                ["拜访", "时间、参与人、原文与纪要"],
                ["机会", "需求、异议、风险与阶段"],
                ["行动", "待办、责任人、截止时间与状态"],
              ].map(([name, detail]) => (
                <div key={name}><b>{name}</b><span>{detail}</span></div>
              ))}
            </div>
          </div>
          <Visual
            className="table-sync-visual"
            src={ASSETS.tableSync}
            alt="AI 表格汇总客户信息、购买意愿与购买概率的真实界面"
          />
        </div>
        <p className="table-boundary">同步范围、字段映射与外部 CRM 集成方式需在试点中确认</p>
      </Slide>
    ),
  },
  {
    title: "管理者从结果复盘转向过程洞察",
    duration: "1 分 30 秒",
    notes:
      "当拜访记录持续进入 AI 表格，管理者看到的不再只是月底结果。仪表盘把听记总数、赢单率、销售能力和客户购买概率放在同一视图中，洞察推送再主动指出团队趋势、能力短板和需要介入的客户。截图中的数值来自演示环境，只用于说明分析与推送形态，不代表客户收益承诺。",
    transition: "组织洞察要形成结果，还必须回到每一次销售行动。",
    content: (
      <Slide className="slide-management-value">
        <BrandHeader label="组织经营洞察" />
        <div className="value-heading">
          <p className="eyebrow">从月末复盘走向过程管理</p>
          <h2>管理者看见趋势，<br />也收到需要介入的信号</h2>
        </div>
        <div className="management-value-layout">
          <Visual
            className="dashboard-visual"
            src={ASSETS.salesDashboard}
            alt="销售管理仪表盘展示听记总数、赢单率、销售得分和客户购买概率"
          />
          <div className="management-insight-panel">
            <Visual
              className="manager-insight-visual"
              src={ASSETS.managerInsight}
              alt="AI 销管机器人推送团队趋势、能力差距与客户转化洞察"
            />
            <div className="value-points">
              <div><b>看趋势</b><span>统一观察团队活跃、能力表现与客户机会</span></div>
              <div><b>推洞察</b><span>主动提醒能力短板、异常波动和介入重点</span></div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    title: "拜访结束后，洞察直接回到销售行动",
    duration: "1 分 20 秒",
    notes:
      "销售在拜访结束后收到针对本次沟通的评估通知，包括赢单概率、采购预算、需求痛点、决策力和时间紧迫性等线索。销售先回到原声核对，再据此调整下一次跟进。AI 提供建议，人仍对客户事实、敏感信息和最终判断负责。试点只验证记录质量、跟进动作和管理介入是否改善，不直接把机会推进归因给 AI。",
    transition: "因此，下一步不是一次性铺开，而是用一个团队验证完整闭环。",
    content: (
      <Slide className="slide-sales-value">
        <BrandHeader label="一线行动闭环" />
        <div className="sales-value-layout">
          <Visual
            className="sales-notification-visual"
            src={ASSETS.salesNotification}
            alt="销售拜访结束后收到 AI 销售评估报告与跟进洞察通知"
          />
          <div className="sales-value-copy">
            <p className="eyebrow">拜访结束，建议即达</p>
            <h2>洞察直接回到<br />下一次销售行动</h2>
            <div className="action-chain" aria-label="行动闭环">
              <div><b>1</b><span><strong>即时评估</strong>识别需求、预算、决策与紧迫性</span></div>
              <div><b>2</b><span><strong>回看原声</strong>销售核对客户事实与关键判断</span></div>
              <div><b>3</b><span><strong>推进跟进</strong>把建议转成责任人和下一步动作</span></div>
            </div>
            <div className="guardrails">
              <span>人工复核</span>
              <span>分角色授权</span>
              <span>试点前后同口径验证</span>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    title: "用一个团队跑通闭环，再决定扩大投入",
    duration: "50 秒",
    notes:
      "建议先选择一个销售团队、一类高频客户沟通和一套纪要模板，明确业务负责人、数据负责人和复核规则，记录试点基线后启动验证。详细文档入口已保留在控制栏和本页。",
    transition: "演示结束，进入试点范围与责任确认。",
    content: (
      <Slide className="slide-close">
        <div className="close-brand">
          <img src={ASSETS.brand} alt="钉钉，AI 时代的工作方式" />
          <span>建议下一步</span>
        </div>
        <div className="close-layout">
          <div className="close-copy">
            <p className="eyebrow">从可验证的范围开始</p>
            <h2>用一个团队跑通闭环，<br />再决定扩大投入</h2>
            <p>先证明信息能完整进入流程，再讨论规模化价值。</p>
          </div>
          <div className="decision-list">
            {[
              ["选择范围", "一个销售团队，一类高频客户沟通"],
              ["定义标准", "一套纪要模板，一组 AI 表格字段"],
              ["明确责任", "业务负责人、数据负责人和人工复核人"],
              ["记录基线", "效率、质量、管理动作和协同结果"],
            ].map(([name, detail]) => (
              <div key={name}><b>{name}</b><span>{detail}</span></div>
            ))}
          </div>
        </div>
        <a className="close-link" href={SOURCE_URL} target="_blank" rel="noreferrer">
          查看原始方案文档
        </a>
      </Slide>
    ),
  },
];

function App() {
  const [index, setIndex] = useState(0);
  const [notesOpen, setNotesOpen] = useState(false);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const touchStart = useRef(null);

  const goTo = useCallback((nextIndex) => {
    setIndex(Math.max(0, Math.min(slides.length - 1, nextIndex)));
  }, []);

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const previous = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    const handleKey = (event) => {
      const target = event.target;
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) return;

      if (["ArrowRight", "PageDown", " "].includes(event.key)) {
        event.preventDefault();
        next();
      } else if (["ArrowLeft", "PageUp"].includes(event.key)) {
        event.preventDefault();
        previous();
      } else if (event.key === "Home") {
        goTo(0);
      } else if (event.key === "End") {
        goTo(slides.length - 1);
      } else if (event.key.toLowerCase() === "n") {
        setNotesOpen((value) => !value);
      } else if (event.key.toLowerCase() === "o") {
        setOverviewOpen((value) => !value);
      } else if (event.key === "Escape") {
        setNotesOpen(false);
        setOverviewOpen(false);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goTo, next, previous]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setNotesOpen(true);
    }
  };

  const handleTouchStart = (event) => {
    touchStart.current = event.changedTouches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStart.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > 60) {
      if (distance < 0) next();
      else previous();
    }
    touchStart.current = null;
  };

  return (
    <main className="deck-shell">
      <div
        className="deck-stage"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="slide-transition" key={index}>
          {slides[index].content}
        </div>

        <div className="deck-progress" aria-hidden="true">
          <span style={{ width: `${((index + 1) / slides.length) * 100}%` }} />
        </div>

        {notesOpen && (
          <aside className="notes-panel" aria-label="讲者备注">
            <div className="notes-heading">
              <span>讲者备注</span>
              <b>{slides[index].duration}</b>
            </div>
            <p>{slides[index].notes}</p>
            <div className="notes-transition">
              <b>过渡句</b>
              <span>{slides[index].transition}</span>
            </div>
            <button type="button" onClick={() => setNotesOpen(false)}>关闭</button>
          </aside>
        )}

        {overviewOpen && (
          <div className="overview-panel" role="dialog" aria-modal="true" aria-label="页面目录">
            <div className="overview-header">
              <div><span>页面目录</span><b>共 {slides.length} 页</b></div>
              <button type="button" onClick={() => setOverviewOpen(false)}>关闭</button>
            </div>
            <div className="overview-grid">
              {slides.map((slide, slideIndex) => (
                <button
                  type="button"
                  className={slideIndex === index ? "is-active" : ""}
                  key={slide.title}
                  onClick={() => {
                    goTo(slideIndex);
                    setOverviewOpen(false);
                  }}
                >
                  <span>{slideIndex + 1}</span>
                  <b>{slide.title}</b>
                  <small>{slide.duration}</small>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <nav className="deck-controls" aria-label="演示控制">
        <button className="control-previous" type="button" onClick={previous} disabled={index === 0}>上一页</button>
        <button className="control-overview" type="button" onClick={() => setOverviewOpen(true)}>目录</button>
        <span aria-live="polite">{index + 1} / {slides.length}</span>
        <button className="control-notes" type="button" onClick={() => setNotesOpen((value) => !value)}>备注</button>
        <a
          className="docs-link"
          href={SOURCE_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="在新窗口打开原始方案文档"
        >
          详细文档
        </a>
        <button className="control-fullscreen" type="button" onClick={toggleFullscreen}>全屏</button>
        <button className="control-next" type="button" onClick={next} disabled={index === slides.length - 1}>下一页</button>
      </nav>
    </main>
  );
}

export default App;
