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
  category: '绿色建筑与低碳咨询' | '调试与现场性能测试';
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
    subtitle: '面向新建甲级写字楼、商业综合体、工业研发厂房与高端住宅社区',
    stages: [
      {
        step: '01',
        name: '策划与建筑模拟',
        focus: '在方案与扩初前期把能耗、采光、声学与隐含碳风险量化前置',
        actions: [
          '确定 LEED / WELL / 中国绿建 / BREEAM 等目标体系与得分路径',
          '开展能源冷负荷、自然采光、热舒适与声学模拟优化机电与幕墙配置',
          '基于 BoQ / BIM 开展建筑 LCA 基准与低碳建材方案比选',
        ],
        deliverables: ['认证可行性与得分策划书', '建筑物理模拟优化报告', '建筑全周期隐含碳比选报告'],
        standards: ['ASHRAE 90.1', 'EN 15978', 'LEED v4.1 / v5'],
        linkedServiceId: 'consulting-simulation',
        linkedServiceName: '全过程咨询与建筑物理模拟',
      },
      {
        step: '02',
        name: '设计复核与招标规范',
        focus: '将环保限值、围护热工与调试条款准确写入施工图与采购合同',
        actions: [
          '按方案、扩初、施工图逐轮开展绿色建筑合规文档与节点复核',
          '编制涂料、胶粘剂、板材及家具低挥发招标技术规范与送检要求',
          '审核幕墙屋面热工保温连续性并编制机电/外围护调试计划（Cx / BECx Plan）',
        ],
        deliverables: ['多轮设计复核意见单', '绿色采购招标技术规范书', '项目专属 Cx / BECx 调试计划'],
        standards: ['ASHRAE Guideline 0', 'ASTM E2813', 'WELL / LEED 低挥发限值'],
        linkedServiceId: 'green-materials',
        linkedServiceName: '绿色建材管控与采购规范',
      },
      {
        step: '03',
        name: '施工跟踪与源头抽检',
        focus: '把控建材生产源头、隐蔽保温构造与现场水密气密见证',
        actions: [
          '深入关键建材工厂开展尽职调查，并委托 17025 实验室执行 VOC/SVHC 检测',
          '驻场巡检围护保温连续性、幕墙水密气密测试及声学隔墙封堵做法',
          '同步执行 LEED Residential Provider 住宅隐蔽工程核验与阶段检查',
        ],
        deliverables: ['建材工厂尽调与 17025 检测报告', '施工巡检与隐蔽工程核验记录', '幕墙及机电调试过程见证清单'],
        standards: ['ISO/IEC 17025', 'LEED Residential Provider', 'RESET Materials'],
        linkedServiceId: 'commissioning-becx',
        linkedServiceName: '机电与外围护调试（Cx/BECx）',
      },
      {
        step: '04',
        name: '竣工实测与官方验证',
        focus: '以计量溯源仪器与持证团队实测核验真实竣工性能',
        actions: [
          '执行空调机电联调、鼓风门外围护气密实测与红外热成像冷桥扫描',
          '采用 1 级声级计与十二面体声源完成背景噪声、现场隔声与混响测试',
          '正式 PV 前 2–4 周开展 Pre-PV 预检排查，随后由持证 PTA 执行 WELL 官方验证',
        ],
        deliverables: ['建筑声学实测与整改复测报告', '鼓风门气密与红外诊断报告', 'WELL 官方 PV 实测递交包'],
        standards: ['IWBI PV Guidebook', 'IEC 61672 Class 1', 'ISO 16283'],
        linkedServiceId: 'well-pv',
        linkedServiceName: 'WELL 官方性能验证（PV）',
      },
      {
        step: '05',
        name: '交付运维与持续监测',
        focus: '衔接运维交接培训、7×24 空气透明化与周期再认证',
        actions: [
          '协助编制物业可持续运维手册与租户装修绿色导则，组织运维交接培训',
          '部署 7×24 IAQ 实时监测终端与公区大屏展示，追踪高污染季室内空气品质',
          '跟进 IWBI / GBCI 官方审图澄清，并平滑衔接年度性能验证与三年期再认证',
        ],
        deliverables: ['最终调试报告与运维培训记录', '7×24 IAQ 监测部署与云端数据', '官方获证与再认证持续计划'],
        standards: ['RESET Air', 'WELL Annual / Recertification', 'LEED O+M'],
        linkedServiceId: 'iaq-monitoring',
        linkedServiceName: 'IAQ 7×24 实时监测服务',
      },
    ],
  },
  existingTenant: {
    label: '既有建筑与企业租户（ID+C / O+M）',
    subtitle: '面向跨国企业总部办公装潢、在用甲级写字楼升级与既有商业诊断',
    stages: [
      {
        step: '01',
        name: '现状诊断与认证定档',
        focus: '快速评估既有空间机电、声光水气条件与认证可行性',
        actions: [
          '踏勘既有大楼新风、饮水、照明与声学基线条件，识别改造约束点',
          '结合租户总部 ESG 要求与装潢周期制定 WELL v2 / LEED ID+C 评分定档方案',
          '核算关键装修材料与改造做法的隐含碳与健康达标边界',
        ],
        deliverables: ['空间基线诊断评估报告', 'WELL / LEED 评分表与职责分工', '改造工期与测试节点总控表'],
        standards: ['WELL v2', 'LEED v4.1 ID+C', 'ASHRAE 62.1'],
        linkedServiceId: 'consulting-simulation',
        linkedServiceName: '全过程咨询与建筑物理模拟',
      },
      {
        step: '02',
        name: '装潢图纸与选材前置',
        focus: '在采购与施工图阶段杜绝甲醛、TVOC 超标与会议室串音隐患',
        actions: [
          '复核办公照明照度/节律光（EML）配光、会议室隔声构造与净水点位布局',
          '建立低挥发建材与办公家具环保清单，将送检限值纳入总包及家具合同',
          '前置校核新风风量分配与传感器点位布线条件',
        ],
        deliverables: ['装潢声光水气设计复核单', '低挥发建材与家具合规清单', 'IAQ 传感器布点与供电点位图'],
        standards: ['WELL Low-Emitting', 'WELL Light / Sound', 'CDPH v1.2'],
        linkedServiceId: 'green-materials',
        linkedServiceName: '绿色建材管控与采购规范',
      },
      {
        step: '03',
        name: '进场抽检与风口初测',
        focus: '施工关键节点抽查材料批次、隔墙封堵与空调末端噪声',
        actions: [
          '核查进场涂料、胶粘剂、地毯与板材批次环保报告，必要时抽样送 17025 复核',
          '检查吊顶通槽封堵、门框密封条与风口静音风量平衡，防止隔声衰减',
          '交付前指导净水末端管路冲洗与新风强化吹扫',
        ],
        deliverables: ['进场材料合规台账', '声学隐蔽节点巡检整改单', '完工前吹扫与冲洗指导清单'],
        standards: ['ISO/IEC 17025', 'WELL Sound', 'RESET Air'],
        linkedServiceId: 'acoustics',
        linkedServiceName: '建筑声学检测与隔声诊断',
      },
      {
        step: '04',
        name: 'Pre-PV 排查与官方验收',
        focus: '以预检测消除超标返工风险，高效通过 WELL 官方 PV 与 LEED IAQ',
        actions: [
          '正式验收前 2–4 周开展 Pre-PV 预检，提前定位甲醛、余氯、照度或噪声短板',
          '依据常驻人数与面积编制官方 Sampling Plan，全部直读仪具第三方计量校准证',
          '由持证 WELL PTA 现场执行五维实测与冷链送检，协同完成 LEED IAQ 验收',
        ],
        deliverables: ['Pre-PV 风险排查与复测报告', 'WELL 官方 PV 实测数据与 17025 报告', 'LEED IAQ 室内空气检测报告'],
        standards: ['IWBI PV Guidebook', 'ASHRAE 55', 'LEED EQ IAQ Testing'],
        linkedServiceId: 'well-pv',
        linkedServiceName: 'WELL 官方性能验证（PV）',
      },
      {
        step: '05',
        name: '持续监测与运营诊断',
        focus: '保障在用空间长期健康透明，快速排查既有楼宇冷桥渗漏与霉变',
        actions: [
          '按面积灵活部署壁挂、吊顶或桌面 IAQ 终端，公区大屏实时公开 6 项指标',
          '云端留存历史趋势数据，支撑高污染季 PM2.5 管理与 RESET / WELL 持续监测',
          '针对既有商办局部过冷过热、幕墙渗漏或结露发霉，开展红外热工与霉菌溯源',
        ],
        deliverables: ['7×24 IAQ 大屏与云端导出服务', '既有建筑外围护红外与霉菌诊断报告', '年度复测与三年期再认证支持'],
        standards: ['RESET Air', 'WELL Recertification', 'ISO 6781 红外诊断'],
        linkedServiceId: 'iaq-monitoring',
        linkedServiceName: 'IAQ 7×24 实时监测服务',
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
    id: 'consulting-simulation',
    code: '01',
    shortTitle: '绿建咨询与物理模拟',
    title: '绿色建筑全过程咨询与建筑物理模拟',
    category: '绿色建筑与低碳咨询',
    summary:
      '贯通策划启动、设计复核、施工评估与测试运营四阶段，并依托能源冷负荷、自然采光、热舒适与声学模拟在设计前期完成量化优化。',
    standards: ['LEED v4 / v4.1 / v5', 'WELL v2', 'BREEAM', '中国绿建', 'ASHRAE 90.1 / 55'],
    image: '/images/svc-consulting-bridge.webp',
    imageCaption: '现代建筑几何采光与围护性能模拟协同',
    highlights: [
      { title: '全过程四阶段闭环管理', detail: '统筹工作坊培训、方案/扩初/施工图逐轮复核、施工过程审核与竣工验收递交。' },
      { title: '能源与冷负荷模拟', detail: '优化外窗遮阳、冷机与新风系统选型，控制初投资与运行能耗，支撑 LEED 能耗与区域节能规范校核。' },
      { title: '日光、热舒适与声学模拟', detail: '核对采光系数、眩光与照明功率密度，提前识别幕墙过热区与会议室隔声薄弱构造。' },
    ],
    deliverables: ['可持续策略与认证得分策划', '能源 / 日光 / 热舒适 / 声学模拟报告', '多轮设计文档复核与官方递交包'],
  },
  {
    id: 'well-pv',
    code: '02',
    shortTitle: 'WELL 官方性能验证',
    title: 'WELL 官方性能验证（PV）与预检测（Pre-PV）',
    category: '调试与现场性能测试',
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
    id: 'acoustics',
    code: '03',
    shortTitle: '建筑声学与隔声诊断',
    title: '建筑声学检测与隔声诊断',
    category: '调试与现场性能测试',
    summary:
      '轻质隔墙实验室 STC/Rw 值常因吊顶通槽、门缝密封与管线穿墙产生 10–15 dB 现场衰减。采用 1 级精度声级计与标准声源实测核验真实声学性能并定位漏声环节。',
    standards: ['IEC 61672 Class 1', 'ISO 16283', 'ISO 3382', 'ASTM E336', 'GB/T 19889', 'WELL Sound / LEED Acoustic'],
    image: '/images/svc-acoustic-meter.webp',
    imageCaption: 'IEC 61672 1 级声级计现场建筑声学实测',
    highlights: [
      { title: '背景噪声评价（dBA / NC）', detail: '实测空调末端、新风机组及室外交通噪声，核验会议室、办公区、客房与教室静音指标。' },
      { title: '现场空气声与撞击声隔声', detail: '采用十二面体声源与标准撞击器实测隔墙、玻璃隔断、外窗及楼板隔声（DnT,w / NIC / ASTC / L’nT,w）。' },
      { title: '混响清晰度与漏声整改', detail: '实测混响时间（T60）与语音清晰度（STI），同步排查吊顶穿管、门框密封与风口噪声并跟进复测。' },
    ],
    deliverables: ['WELL / LEED 建筑声学合规报告', '隔声薄弱点诊断与工程整改建议', '整改后复测确认记录'],
  },
  {
    id: 'green-materials',
    code: '04',
    shortTitle: '绿色建材与工厂尽调',
    title: '建筑材料检测、工厂尽调与绿色采购规范',
    category: '绿色建筑与低碳咨询',
    summary:
      '将环保限值前置至招标技术规范与生产工厂核查，结合 17025 实验室单品 VOC 含量、气候舱挥发释放与 SVHC 检测，从源头保障竣工空气品质达标。',
    standards: ['WELL Low-Emitting', 'LEED v4.1 Materials', 'RESET Materials', 'ISO/IEC 17025'],
    image: '/images/svc-materials-site.webp',
    imageCaption: '建筑装饰材料源头环保管控与施工现场抽检',
    highlights: [
      { title: '绿色采购招标技术规范', detail: '将涂料、胶粘剂、人造板、地毯、密封胶及家具的环保限值与送检要求写入招标文件与采购合同。' },
      { title: '建材工厂尽调与单品送检', detail: '深入生产端核验配方与质控体系，委托 17025 实验室执行 VOC 含量、气候舱释放与 SVHC 高关注物质检测。' },
      { title: '进场抽核与竣工空气验证', detail: '进场抽检批次检测报告，竣工后结合室内空气实测与监测数据形成闭环验证。' },
    ],
    deliverables: ['绿色采购招标技术条款', '建材工厂尽职调查与 17025 检测报告', '进场低挥发材料合规总台账'],
  },
  {
    id: 'commissioning-becx',
    code: '05',
    shortTitle: '机电与外围护调试',
    title: '机电与外围护调试（Cx/BECx）及气密霉菌诊断',
    category: '调试与现场性能测试',
    summary:
      '覆盖设计热工审图、施工现场水密气密见证与运营期异常排查，综合运用鼓风门气密实测与红外热成像扫描，解决幕墙冷桥、结露发霉与空调能耗失衡。',
    standards: ['ASHRAE Guideline 0', 'ASTM E2813', 'ASTM E779 / ISO 9972', 'LEED Cx / BECx', 'LEED Residential Provider'],
    image: '/images/svc-becx-lift.webp',
    imageCaption: '幕墙高空现场检验、热工剖面、红外热成像与鼓风门气密实测',
    highlights: [
      { title: '设计阶段：围护热工审图与计划', detail: '审核幕墙、屋面及门窗节点保温连续性与热桥控制，编制项目专属 Cx / BECx 调试计划。' },
      { title: '施工验收：气密实测与红外扫描', detail: '见证水密气密与 HVAC/BMS 联调，开展鼓风门气密测试（兼顾 LEED Residential Provider 住宅核验）与红外扫描。' },
      { title: '运营诊断：温湿异常与霉菌溯源', detail: '针对局部过冷过热、渗漏结露与墙面霉变开展红外与热湿根因排查，协助制定整改方案。' },
    ],
    deliverables: ['Cx / BECx 调试计划与审图清单', '鼓风门气密测试与红外热成像诊断报告', '最终调试报告与运维交接文档'],
  },
  {
    id: 'building-lca',
    code: '06',
    shortTitle: '建筑 LCA 与低碳比选',
    title: '建筑全生命周期评价（LCA）与低碳比选',
    category: '绿色建筑与低碳咨询',
    summary:
      '按 EN 15978 核算混凝土、钢材、幕墙及机电装修从生产建造至拆除处置的隐含碳排放，基于 BoQ / BIM 量化低碳方案减碳潜力，支撑 LEED v4.1/v5 与 ESG 碳披露。',
    standards: ['EN 15978', 'ISO 14040 / 14044', 'LEED v4.1 / v5 Whole-Building LCA', 'GB/T 51366'],
    image: '/images/svc-lca-axonometric.webp',
    imageCaption: '建筑四层结构轴测隐含碳热点拆解模型',
    highlights: [
      { title: '全生命周期隐含碳核算', detail: '覆盖 A1–A3 建材生产、A4–A5 运输施工、B 运维更换至 C 拆除处置四阶段边界。' },
      { title: 'BoQ / BIM 高碳热点定位', detail: '拆解混凝土主体、钢结构、玻璃铝合金幕墙与装修机电四大热点占比。' },
      { title: '基准 vs 低碳多方案比选', detail: '量化高掺合料混凝土、再生钢材及轻量化构造对 LEED 六项环境影响类别的降幅。' },
    ],
    deliverables: ['建筑隐含碳热点分布图谱', '基准方案与低碳优化比选报告', 'LEED 隐含碳审图技术回复与 ESG 数据底稿'],
  },
  {
    id: 'iaq-monitoring',
    code: '07',
    shortTitle: 'IAQ 7×24 实时监测',
    title: '室内空气质量（IAQ）7×24 实时监测',
    category: '调试与现场性能测试',
    summary:
      '通过壁挂、吊顶及桌面多形态传感部署，7×24 连续采集 6 项核心空气参数并接入公区大屏透明展示与云端留存，直接支撑 RESET Air、WELL 持续监测与高污染季管理。',
    standards: ['RESET Air', 'WELL Continuous Monitoring', 'LEED O+M / v5 EQ'],
    image: '/images/svc-iaq-office.webp',
    imageCaption: '甲级健康办公空间 7×24 室内空气质量实时监测',
    highlights: [
      { title: '多形态灵活部署', detail: '按面积与功能分区科学布点，支持壁挂、吊顶常规电源供电及桌面摆放，适配新建与在用办公。' },
      { title: '6 项核心指标大屏透明', detail: '全天候监测甲醛、PM2.5、CO₂、TVOC、温度与相对湿度，实时同步办公区显示屏公开展示。' },
      { title: '云端趋势与持续合规', detail: '历史记录自动留存并支持随时导出，辅助优化新风启停策略并应对高污染季 PM2.5 波动。' },
    ],
    deliverables: ['传感器分区布点与安装调试', '办公区实时空气质量公示界面', '云端历史数据留存、趋势导出与认证对接'],
  },
];
