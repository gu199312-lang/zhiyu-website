export interface LifecycleStage {
  step: string;
  name: string;
  focus: string;
  actions: string[];
  deliverables: string[];
  standards: string[];
  linkedServiceId: string;
  linkedServiceName: string;
}

export interface ServicePillar {
  id: string;
  code: string;
  shortTitle: string;
  title: string;
  category: '官方性能验证与现场实测' | '专项核算、模拟与技术协同';
  summary: string;
  standards: string[];
  image: string;
  imageCaption: string;
  highlights: { title: string; detail: string }[];
  deliverables: string[];
}

export interface WellDimension {
  code: 'A' | 'W' | 'L' | 'S' | 'T';
  num: string;
  name: string;
  enName: string;
  color: string;
  zoneHint: string;
  parameters: string[];
  method: string;
  standard: string;
}

export interface LcaStageItem {
  id: string;
  code: string;
  name: string;
  share: string;
  description: string;
  levers: string[];
}

export const LIFECYCLE_TRACKS: Record<'newBuild' | 'existingTenant', { label: string; subtitle: string; stages: LifecycleStage[] }> = {
  newBuild: {
    label: '新建开发项目（BD+C / 住宅）',
    subtitle: '可按单点专项委托切入，亦可跨阶段协同支撑新建甲写、商业综合体、工业厂房与健康住宅',
    stages: [
      {
        step: '01',
        name: '前期模拟与隐含碳比选',
        focus: '在方案与扩初前期把能耗、采光、声学及隐含碳指标量化前置，校核认证可行边界',
        actions: [
          '基于 BoQ / BIM 开展 EN 15978 建筑 LCA 基准建模与低碳建材方案比选',
          '开展能源冷负荷、自然采光、热舒适与声学模拟，优化围护与机电配置',
          '结合百余项实测与审图数据，校核 LEED / WELL / BREEAM 等高分条款的技术可达性',
        ],
        deliverables: ['建筑全周期隐含碳比选报告', '能源 / 日光 / 热舒适模拟报告', '关键性能条款技术可行性校核'],
        standards: ['EN 15978', 'ASHRAE 90.1', 'LEED v4.1 / v5'],
        linkedServiceId: 'building-lca',
        linkedServiceName: '建筑 LCA 隐含碳核算',
      },
      {
        step: '02',
        name: '技术规范与调试布点前置',
        focus: '将低挥发限值、围护热工连续性与机电调试要求提前落入施工图与采购条款',
        actions: [
          '审核幕墙、屋面及门窗保温连续性与热桥节点，编制项目专属 Cx / BECx 调试计划',
          '核定涂料、胶粘剂、板材与家具低挥发限值及 17025 送检技术要求',
          '前置复核声学隔墙构造、末端饮水布局与未来 IAQ 监测点位条件',
        ],
        deliverables: ['项目专属 Cx / BECx 调试计划', '低挥发建材检测技术规范', '声光水气关键节点复核意见'],
        standards: ['ASHRAE Guideline 0', 'ASTM E2813', 'WELL / LEED 低挥发限值'],
        linkedServiceId: 'green-materials',
        linkedServiceName: '建材 VOC 检测与核验',
      },
      {
        step: '03',
        name: '源头抽检与施工见证',
        focus: '把控建材工厂与进场批次环保合规，驻场见证隐蔽保温、水密气密与声学封堵',
        actions: [
          '深入关键建材工厂尽调并委托 17025 实验室执行 VOC / 气候舱释放与 SVHC 检测',
          '驻场巡检围护保温连续性、幕墙水密气密试验及吊顶隔墙封堵做法',
          '同步执行 GBCI LEED Residential Provider 住宅隐蔽工程核验与阶段检查',
        ],
        deliverables: ['建材 17025 检测与尽调报告', '施工巡检与隐蔽工程核验记录', '幕墙及机电调试过程见证清单'],
        standards: ['ISO/IEC 17025', 'LEED Residential Provider', 'RESET Materials'],
        linkedServiceId: 'commissioning-becx',
        linkedServiceName: '机电调试与外围护 BECx',
      },
      {
        step: '04',
        name: '竣工实测与官方性能验证',
        focus: '以计量溯源仪器与持证 PTA 团队执行现场实测，稳妥通过官方验收与评审',
        actions: [
          '执行 WELL Pre-PV 预检摸排与持证 PTA 现场五维官方性能验证（PV）',
          '开展 LEED EQ 竣工前室内空气质量实测、1 级声级计隔声与背景噪声实测',
          '完成空调机电功能性能测试（FPT）、鼓风门气密实测与红外热成像冷桥扫描',
        ],
        deliverables: ['WELL 官方 PV 实测递交包', 'LEED EQ 空气与声学实测报告', '鼓风门气密与红外诊断报告'],
        standards: ['IWBI PV Guidebook', 'LEED EQ IAQ', 'IEC 61672 / ISO 16283'],
        linkedServiceId: 'well-pv',
        linkedServiceName: 'WELL 官方性能验证',
      },
      {
        step: '05',
        name: '审图澄清与 7×24 持续监测',
        focus: '跟进官方审图技术答复，部署运营期空气监测并衔接年度与三年期再认证',
        actions: [
          '配合完成 IWBI / GBCI 官方评审技术澄清，提供完整原始记录与质控溯源链',
          '部署 7×24 IAQ 实时监测终端与公区大屏展示，追踪高污染季室内空气表现',
          '完成调试运维交接培训，平滑衔接 WELL 年度复测与三年期再认证',
        ],
        deliverables: ['官方审图技术澄清答复', '7×24 IAQ 监测部署与云端数据', '最终调试报告与再认证计划'],
        standards: ['RESET Air', 'WELL Recertification', 'LEED O+M'],
        linkedServiceId: 'iaq-monitoring',
        linkedServiceName: '室内环境 7×24 实时监测',
      },
    ],
  },
  existingTenant: {
    label: '既有建筑与企业租户（ID+C / O+M）',
    subtitle: '面向跨国企业总部办公装潢、在用甲级写字楼升级与既有商业环境诊断',
    stages: [
      {
        step: '01',
        name: '基线摸排与技术定档校核',
        focus: '快速实测既有空间声光水气与新风基线，量化评估改造难度与达标余量',
        actions: [
          '踏勘既有大楼新风过滤、末端水质、照明照度与空调背景噪声基线条件',
          '结合租户装潢周期与 ESG 要求，校核 WELL v2 / LEED ID+C 技术路径与实测边界',
          '评估装潢材料与改造做法对室内污染物及隐含碳的实际影响',
        ],
        deliverables: ['空间环境基线实测评估', '关键条款达标余量分析', '改造与检测窗口总控排期'],
        standards: ['WELL v2', 'LEED v4.1 ID+C', 'ASHRAE 62.1'],
        linkedServiceId: 'simulation-advisory',
        linkedServiceName: '物理模拟与认证技术协同',
      },
      {
        step: '02',
        name: '选材前置与声光节点复核',
        focus: '在装潢采购与施工图阶段提前拦截甲醛、TVOC 超标及会议室串音隐患',
        actions: [
          '复核办公照度/节律光（EML）配光、会议室隔声构造与直饮水点位配置',
          '建立低挥发建材与家具环保合规清单，核查第三方检测报告有效性',
          '提前落位 IAQ 监测传感器供电与公区展示点位条件',
        ],
        deliverables: ['装潢声光水气节点复核单', '低挥发建材与家具合规台账', 'IAQ 终端布点与供电点位图'],
        standards: ['WELL Low-Emitting', 'WELL Light / Sound', 'CDPH v1.2'],
        linkedServiceId: 'green-materials',
        linkedServiceName: '建材 VOC 检测与核验',
      },
      {
        step: '03',
        name: '进场抽检与隔声降噪排查',
        focus: '施工关键节点抽查材料批次、隔墙封堵与空调末端噪声，防患于完工前',
        actions: [
          '抽查进场涂料、胶粘剂、地毯与板材批次环保报告，必要时送 17025 实验室复核',
          '检查吊顶通槽封堵、门缝密封条与风口静音平衡，防止现场隔声衰减 10–15 dB',
          '完工前指导净水末端管路冲洗与新风强化吹扫',
        ],
        deliverables: ['进场材料合规复核记录', '声学隐蔽节点整改建议单', '完工前吹扫与水路冲洗指引'],
        standards: ['ISO/IEC 17025', 'WELL Sound', 'ISO 16283'],
        linkedServiceId: 'acoustics',
        linkedServiceName: '建筑声学与隔声诊断',
      },
      {
        step: '04',
        name: 'Pre-PV 排查与官方双体系实测',
        focus: '以预检测消除超标返工风险，统筹完成 WELL 官方 PV 与 LEED 竣工空气检测',
        actions: [
          '正式验收前 2–4 周开展 Pre-PV 预检，提前定位甲醛、余氯、照度或噪声短板',
          '依据面积与常驻人数编制官方 Sampling Plan，全套直读仪具第三方计量校准证',
          '持证 WELL PTA 现场执行五维实测与冷链送检，协同完成 LEED EQ IAQ 空气测试',
        ],
        deliverables: ['Pre-PV 风险排查与复测报告', 'WELL 官方 PV 实测数据与 17025 报告', 'LEED EQ 室内空气检测报告'],
        standards: ['IWBI PV Guidebook', 'ASHRAE 55', 'LEED EQ IAQ Testing'],
        linkedServiceId: 'well-pv',
        linkedServiceName: 'WELL 官方性能验证',
      },
      {
        step: '05',
        name: '7×24 监测与既有围护诊断',
        focus: '保障在用空间长期空气透明，快速排查既有楼宇冷桥渗漏与结露发霉',
        actions: [
          '按面积灵活部署壁挂、吊顶或桌面 IAQ 终端，公区大屏实时公开 6 项核心指标',
          '云端留存历史趋势数据，支撑高污染季 PM2.5 管控与 RESET / WELL 持续监测',
          '针对既有商办局部过冷过热、幕墙渗漏或结露发霉，开展红外热工与霉菌溯源',
        ],
        deliverables: ['7×24 IAQ 大屏与云端导出服务', '既有建筑外围护红外与霉菌诊断报告', '年度复测与三年期再认证支持'],
        standards: ['RESET Air', 'WELL Recertification', 'ISO 6781 红外诊断'],
        linkedServiceId: 'iaq-monitoring',
        linkedServiceName: '室内环境 7×24 实时监测',
      },
    ],
  },
};

export const WELL_DIMENSIONS: WellDimension[] = [
  {
    code: 'A',
    num: '01',
    name: '空气质量',
    enName: 'Air',
    color: '#4E6852',
    zoneHint: '开放办公区与大堂接待区代表呼吸带点位',
    parameters: ['PM2.5 / PM10', '甲醛（HCHO）', 'TVOC', 'CO / CO₂', 'O₃ / NO₂', '新风量核验'],
    method: '现场计量溯源颗粒物与气体直读仪实测，配合主动吸附管采样冷链送交 ISO/IEC 17025 实验室分析。',
    standard: 'IWBI PV Guidebook · Air · ISO 16000',
  },
  {
    code: 'W',
    num: '02',
    name: '水质安全',
    enName: 'Water',
    color: '#4E7A86',
    zoneHint: '茶水间直饮机与末端饮水点（POU）',
    parameters: ['浊度（Turbidity）', '游离余氯 / 总氯', 'pH 值', '总大肠菌群', '重金属（铅/砷/铜等）', '有机物与理化全项'],
    method: '便携浊度仪与余氯仪现场即时测试，并严格按无菌操作采集末端水样，按监管链（CoC）冷链送交 17025 实验室。',
    standard: 'IWBI PV Guidebook · Water · EPA / APHA',
  },
  {
    code: 'L',
    num: '03',
    name: '光环境',
    enName: 'Light',
    color: '#B29064',
    zoneHint: '近幕墙采光带与内区典型工位水平/垂直眼位',
    parameters: ['工作面水平照度（lux）', '节律光等效勒克斯（EML）', '显色指数（CRI / R9）', '室内眩光与色温校核'],
    method: '采用经第三方校准的光谱照度计在工位桌面与眼位高度开展多点实测，核验视觉舒适与昼夜节律照明达标。',
    standard: 'IWBI PV Guidebook · Light · CIE',
  },
  {
    code: 'S',
    num: '04',
    name: '声环境',
    enName: 'Sound',
    color: '#7B9076',
    zoneHint: '多功能会议室、隔断私密区及开放办公背景点位',
    parameters: ['背景噪声（dBA / NC）', '现场空气声隔声（NIC / DnT,w）', '混响时间（T60）'],
    method: '采用 IEC 61672 1 级精度声级计与无指向性十二面体声源，实测空调末端运行工况下的噪声、隔声与混响性能。',
    standard: 'IWBI PV Guidebook · Sound · IEC 61672 / ISO 16283',
  },
  {
    code: 'T',
    num: '05',
    name: '热舒适',
    enName: 'Thermal',
    color: '#967858',
    zoneHint: '幕墙周边热负荷区与核心空调分区',
    parameters: ['干球温度（DBT）', '相对湿度（RH）', '室内风速（Air Speed）', '平均辐射温度（MRT）'],
    method: '采用校准热舒适综合测试仪，结合建筑围护幕墙周边区与内区分区实测，校核 PMV / PPD 热舒适达标。',
    standard: 'IWBI PV Guidebook · Thermal · ASHRAE 55',
  },
];

export const WELL_WORKFLOW_STEPS = [
  {
    code: '01',
    title: '预检测排查与前置整改（Pre-PV）',
    timing: 'T−4 周',
    shortTiming: 'Pre-PV 摸排',
    detail: '正式验证前 2–4 周进场摸排超标隐患，定位暖通、水路与声光薄弱环节并跟进复测确认，降低正式验收返工与延期风险。',
  },
  {
    code: '02',
    title: '分区布点与计量溯源准备',
    timing: 'T−2 周',
    shortTiming: '整改与复测',
    detail: '按建筑面积与常驻人数编制 Sampling Plan，核验新风运行与满载工况，全套现场直读仪与采样泵均附有效第三方计量校准溯源证书。',
  },
  {
    code: '03',
    title: '持证 PTA 现场采样与冷链送检',
    timing: 'T 节点',
    shortTiming: '正式 PV 采样',
    detail: '由 IWBI 认证 WELL PTA 工程师现场执行多点实测与无菌采样，水样与吸附管按监管链（CoC）全程冷链送交 ISO/IEC 17025 认可实验室。',
  },
  {
    code: '04',
    title: '官方评审递交与持续复测衔接',
    timing: 'T+3~4 周',
    shortTiming: '递交 IWBI',
    detail: '汇总原始记录与实验室合规报告递交 IWBI 评审，配合官方技术澄清直至获证，并平稳衔接年度持续监测与三年期再认证复测。',
  },
] as const;

export const LCA_STAGES: LcaStageItem[] = [
  {
    id: 'a1-a3',
    code: 'A1–A3',
    name: '建材生产阶段（Product Stage）',
    share: '62–68%',
    description: '涵盖原材料开采、运输至工厂与建材制造过程，是新建建筑隐含碳排放的绝对主体。',
    levers: ['采用高矿粉/粉煤灰掺合料低碳混凝土', '提升电炉短流程再生钢材比例', '优选具备第三方 EPD 的玻璃幕墙与保温材料'],
  },
  {
    id: 'a4-a5',
    code: 'A4–A5',
    name: '运输与施工建造（Construction Stage）',
    share: '7–10%',
    description: '核算建材运抵工地及现场施工机械能耗、损耗与废弃物处置产生的碳排放。',
    levers: ['优先选用半径可控的本地化建材供应', '通过装配式预制与 BIM 精细算量减少现场损耗'],
  },
  {
    id: 'b1-b5',
    code: 'B1–B5',
    name: '使用维护与构件更换（Use & Replacement）',
    share: '18–24%',
    description: '在 60 年建筑评价期内，幕墙密封、室内装修与机电设备周期性更换形成的累计隐含碳。',
    levers: ['提高外围护与机电系统耐久性以延长更换周期', '选择模块化易拆换低隐含碳装饰构造'],
  },
  {
    id: 'c1-c4',
    code: 'C1–C4',
    name: '拆除与生命期末处置（End of Life）',
    share: '3–5%',
    description: '涵盖建筑生命期末拆除解体、清运、回收利用与最终填埋处置排放。',
    levers: ['采用可回收钢结构与可拆解铝合金幕墙体系', '输出完整材料清单支撑未来建筑循环利用'],
  },
];

export const LCA_HOTSPOTS = [
  { name: '混凝土主体与核心筒', share: 46, color: '#4E6852', note: '低碳胶凝材料替代潜力最高' },
  { name: '钢结构与楼承板', share: 22, color: '#7B9076', note: '再生钢材与轻量化截面优化' },
  { name: '玻璃与铝合金幕墙', share: 19, color: '#B29064', note: '低碳电解铝与中空玻璃 EPD 优选' },
  { name: '室内装饰与机电管网', share: 13, color: '#C9AE84', note: '60 年周期更换频次与材质控制' },
] as const;

export const LCA_LEED_METRICS = [
  { code: 'GWP', label: '全球变暖潜值', reduction: -16.5 },
  { code: 'ODP', label: '臭氧消耗潜值', reduction: -15.0 },
  { code: 'AP', label: '酸化潜值', reduction: -14.0 },
  { code: 'EP', label: '富营养化潜值', reduction: -12.0 },
  { code: 'POCP', label: '光化学臭氧生成', reduction: -15.0 },
  { code: 'NRE', label: '非再生能源消耗', reduction: -13.0 },
] as const;

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'well-pv',
    code: '01',
    shortTitle: 'WELL 官方性能验证',
    title: 'WELL 官方性能验证（PV）与预检测（Pre-PV）',
    category: '官方性能验证与现场实测',
    summary:
      '作为 IWBI 认可官方性能验证机构（WELL PTO），由持证 WELL PTA 团队独立执行空气、水质、光、声、热五维现场实测，配以 Pre-PV 预检与 ISO/IEC 17025 送检质控闭环。',
    standards: ['IWBI PV Guidebook', 'WELL v2 / WELL Core', 'ASHRAE 55', 'ISO/IEC 17025'],
    image: '/images/svc-well-office.webp',
    imageCaption: 'WELL 官方五维性能验证与自然采光健康办公实景',
    highlights: [
      { title: '五维精确实测全覆盖', detail: '涵盖颗粒物/甲醛/TVOC/气体、饮水浊度余氯菌群重金属、EML/照度/CRI、背景噪声/隔声/混响与热舒适。' },
      { title: 'Pre-PV 前置风险排查', detail: '正式验证前 2–4 周进场摸排超标隐患，定位整改重点并复测确认，降低正式验收返工延期风险。' },
      { title: '计量溯源与 17025 质控链', detail: '按面积与常驻人数编制 Sampling Plan，全套仪器具计量校准溯源，水样与吸附管按 CoC 冷链送检。' },
    ],
    deliverables: ['Sampling Plan 分区布点方案', 'Pre-PV 风险排查与复测报告', 'WELL 官方 PV 原始记录与 17025 合规报告'],
  },
  {
    id: 'leed-iaq',
    code: '02',
    shortTitle: 'LEED 竣工空气检测',
    title: 'LEED 竣工室内空气质量检测（EQc IAQ Testing）',
    category: '官方性能验证与现场实测',
    summary:
      '针对 LEED BD+C / ID+C 室内空气质量评估得分项（EQc Indoor Air Quality Assessment），在装修完工、正式入驻前执行 EPA / ISO 16000 主动采样与 ISO/IEC 17025 实验室分析，以 Option 2 空气实测替代高能耗大风量冲刷（Flush-out），稳妥获取 GBCI 认可得分。',
    standards: ['LEED v4 / v4.1 / v5 EQc IAQ', 'Option 2 Air Testing', 'EPA TO-11A / TO-17', 'ISO 16000', 'ISO/IEC 17025'],
    image: '/images/svc-leed-iaq-sampling.webp',
    imageCaption: 'LEED 竣工入驻前室内空气主动采样与颗粒物现场实测',
    highlights: [
      {
        title: 'Option 2 竣工实测替代大风量冲刷（Flush-out）',
        detail: 'LEED 空气质量评估得分必须通过入驻前实测或大风量冲刷获取（不能用运营期传感器监测替代）。对于工期紧、空调冷热负荷高的商办项目，采用主动采样可在较短测试窗口内直接出具 17025 量化报告，显著压缩工期与冲刷能耗。',
      },
      {
        title: '全项污染物主动采样与 17025 实验室分析',
        detail: '按分区代表性布点，采集甲醛（HCHO）、TVOC、PM10 / PM2.5、一氧化碳（CO）、臭氧（O₃）及目标挥发物（Target VOCs），按监管链（CoC）送交 ISO/IEC 17025 认可实验室出具 GBCI 审图合规报告。',
      },
      {
        title: 'WELL + LEED 双体系协同进场采样',
        detail: '针对同步推进 WELL 与 LEED 的甲级写字楼及企业总部办公，统筹新风工况、布点方案与竣工采样窗口，减少重复进场与复测成本。',
      },
    ],
    deliverables: ['LEED EQc 空气采样布点方案', 'ISO/IEC 17025 实验室合规检测报告', 'GBCI 官方审图技术澄清支持'],
  },
  {
    id: 'building-lca',
    code: '03',
    shortTitle: '建筑 LCA 隐含碳核算',
    title: '建筑全生命周期隐含碳核算（LCA）与低碳比选',
    category: '专项核算、模拟与技术协同',
    summary:
      '按 EN 15978 核算混凝土、钢材、幕墙及机电装修从生产建造至拆除处置的隐含碳排放，基于 BoQ / BIM 量化低碳方案减碳潜力，直接支撑 LEED v4.1/v5 隐含碳得分与 ESG 碳披露。',
    standards: ['EN 15978', 'ISO 14040 / 14044', 'LEED v4.1 / v5 Whole-Building LCA', 'GB/T 51366'],
    image: '/images/svc-lca-axonometric.webp',
    imageCaption: '建筑四层结构轴测隐含碳热点拆解模型',
    highlights: [
      { title: '全生命周期隐含碳核算', detail: '覆盖 A1–A3 建材生产、A4–A5 运输施工、B 运维更换至 C 拆除处置四阶段边界。' },
      { title: 'BoQ / BIM 高碳热点定位', detail: '拆解混凝土主体、钢结构、玻璃铝合金幕墙与装修机电四大热点占比，聚焦高性价比降碳抓手。' },
      { title: '基准 vs 低碳比选与审图回复', detail: '量化高掺合料混凝土、再生钢材及轻量化构造对 LEED 六项环境影响类别的降幅，并跟进 GBCI 审图技术答复。' },
    ],
    deliverables: ['建筑隐含碳热点分布图谱', '基准方案与低碳优化比选报告', 'LEED 隐含碳审图技术回复与 ESG 数据底稿'],
  },
  {
    id: 'commissioning-becx',
    code: '04',
    shortTitle: '机电调试与外围护 BECx',
    title: '机电系统调试、外围护气密与红外诊断（Cx / BECx）',
    category: '官方性能验证与现场实测',
    summary:
      '支撑 LEED EA 基本/增强调试与外围护调试（BECx），覆盖设计热工审图、现场水密气密见证、鼓风门气密实测与红外热成像扫描，同时提供 LEED Residential Provider 住宅现场核验与既有楼宇冷桥霉菌溯源。',
    standards: ['ASHRAE Guideline 0', 'ASTM E2813', 'ASTM E779 / ISO 9972', 'LEED Cx / BECx', 'LEED Residential Provider'],
    image: '/images/svc-becx-commissioning.webp',
    imageCaption: 'LEED 机电与外围护现场调试、鼓风门气密与红外热成像诊断',
    highlights: [
      { title: '设计热工审图与调试计划', detail: '审核幕墙、屋面及门窗节点保温连续性与热桥控制，编制符合 LEED EA 要求的 Cx / BECx 调试计划。' },
      { title: '施工见证、鼓风门气密与住宅核验', detail: '见证水密气密与 HVAC/BMS 功能性能测试，开展鼓风门气密实测及 LEED Residential Provider 住宅现场检查。' },
      { title: '红外热成像与运营期霉菌溯源', detail: '针对在用建筑局部过冷过热、幕墙渗漏结露与墙面霉变开展红外与热湿根因排查，提供落地修缮建议。' },
    ],
    deliverables: ['Cx / BECx 调试计划与审图清单', '鼓风门气密测试与红外热成像诊断报告', '最终调试报告与运维交接文档'],
  },
  {
    id: 'acoustics',
    code: '05',
    shortTitle: 'LEED / WELL 建筑声学实测',
    title: 'LEED / WELL 建筑声学现场实测与隔声诊断',
    category: '官方性能验证与现场实测',
    summary:
      '专项支撑 LEED EQ 建筑声学性能得分项（Acoustic Performance）与 WELL Sound 声环境条款。轻质隔墙实验室 STC/Rw 值常因吊顶通槽、门缝密封与管线穿墙产生 10–15 dB 现场衰减，需以 IEC 61672 1 级声级计与无指向性声源现场实测核验真实达标余量。',
    standards: ['LEED EQ Acoustic Performance', 'WELL Sound', 'IEC 61672 Class 1', 'ISO 16283', 'ISO 3382', 'ASTM E336'],
    image: '/images/svc-acoustic-office-test.webp',
    imageCaption: 'IEC 61672 1 级声级计与无指向性十二面体声源办公会议室现场实测',
    highlights: [
      { title: 'HVAC 背景噪声评价（dBA / NC）', detail: '实测空调末端、新风机组及室外交通传入噪声，核验会议室、开放办公区、客房与教室是否满足 LEED / WELL 静音限值。' },
      { title: '现场空气声与撞击声隔声（NIC / DnT,w）', detail: '采用无指向性十二面体声源与标准撞击器实测隔墙、玻璃隔断、外窗及楼板现场隔声（DnT,w / NIC / ASTC / L’nT,w）。' },
      { title: '混响时间（T60）与漏声整改复测', detail: '实测会议室与礼堂混响时间（T60）及语音清晰度（STI），同步定位吊顶通槽、门框密封与风口漏声并跟进复测闭环。' },
    ],
    deliverables: ['LEED EQ / WELL 建筑声学实测合规报告', '隔声薄弱点诊断与工程整改建议', '整改后复测确认记录'],
  },
  {
    id: 'green-materials',
    code: '06',
    shortTitle: '建材 VOC 检测与核验',
    title: '低挥发建材实验室检测与源头合规核验',
    category: '官方性能验证与现场实测',
    summary:
      '围绕 LEED EQ 低挥发材料与 WELL Materials 条款，将环保限值前置至检测规范与生产工厂尽调，结合 ISO/IEC 17025 实验室单品 VOC 含量、气候舱释放与 SVHC 检测，从源头保障竣工空气一次达标。',
    standards: ['WELL Low-Emitting', 'LEED v4.1 Materials', 'RESET Materials', 'CDPH v1.2', 'ISO/IEC 17025'],
    image: '/images/svc-materials-site.webp',
    imageCaption: '建筑装饰材料源头环保管控与施工现场抽检',
    highlights: [
      { title: '低挥发检测技术条款前置', detail: '明确涂料、胶粘剂、人造板、地毯、密封胶及家具的 VOC 限值与认可测试方法，减少进场后退货风险。' },
      { title: '建材工厂尽调与 17025 送检', detail: '深入生产端核验配方与质控体系，委托认可实验室执行 VOC 含量、气候舱释放与 SVHC 高关注物质检测。' },
      { title: '进场台账抽核与竣工闭环', detail: '逐批核查进场检测证书与合规台账，竣工后结合室内空气实测数据形成源头至末端的完整证据链。' },
    ],
    deliverables: ['低挥发材料检测技术规范', '建材工厂尽职调查与 17025 检测报告', '进场低挥发材料合规核验台账'],
  },
  {
    id: 'iaq-monitoring',
    code: '07',
    shortTitle: '室内环境 7×24 实时监测',
    title: '室内环境 7×24 实时在线监测与公区大屏',
    category: '官方性能验证与现场实测',
    summary:
      '独立于竣工单次采样的运营期持续感知业务：面向在用甲级写字楼、企业总部与商业空间，部署多形态连续监测终端与公区大屏，全天候追踪 6 项核心空气参数并云端留存趋势，支撑 RESET Air、WELL A08 持续监测、LEED O+M 运营表现及高污染季新风策略优化。',
    standards: ['RESET Air', 'WELL A08 持续监测', 'LEED O+M 运营绩效', '7×24 连续传感网络'],
    image: '/images/case-hk-iaq-monitoring.webp',
    imageCaption: '甲级办公空间 7×24 室内空气质量连续监测终端实景',
    highlights: [
      { title: '多形态终端按区灵活布设', detail: '依据空间面积、功能分区与新风系统划分点位，提供壁挂、吊顶及桌面多形态传感终端，全天候连续采集 PM2.5、CO₂、甲醛（HCHO）、TVOC、温度与相对湿度。' },
      { title: '公区大屏实时公开与云端趋势留存', detail: '监测数据实时接入办公大堂或茶水间屏幕面向员工公开透明，云端自动归档历史曲线并支持一键导出，辅助物业及时联动新风过滤与换气策略。' },
      { title: '衔接 RESET Air、WELL 年度再认证与 ESG 披露', detail: '将竣工阶段的一次性达标延伸为运营期全年持续合规，直接满足 RESET Air 持续审核、WELL 年度监测提交及企业 ESG 健康办公数据留痕需求。' },
    ],
    deliverables: ['IAQ 连续监测点位规划与终端部署', '公区实时展示大屏与云端数据导出', '年度校准运维与 RESET / WELL 持续监测数据支撑'],
  },
  {
    id: 'simulation-advisory',
    code: '08',
    shortTitle: '物理模拟与认证技术协同',
    title: '建筑物理模拟与多体系认证技术协同',
    category: '专项核算、模拟与技术协同',
    summary:
      '基于能源冷负荷、自然采光与热舒适量化模拟，结合百余项沪港及亚太获证项目的官方审图经验，为业主与项目团队提供技术可行性校核、疑难节点优化与审图澄清闭环支持。',
    standards: ['ASHRAE 90.1 / 55', 'LEED v4 / v4.1 / v5', 'WELL v2', 'BREEAM', '中国绿建标识'],
    image: '/images/svc-consulting-bridge.webp',
    imageCaption: '现代建筑几何采光与围护物理性能模拟协同',
    highlights: [
      { title: '能耗、采光与热舒适物理模拟', detail: '依托动态能耗、全年自然采光、眩光与热舒适模型量化优化围护与机电配置，支撑 LEED 能源得分与节能校核。' },
      { title: '多体系技术路径与得分可行性把关', detail: '结合现场实测积累的真实达标余量数据，在前期协助评估 LEED、WELL、BREEAM、中国绿建及 RESET 的技术重难点与成本边界。' },
      { title: '设计节点复核与官方审图技术澄清', detail: '围绕声、光、水、气、热工与隐含碳关键条文提供图纸复核与 GBCI / IWBI 审图技术答复支持，保障项目稳妥获证。' },
    ],
    deliverables: ['能源 / 日光 / 热舒适模拟报告', '多体系技术可行性与得分路径校核', '关键节点复核与官方审图技术答复'],
  },
];
