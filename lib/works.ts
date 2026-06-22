export type WorkStat = {
  value: number;
  suffix: string;
  label: string;
};

export type WorkParagraph = {
  heading?: string;
  body: string;
};

export type WorkSections = {
  background?: WorkParagraph[];
  process?: WorkParagraph[];
  outcome?: WorkParagraph[];
};

export type WorkImage = {
  src: string;
  caption?: string;
  // 展示位:放在第一屏(hero)/ 背景 / 过程 / 结果
  placement?: "hero" | "background" | "process" | "outcome";
};

export type Work = {
  slug: string;
  title: string;
  company: string;
  year: string;
  role: string;
  duration: string;
  tag: string;
  description: string;
  overview: string;
  stats?: WorkStat[];
  cover?: string;
  featured?: boolean;
  hiddenFromHome?: boolean;
  span?: string;
  gradient?: string;
  sections?: WorkSections;
  gallery?: WorkImage[];
};

export const works: Work[] = [
  {
    slug: "easycash-completion",
    title: "Easycash · 完件全流程视觉系统重构",
    company: "Easycash (洋钱罐)",
    year: "2026",
    role: "UI Designer ",
    duration: "2 个月",
    tag: "Product Design · Fintech",
    description:
      "印尼借贷头部产品完件全流程视觉系统重构,完件率提升带来正向业务数据。",
    overview:
      "负责 Easycash 印尼市场完件全流程视觉系统重构。通过减少视觉噪声、优化引导提示、重构错误反馈,带来完件率正向提升。",
    stats: [
      { value: 3.79, suffix: "%", label: "完件率提升" },
      { value: 5.04, suffix: "%", label: "业务数据增长" },
    ],
    span: "md:col-span-2 md:row-span-2",
    gradient: "from-[#C9FF6E]/70 via-[#C9FF6E]/25 to-transparent",
    featured: true,
    sections: {
      background: [
        {
          body: "完件是借贷流程中的高价值节点,直接影响下单、放款与后续还款。原流程并非功能不可用,而是在动机引导、试用意愿和信任感上存在断点,用户容易在关键步骤前犹豫或流失。",
        },
        {
          body: "业务要求不改变核心流程,所以设计重点不是重做路径,而是在既有框架内提升理解效率。目标是让用户更快知道要做什么、为什么值得继续、遇到状态变化时如何处理。",
        },
      ],
      process: [
        {
          heading: "强化转化连续性",
          body: "围绕「布置定义信息暴露、放大头部营销区、突出待办承接任务」重构页面节奏,把利益点和下一步动作前置。这样用户在进入证件上传、信息填写等环节时,不会只看到任务,也能看到完成后的价值。",
        },
        {
          heading: "重构信任感",
          body: "优化证件图像、文字层级、状态反馈与表单样式,用更清晰的视觉规则降低填写压力。同时统一错误、聚焦、完成等状态,减少用户对金融表单的紧张感和不确定感。",
        },
      ],
      outcome: [
        {
          body: "上线后完件率提升 3.79%,相关业务数据增长 5.04%。这次改版也沉淀了表单、按钮、状态、标签等高频组件规范,为后续页面迭代提供统一基准。",
        },
      ],
    },
    gallery: [
      { src: "/work/easycash-completion/01-cover.png", placement: "hero" },
      { src: "/work/easycash-completion/02.png", placement: "background" },
      { src: "/work/easycash-completion/03.png", placement: "background" },
      { src: "/work/easycash-completion/04.png", placement: "background" },
      { src: "/work/easycash-completion/05.png", placement: "background" },
      { src: "/work/easycash-completion/06.png", placement: "background" },
      { src: "/work/easycash-completion/07.png", placement: "process" },
      { src: "/work/easycash-completion/08.png", placement: "process" },
      { src: "/work/easycash-completion/09.png", placement: "process" },
      { src: "/work/easycash-completion/10.png", placement: "process" },
      { src: "/work/easycash-completion/11.png", placement: "process" },
      { src: "/work/easycash-completion/12.png", placement: "process" },
      { src: "/work/easycash-completion/13.png", placement: "process" },
      { src: "/work/easycash-completion/14.png", placement: "process" },
      { src: "/work/easycash-completion/15.png", placement: "process" },
      { src: "/work/easycash-completion/16.png", placement: "outcome" },
      { src: "/work/easycash-completion/17.png", placement: "outcome" },
      { src: "/work/easycash-completion/18.png", placement: "outcome" },
      { src: "/work/easycash-completion/19.png", placement: "outcome" },
    ],
  },
  {
    slug: "ui-qa-plugin",
    title: "UI 还原度走查插件",
    company: "Personal · Vibecoding",
    year: "2026",
    role: "设计 + 主力开发",
    duration: "1 个月",
    tag: "Vibecoding · AI",
    description: "AI + Figma 插件,自动比对设计稿和实现稿。",
    overview:
      "自研 Figma 插件,基于 GPT-4V 自动比对 Figma 设计稿和生产环境截图,输出差异清单,改变走查方式。",
    stats: [{ value: 80, suffix: "%", label: "走查时间节省" }],
    span: "md:col-span-1 md:row-span-1",
    gradient: "from-neutral-800/15 to-transparent",
    sections: {
      background: [
        {
          body: "设计走查长期依赖人工截图对比,耗时、易漏且标准不稳定。尤其在多页面、多状态迭代中,设计师容易把时间消耗在重复检查上,而不是判断问题优先级。",
        },
      ],
      process: [
        {
          heading: "Shift-left QA",
          body: "我把流程设计为前端先自检、设计师再二审:前端选择设计基准、上传实现截图,由 AI 输出差异报告。这样明显问题可以在提测前先被修掉,减少来回沟通成本。",
        },
        {
          heading: "核心能力",
          body: "插件覆盖自动对齐、视觉对比、差异解释和报告输出,重点解决「看哪里、差多少、是否重要」三个问题。整个 MVP 由我用 Cursor 快速完成,验证了设计师用 AI 做工具的可行性。",
        },
      ],
      outcome: [
        {
          body: "真实案例验证了可行性,能识别本地化、边界状态和沟通类问题。后续方向是沉淀历史记录、批量检测和正式 QA Report,让走查从个人经验变成团队机制。",
        },
      ],
    },
    gallery: [
      { src: "/work/ui-qa-plugin/01-cover.png", placement: "hero" },
      { src: "/work/ui-qa-plugin/02.png", placement: "background" },
      { src: "/work/ui-qa-plugin/03.png", placement: "process" },
      { src: "/work/ui-qa-plugin/04.png", placement: "process" },
      { src: "/work/ui-qa-plugin/05.png", placement: "outcome" },
      { src: "/work/ui-qa-plugin/06.png", placement: "outcome" },
    ],
  },
  {
    slug: "credit-workflow",
    title: "自动化增信工作流",
    company: "Easycash",
    year: "2026",
    role: "设计 + 流程主理",
    duration: "1.5 个月",
    tag: "AI × Process",
    description: "用 AIGC 编排增信物料生成与审批。",
    overview:
      "用 AIGC 编排多角色增信物料生成、跨部门审批,把 2-3 天周期压缩到数小时。",
    stats: [{ value: 3, suffix: "×", label: "产出提速" }],
    span: "md:col-span-1 md:row-span-1",
    gradient: "from-[#FFA3F1]/55 via-[#FFA3F1]/20 to-transparent",
    sections: {
      background: [
        {
          body: "增信内容依赖人工经验,产出慢、复用低,且不同国家市场需要持续适配。业务需要的不只是单张物料,而是一套能持续复用的增信生成方法。",
        },
      ],
      process: [
        {
          heading: "4 步流程",
          body: "流程被收敛为 4 步:沉淀内部案例、拆解竞品素材、用 AI 生成方向,最后由设计师收敛为可执行方案。AI 负责扩大选项,设计师负责判断品牌适配、业务可信度和落地成本。",
        },
        {
          heading: "结构化输出",
          body: "将零散经验整理为 PRD、竞品分析、Design Skill 和 Figma 组件建议,让后续需求不必从零开始。输出物既能给业务讨论,也能作为设计团队内部的知识资产。",
        },
      ],
      outcome: [
        {
          body: "工作流把经验判断变成可复制方法,支持更快生成增信方案,也为多国家扩展留下标准化入口。后续可以继续接入更多样本和变量,逐步沉淀为可复用的 AI Trust Workflow。",
        },
      ],
    },
    gallery: [
      { src: "/work/credit-workflow/01-cover.png", placement: "hero" },
      { src: "/work/credit-workflow/02.png", placement: "process" },
      { src: "/work/credit-workflow/03.png", placement: "outcome" },
    ],
  },
  {
    slug: "iqiyi-wealth",
    title: "爱奇艺 · 财富 2.0 升级",
    company: "iQIYI · 爱奇艺",
    year: "2022–2023",
    role: "资深 UI 设计师 · 主设计",
    duration: "6 个月",
    tag: "Fintech · C-end",
    description: "C 端财富业务 2.0 视觉与体验全面升级。",
    overview:
      "爱奇艺内部 C 端财富业务 2.0 版本升级,主导「品质化设计语言 + 简洁聚焦框架」两条策略线,重塑品牌感知、优化信息层级、提升决策效率,带动从首页到详情的完整漏斗正向增长。",
    stats: [
      { value: 37.35, suffix: "%", label: "新用户开户数" },
      { value: 23.62, suffix: "%", label: "新用户支付数" },
      { value: 14.55, suffix: "%", label: "详情页点展比" },
    ],
    span: "md:col-span-1 md:row-span-1",
    gradient: "from-neutral-700/15 to-transparent",
    sections: {
      background: [
        {
          body: "爱奇艺财富是爱奇艺推出的综合性银行产品展示平台,核心用户集中在 20–50 岁、以内容消费为主、对理财决策态度谨慎。我们希望成为用户与资产之间的桥梁,帮他们基于自身的真实情况,快速匹配到合适的金融产品。",
        },
        {
          body: "随着业务发展,老版本的功能范围不足以支撑业务诉求,产品完件率难以增长、改版方向不清晰,用户决策成本越来越高。一线用户声音集中在「文字太多先看哪个?」「产品很多关键信息找不到」「充值后余额怎么无变化?」等疑虑上。",
        },
        {
          heading: "三类问题",
          body: "平台层面:品牌传递弱、层级不清晰、屏效低、颜色沉闷;产品层面:信息查找效率低、秩序性差;用户层面:复杂、理解困难、缺乏前置教育。",
        },
      ],
      process: [
        {
          heading: "设计目标:品质、高效、简洁",
          body: "基于三个目标拆出两条并行的策略线:品质高效的设计语言 + 简洁聚焦的框架结构,再围绕它们制定通用层与框架层的具体设计手段。",
        },
        {
          heading: "品质化设计语言",
          body: "调整主色饱和度、更新字体/栅格/圆角、细化氛围营造,让页面整体更轻盈通透;头部精简冗余信息、功能上移,同时植入财富业务符号强化品牌印记。",
        },
        {
          heading: "框架层重构",
          body: "拆解布局为品牌强化区、新人福利承接区、新人推荐、银行产品、稳健产品、财富合作指南,信息层级更清晰;嵌套卡片布局更灵活,营销氛围前置。新手推荐点击率 +27.7%。",
        },
        {
          heading: "产品秩序性",
          body: "优化数字字体、统一标签样式、优化对比度与饱和度,列表重点信息更突出;卡片通透性提升,轮播保证每屏固定 4 个银行展示。产品点击率 +13.6%。",
        },
        {
          heading: "详情页信息降噪与聚焦",
          body: "承接首页福利权益、前置开户条件、强化银行背书、增加存款小知识,重新梳理信息层级并聚类用户决策路径。老用户环比详情页点展比 +14.55%。",
        },
        {
          heading: "充值路径精简",
          body: "电子账户 + 银行卡充值双入口外露,大额充值 2 步变 1 步,刷新语义更清晰,缩短路径的同时信息聚焦。",
        },
      ],
      outcome: [
        {
          heading: "漏斗全链路正向",
          body: "从首页推荐到产品详情,整个漏斗均有显著提升:新用户开户数 +37.35%、新用户支付数 +23.62%、详情页点展比 +14.55%。上线后数据也反过来验证了利率浮动、活动影响等业务假设。",
        },
        {
          heading: "项目反思",
          body: "迭代型项目的关键在于多方协调时间与节点、提前出设计优先级、记录每次跟版要点。设计的完善不是一次到位,而是每一次跟版的积累,让产品越用越好,同时带来业务增长。",
        },
      ],
    },
    gallery: [
      { src: "/work/iqiyi-wealth/01-cover.png", placement: "hero" },
      { src: "/work/iqiyi-wealth/02.png", placement: "background" },
      { src: "/work/iqiyi-wealth/03.png", placement: "background" },
      { src: "/work/iqiyi-wealth/04.png", placement: "process" },
      { src: "/work/iqiyi-wealth/05.png", placement: "process" },
      { src: "/work/iqiyi-wealth/06.png", placement: "process" },
      { src: "/work/iqiyi-wealth/07.png", placement: "process" },
      { src: "/work/iqiyi-wealth/08.png", placement: "process" },
      { src: "/work/iqiyi-wealth/09.png", placement: "process" },
      { src: "/work/iqiyi-wealth/10.png", placement: "process" },
      { src: "/work/iqiyi-wealth/11.png", placement: "process" },
      { src: "/work/iqiyi-wealth/12.png", placement: "process" },
      { src: "/work/iqiyi-wealth/13.png", placement: "process" },
      { src: "/work/iqiyi-wealth/14.png", placement: "process" },
      { src: "/work/iqiyi-wealth/15.png", placement: "process" },
      { src: "/work/iqiyi-wealth/16.png", placement: "process" },
      { src: "/work/iqiyi-wealth/17.png", placement: "process" },
      { src: "/work/iqiyi-wealth/18.png", placement: "outcome" },
      { src: "/work/iqiyi-wealth/19.png", placement: "outcome" },
    ],
  },
  {
    slug: "iqiyi-cashier",
    title: "爱奇艺 · 收银台 & 银行卡能力升级",
    company: "iQIYI · 爱奇艺",
    year: "2023–2024",
    role: "资深 UI 设计师 · 主设计",
    duration: "3 个月",
    tag: "Payment · Conversion",
    description: "支付收银台与绑卡全链路改版,带动转化与绑卡双涨。",
    overview:
      "随爱奇艺会员优选业务启动的收银台大版本迭代:重做收银台与钱包绑卡全链路,合并同类信息、强化品牌色、精简操作流程,带动收银台转化率与新用户绑卡数双向提升,并激活了沉睡绑卡用户。",
    stats: [
      { value: 42.73, suffix: "%", label: "收银台转化率" },
      { value: 53.82, suffix: "%", label: "新用户绑卡数" },
    ],
    span: "md:col-span-2 md:row-span-1",
    gradient: "from-[#FFA3F1]/30 to-transparent",
    sections: {
      background: [
        {
          body: "爱奇艺从 2023 年开始着重布局会员优选业务,提升用户支付效率、提高绑卡率是关键动作。原收银台页面布局展示信息局限,绑过卡的沉睡用户难以激活,拓展性低,也无法承接未来更多支付方式。",
        },
        {
          heading: "反馈的声音",
          body: "业务侧:布局展示信息太局限,拓展性低,想接入多个支付方式但首屏看不到;产品体验:绑卡及银行卡支付不方便、页面拓展性很低、缺乏爱奇艺品牌特点。",
        },
        {
          heading: "两个关键问题",
          body: "如何让用户愿意绑卡和使用(意愿分析)、如何让用户用得顺畅少遇到阻碍(行为分析),这构成了业务目标与体验目标的两个关键因素。",
        },
      ],
      process: [
        {
          heading: "三层策略",
          body: "降低支付决策门槛、激励用户使用银行卡支付、新增支付优惠,分别对应决策提效、加强价值与安全、强化支付方式三个方向。",
        },
        {
          heading: "收银台框架重构",
          body: "按感知层、认知层、行动层三段重新切分:价格优惠信息前置,其他支付方式与银行卡支付分区卡片化,并嵌入营销刺激,既承载价值感知,也提升操作效率。",
        },
        {
          heading: "同类信息合并",
          body: "卡片化布局整合未绑卡与已绑卡用户入口,绑卡支付信息层级清晰;换卡支付、新绑卡确认支付、二次支付的信息层级统一,层级缩短 2 种。",
        },
        {
          heading: "绑卡体验升级",
          body: "金额与优惠信息在全流程展示,强化安全与价值感;绑卡方式重新调序,突出快捷绑卡入口;设计两个方案(收起一键绑卡 / 输入置顶展示),最终采用方案一,让用户专注于输入卡号,同时自动识别是否支持一键绑卡。",
        },
        {
          heading: "二次支付信息层级",
          body: "把输入支付密码从独立事件变成场景内行为,补齐金额、优惠等重点信息;统一半屏高度,突出输入密码操作区,细分不同场景的绑卡需求。",
        },
        {
          heading: "钱包内绑卡全链路整合",
          body: "钱包绑卡从 2 步缩到 1 步;制定 65 家银行 logo 规范 + 卡面颜色展示规范,保证视觉一致性,也为后续基线支持打好基础。",
        },
      ],
      outcome: [
        {
          heading: "三个月跟版结果",
          body: "收银台转化率 +42.73%、新用户绑卡数 +53.82%,并激活了一批此前绑过卡的沉睡用户。过程中遇到不少阻碍:跨部门协同基线开发、花大量时间统一所有银行 logo、多业务场景适配等。",
        },
        {
          heading: "项目反思",
          body: "支付场景里,设计师能提供的价值远不止视觉美化:当你愿意把信息层级、操作路径、品牌调性一起打磨,并且有耐心与跨团队对齐,转化率的数字会反过来说话。跨部门协同既是挑战,也是最能证明设计价值的地方。",
        },
      ],
    },
    gallery: [
      { src: "/work/iqiyi-cashier/01-cover.jpg", placement: "hero" },
      { src: "/work/iqiyi-cashier/02.jpg", placement: "background" },
      { src: "/work/iqiyi-cashier/03.jpg", placement: "background" },
      { src: "/work/iqiyi-cashier/04.jpg", placement: "background" },
      { src: "/work/iqiyi-cashier/05.jpg", placement: "process" },
      { src: "/work/iqiyi-cashier/06.jpg", placement: "process" },
      { src: "/work/iqiyi-cashier/07.jpg", placement: "process" },
      { src: "/work/iqiyi-cashier/08.jpg", placement: "process" },
      { src: "/work/iqiyi-cashier/09.jpg", placement: "process" },
      { src: "/work/iqiyi-cashier/10.jpg", placement: "process" },
      { src: "/work/iqiyi-cashier/11.jpg", placement: "process" },
      { src: "/work/iqiyi-cashier/12.jpg", placement: "process" },
      { src: "/work/iqiyi-cashier/13.jpg", placement: "process" },
      { src: "/work/iqiyi-cashier/14.jpg", placement: "outcome" },
    ],
  },
  {
    slug: "visual-capability",
    title: "视觉能力 · 活动页改版与运营视觉",
    company: "iQIYI · 爱奇艺",
    year: "2024",
    role: "资深 UI 设计师",
    duration: "持续支持",
    tag: "Visual Design · Campaign",
    description: "活动页改版、运营视觉和数据表现,展示视觉落地能力。",
    overview:
      "从活动页改版到日常运营视觉,围绕业务目标建立更清晰、更有吸引力的活动表达。通过视觉策略、设计规范和多场景物料输出,提升活动页转化与品牌一致性。",
    stats: [
      { value: 37.8, suffix: "%", label: "落地页注册率" },
      { value: 18.2, suffix: "%", label: "落地页完申率" },
    ],
    sections: {
      background: [
        {
          body: "活动页需要在短时间内完成用户注意力获取、利益点传达和行动引导。旧版页面信息层级不够清晰,视觉吸引力和品牌统一性也有提升空间。",
        },
      ],
      process: [
        {
          heading: "视觉策略",
          body: "围绕「突出权益、缩短理解路径、强化行动按钮」重构页面节奏,同时保留爱奇艺业务的轻快感和金融产品的可信感。",
        },
        {
          heading: "规范沉淀",
          body: "在活动落地页、弹窗、Banner 与日常运营物料中统一色彩、组件和信息层级,保证多场景投放时仍然保持一致的视觉语言。",
        },
      ],
      outcome: [
        {
          body: "新版活动页上线后,落地页注册率提升 37.80%,落地页完申率提升 18.20%。同时沉淀出一组可复用的活动视觉模板,提升后续运营支持效率。",
        },
      ],
    },
    gallery: [
      { src: "/work/iqiyi-activity/01-cover.png", placement: "hero" },
      { src: "/work/iqiyi-activity/02.png", placement: "background" },
      { src: "/work/iqiyi-activity/03.png", placement: "process" },
      { src: "/work/iqiyi-activity/04.png", placement: "process" },
      { src: "/work/iqiyi-activity/05.png", placement: "outcome" },
      { src: "/work/iqiyi-activity/06.png", placement: "outcome" },
    ],
  },
  {
    slug: "iqiyi-loan",
    title: "爱奇艺 · 车主贷 1.0",
    company: "iQIYI · 爱奇艺",
    year: "2023",
    role: "资深 UI 设计师 · 0-1 主设计",
    duration: "3 个月",
    tag: "Fintech · 0-1 Launch",
    description: "从 0-1 设计一款车辆抵押贷款产品,设计驱动留存与通过率双提升。",
    overview:
      "车主贷是爱奇艺特邀头部持牌机构合作的车辆抵押贷款服务。作为 0-1 主设计,围绕高效、透明、安全三个体验目标搭建产品界面,并通过车牌输入域重构与挽留弹窗驱动留存与预审通过率提升。",
    stats: [
      { value: 13.2, suffix: "%", label: "用户留存率" },
      { value: 8.35, suffix: "%", label: "预审通过率" },
    ],
    hiddenFromHome: true,
    sections: {
      background: [
        {
          body: "车主贷面向的是「有车但急需资金的用户」:小微企业主、信用较差用户、急需现金流的人群。它的核心优势是额度高、期限长、利率低、押证不押车,但流程复杂、贷款安全性担忧、对品牌缺乏信任,是这类用户的三个典型障碍。",
        },
        {
          heading: "三大体验目标",
          body: "基于用户画像与行业调研,设计侧确定高效性、透明性、安全性三个体验目标,分别对应简化操作步骤、所有产品特色清晰呈现、通过视觉与交互增强用户信任感。",
        },
      ],
      process: [
        {
          heading: "视觉语言与色彩",
          body: "根据产品调性定下「秩序 · 轻盈 · 品质」三个关键词,提取深蓝 #2E58FF 为主色,辅以 #3C73F8 渐变与 #FF4C29 强调色,体现金融类产品的稳重、安全、专业。",
        },
        {
          heading: "首页框架 · 两个方案",
          body: "方案一(重头部强气氛):采用大字体+清晰的按钮设计,同时自定按钮缩小用户操作步长;方案二(光影重品质高):深色背景,头部较重,车的造型低饱和色调,品质感不足。最终选择方案一,以平台优势 + 操作区域为首要体现。",
        },
        {
          heading: "提交状态闭环",
          body: "申请后校验用户状态,提交成功后等待专员来电;同时为展示成功、禁闭期、未成年禁止申请等状态提供专门页面,并设置二次申请快捷入口,提升页面留存与转化。",
        },
        {
          heading: "车牌输入域重构",
          body: "上线后留存率仅 28.23%、预审通过率 69%。数据反馈发现:通用车牌输入框与其他输入类型一致易用性差 + 用户认知不足 + 没有有效区分油车/新能源车牌位数差异。设计侧主导重构输入域:采用特殊行业多宫格样式,填完后自动滑动下一位;新能源车牌位差异显示,提升车牌识别效率。",
        },
        {
          heading: "挽留弹窗强化说服力",
          body: "为阻止用户流失、提升产品转化,采用挽留弹窗再次强调车主贷的特点与专业性,精细化展示产品特点 icon,整体视觉统一精致。",
        },
      ],
      outcome: [
        {
          heading: "一周 AB 测试结果",
          body: "车牌输入域优化 + 挽留弹窗上线后,一周的 AB 测试显示:用户留存率 +13.20%,错误率下降,此类客诉减少;预审通过率 +8.35%。期间对按钮文案、气泡文案做多次调整,无明显变化,说明数据提升来自结构性改动,不是文案层面。",
        },
        {
          heading: "项目反思",
          body: "车主贷是我从 0-1 以及升级优化的全方位参与项目。过程中时刻观察数据寻求优化点,特别是「设计侧主导 + 数据驱动」这种模式带来了很有成就感的正向反馈。不断探索、验证、改进,每一次迭代都让产品更加完善。",
        },
      ],
    },
    gallery: [
      { src: "/work/iqiyi-loan/01-cover.jpg", placement: "hero" },
      { src: "/work/iqiyi-loan/02.jpg", placement: "background" },
      { src: "/work/iqiyi-loan/03.jpg", placement: "background" },
      { src: "/work/iqiyi-loan/04.jpg", placement: "process" },
      { src: "/work/iqiyi-loan/05.jpg", placement: "process" },
      { src: "/work/iqiyi-loan/06.jpg", placement: "process" },
      { src: "/work/iqiyi-loan/07.jpg", placement: "process" },
      { src: "/work/iqiyi-loan/08.jpg", placement: "process" },
      { src: "/work/iqiyi-loan/09.jpg", placement: "process" },
      { src: "/work/iqiyi-loan/10.jpg", placement: "outcome" },
    ],
  },
];

export const getWorkBySlug = (slug: string) =>
  works.find((w) => w.slug === slug);
