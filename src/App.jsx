import { useCallback, useEffect, useRef, useState } from "react";

const assetUrl = (filename) => `${import.meta.env.BASE_URL}assets/${filename}`;

const SOURCE_URL =
  "https://docs.dingtalk.com/i/nodes/m9bN7RYPWdlGjGOmUk6zPqZxWZd1wyK0";

const ASSETS = {
  brand: assetUrl("dingtalk-ai-work.png"),
  a1Hero: assetUrl("a1-hero.png"),
  a1Capabilities: assetUrl("a1-capabilities.png"),
  tableSync: assetUrl("a1-table-sync.png"),
  minutesProduct: assetUrl("minutes-product.png"),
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
            alt="钉钉 AI 听记的转写、纪要、待办与多语言产品界面"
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
    transition: "当数据进入同一张表，三类角色会获得不同但一致的价值。",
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
            alt="DingTalk A1 的 AI 小助理分析结果同步至 AI 表格"
          />
        </div>
        <p className="table-boundary">同步范围、字段映射与外部 CRM 集成方式需在试点中确认</p>
      </Slide>
    ),
  },
  {
    title: "同一份客户事实，支撑三类角色协同",
    duration: "1 分 30 秒",
    notes:
      "这不是给销售增加一个填报工具。销售少做重复记录，主管获得可复盘的真实素材，客户成功接手完整上下文。三类角色围绕同一份客户事实工作，才有可能把个人提效传导成组织结果。",
    transition: "接下来把这三类角色放进完整流程，看每一步如何衔接。",
    content: (
      <Slide className="slide-roles">
        <BrandHeader label="角色价值" />
        <div className="roles-heading">
          <p className="eyebrow">不是增加填报，而是减少信息损耗</p>
          <h2>同一份客户事实，<br />支撑三类角色协同</h2>
        </div>
        <div className="roles-layout">
          <article className="role-manager">
            <span>销售主管</span>
            <h3>看见真实过程，进行针对性辅导</h3>
            <p>按客户、成员与机会阶段查看沟通事实，识别共性异议、优秀实践和需要介入的风险。</p>
            <div><b>管理变化</b><span>从听汇报，转向基于原文和结构化数据复盘</span></div>
          </article>
          <div className="role-pair">
            <article>
              <span>销售专员</span>
              <h3>减少补录，聚焦下一次推进</h3>
              <p>快速确认纪要、客户需求和待办，让节省的时间回到客户沟通。</p>
            </article>
            <article>
              <span>客户成功</span>
              <h3>带着上下文接手客户</h3>
              <p>接收完整历史和关键承诺，降低交接失真与服务断层。</p>
            </article>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    title: "一次拜访在当天完成记录、复核与推进",
    duration: "1 分 30 秒",
    notes:
      "目标流程强调当天闭环。沟通结束后先生成转写和纪要，销售复核关键事实，再同步到 AI 表格，系统或负责人创建跟进动作，主管按规则查看需要介入的机会。识别错误、敏感内容或字段缺失时，不自动进入正式经营数据。",
    transition: "流程能跑通之后，还需要用权限、复核和数据规则把它管住。",
    content: (
      <Slide className="slide-process">
        <BrandHeader label="目标流程" />
        <div className="process-heading">
          <p className="eyebrow">当天闭环</p>
          <h2>一次拜访，完成记录、复核与推进</h2>
        </div>
        <div className="process-line">
          {[
            ["客户沟通", "A1 记录现场"],
            ["内容生成", "AI 听记转写与纪要"],
            ["人工复核", "确认需求、风险与承诺"],
            ["数据入表", "关联客户与销售机会"],
            ["协同推进", "创建待办、辅导与交接"],
          ].map(([name, detail], index) => (
            <article key={name} style={{ "--process": index }}>
              <span>{index + 1}</span>
              <h3>{name}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
        <div className="exception-band">
          <span>异常不自动放行</span>
          <b>识别错误</b><i />
          <b>敏感内容</b><i />
          <b>字段缺失</b><i />
          <strong>回到人工复核</strong>
        </div>
      </Slide>
    ),
  },
  {
    title: "AI 给建议，人对客户事实和决策负责",
    duration: "1 分 20 秒",
    notes:
      "方案必须守住四个边界。第一，AI 生成内容要能回到原文核对。第二，客户数据按角色授权。第三，字段和口径要由业务负责人定义。第四，外部 CRM 或知识库的同步必须明确接口、失败处理和审计要求。",
    transition: "有了边界之后，实施应从小范围验证开始，而不是一次性铺开。",
    content: (
      <Slide className="slide-governance">
        <BrandHeader label="人机协作与治理" />
        <div className="governance-layout">
          <div className="governance-copy">
            <p className="eyebrow">人的判断不外包</p>
            <h2>AI 给建议，<br />人对客户事实和决策负责</h2>
            <blockquote>能生成，不等于可以直接进入经营数据。</blockquote>
          </div>
          <div className="governance-matrix">
            {[
              ["可追溯", "纪要、洞察与待办能够回到原始沟通核对"],
              ["分角色授权", "销售、主管、客户成功按职责查看和处理数据"],
              ["统一口径", "客户、机会、风险与行动字段由业务负责人定义"],
              ["集成可控", "外部系统同步设置权限、失败处理和审计记录"],
            ].map(([name, detail]) => (
              <div key={name}><b>{name}</b><span>{detail}</span></div>
            ))}
          </div>
        </div>
        <p className="governance-note">数据留存、隐私告知和录音使用范围需按企业制度与适用规则确认</p>
      </Slide>
    ),
  },
  {
    title: "四个阶段，把单点工具变成经营机制",
    duration: "1 分 30 秒",
    notes:
      "实施沿用原方案的四阶段思路，但每一阶段都设置明确出口。先验证记录和纪要质量，再试点自动汇总和客户关联，之后推广周日报与管理复盘，最后再考虑知识库、外部系统和更深的分析应用。",
    transition: "每一阶段都要用可观测指标判断是否继续投入。",
    content: (
      <Slide className="slide-roadmap">
        <BrandHeader label="实施路线" />
        <div className="roadmap-heading">
          <p className="eyebrow">验证后扩展</p>
          <h2>四个阶段，把单点工具变成经营机制</h2>
        </div>
        <div className="roadmap-grid">
          {[
            ["验证", "记录与纪要", "确认场景、录音可用性、纪要质量与人工复核流程", "可用记录与复核规则"],
            ["试点", "自动汇总", "同步 AI 表格，关联客户、拜访、机会和责任人", "团队经营视图"],
            ["推广", "管理复盘", "形成销售周日报、辅导机制和跨团队交接", "标准流程与运营责任"],
            ["优化", "数据资产", "按需接入知识库、CRM 与专项分析", "持续反馈与优化闭环"],
          ].map(([stage, name, detail, output], index) => (
            <article key={stage} style={{ "--roadmap": index }}>
              <span>{stage}</span>
              <h3>{name}</h3>
              <p>{detail}</p>
              <div><b>阶段交付</b><strong>{output}</strong></div>
            </article>
          ))}
        </div>
        <p className="roadmap-rule">上一阶段未达到验收门槛，不扩大范围</p>
      </Slide>
    ),
  },
  {
    title: "先记录基线，再判断价值是否发生",
    duration: "1 分 20 秒",
    notes:
      "当前没有客户基线，因此不承诺固定提效比例。试点前记录会后补录时间、纪要完整性、跟进动作按时完成情况、主管复盘覆盖和交接完整度。试点结束后用同一口径比较变化，并结合一线访谈判断体验。",
    transition: "最后把需要共同确认的试点决策收敛下来。",
    content: (
      <Slide className="slide-metrics">
        <BrandHeader label="价值验收" />
        <div className="metrics-layout">
          <div className="metrics-copy">
            <p className="eyebrow">不预设收益数字</p>
            <h2>先记录基线，<br />再判断价值是否发生</h2>
            <p>同一批试点人员、同一类沟通场景、同一统计周期前后对比。</p>
          </div>
          <div className="metrics-list">
            {[
              ["一线效率", "每次沟通后的手工整理时间"],
              ["内容质量", "关键需求、异议、承诺与待办的完整度"],
              ["管理动作", "主管复盘覆盖、辅导频次与介入时效"],
              ["协同结果", "跟进按时完成与客户交接完整度"],
            ].map(([name, detail]) => (
              <div key={name}><b>{name}</b><span>{detail}</span><i>试点前后同口径比较</i></div>
            ))}
          </div>
        </div>
        <p className="metrics-boundary">销售机会推进受多因素影响，本方案只验证可观测的传导机制，不把相关性直接写成因果。</p>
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
