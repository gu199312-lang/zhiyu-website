export interface NavItem {
  label: string;
  enLabel: string;
  href: string;
}

export interface KpiItem {
  value: string;
  unit?: string;
  label: string;
  detail: string;
  accent: 'moss' | 'champagne';
}

export interface CooperationMode {
  code: string;
  title: string;
  tag: string;
  description: string;
  deliverables: string[];
  accent: 'moss' | 'champagne';
}

export interface KickoffStep {
  step: string;
  title: string;
  detail: string;
}

export const SITE = {
  brandZh: '智禹企业管理咨询有限公司',
  brandShortZh: '智禹咨询',
  brandEn: 'ZHIYU Management Consulting Co., Ltd.',
  domain: 'www.zyconsult.com.cn',
  foundedYear: 2012,
  tagline: '绿色与健康建筑官方性能验证与专项实测机构',
  summary:
    '2012 年创立于上海，专注绿色与健康建筑现场性能验证、专项工程实测与低碳技术核算。具备 IWBI 官方 WELL 性能验证机构（WELL PTO）、USGBC 组织会员与 GBCI LEED Residential Provider 三重官方身份，依托计量溯源仪器、ISO/IEC 17025 实验室协作链及百余项国际认证实战经验，服务中国内地、香港及东南亚项目。',
  serviceRegions: ['上海', '香港', '中国内地重点城市', '东南亚'],

  /**
   * 官方公开联系信息（按当前口径先留空；待确认公司统一商务邮箱、地址与电话后直接填写此处，全站自动生效）
   */
  contact: {
    email: '',
    phone: '',
    shanghaiAddress: '',
    hkAddress: '',
    icpRecord: '',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: '首页', enLabel: 'Home', href: '/' },
  { label: '关于智禹', enLabel: 'About', href: '/about' },
  { label: '技术服务', enLabel: 'Services', href: '/services' },
  { label: '项目案例', enLabel: 'Projects', href: '/projects' },
  { label: '合作对接', enLabel: 'Contact', href: '/contact' },
];

export const KPI_ITEMS: KpiItem[] = [
  {
    value: '14+',
    unit: '年',
    label: '行业深耕',
    detail: '2012 年创立于上海，持续服务沪港及亚太建筑项目',
    accent: 'moss',
  },
  {
    value: '3',
    unit: '重身份',
    label: '国际官方资质',
    detail: 'IWBI WELL PTO · USGBC 会员 · LEED Residential Provider',
    accent: 'champagne',
  },
  {
    value: '8',
    unit: '大专项',
    label: '验证与技术能力',
    detail: 'WELL 五维 · LEED 空气 · LCA · Cx/BECx · 声学 · 建材 · 7×24 监测 · 物理模拟',
    accent: 'moss',
  },
  {
    value: '100+',
    unit: '项目',
    label: '跨业态实战履历',
    detail: '覆盖甲写、金融办公、生命科学、工业厂房与健康住宅',
    accent: 'champagne',
  },
];

export const CERT_SYSTEMS = [
  'WELL v2 / WELL Core',
  'LEED v4 / v4.1 / v5',
  'RESET Air',
  '中国绿色建筑标识',
  'BREEAM',
  'TREES',
  'TRUE 零废弃',
  'EN 15978 / 零碳隐含碳',
] as const;

export const COOPERATION_MODES: CooperationMode[] = [
  {
    code: '01',
    title: 'WELL 官方性能验证（PV / Pre-PV）',
    tag: 'IWBI 授权 PTO 独立驻场',
    description:
      '承接新建商办、企业总部装潢与健康住宅的认证前预检摸排、官方五维现场采样、17025 送检与 IWBI 评审递交，无缝衔接顾问及项目团队。',
    deliverables: ['Sampling Plan 分区布点方案', 'Pre-PV 风险排查与复测清单', '官方实测数据与 17025 合规报告'],
    accent: 'moss',
  },
  {
    code: '02',
    title: 'LEED 配套实测、调试与 LCA 核算',
    tag: 'LEED 核心技术专项',
    description:
      '提供 LEED EQ 竣工室内空气质量实测、LEED EA 机电与外围护调试（Cx/BECx）、EN 15978 建筑隐含碳核算及建筑声学测试，稳妥拿下高价值技术得分。',
    deliverables: ['LEED EQ 竣工 IAQ 合规报告', 'Cx / BECx 调试与气密红外报告', 'EN 15978 建筑 LCA 低碳比选报告'],
    accent: 'champagne',
  },
  {
    code: '03',
    title: '既有建筑环境诊断与 7×24 监测',
    tag: '运营排查 / 持续合规',
    description:
      '针对在用写字楼、商业与厂房开展红外热成像冷桥/结露霉菌溯源、隔声串音诊断及多形态 7×24 空气监测部署，支撑运营优化与再认证。',
    deliverables: ['红外冷桥与漏声整改建议', '多形态 IAQ 终端布设与大屏公示', '云端历史趋势与再认证数据支撑'],
    accent: 'moss',
  },
  {
    code: '04',
    title: '建筑物理模拟与多体系技术支持',
    tag: '前期量化 / 审图技术闭环',
    description:
      '依托百余项 LEED、WELL、BREEAM 与绿建实战审图经验，提供能耗采光模拟、技术路径校核与官方审图澄清支持，协助业主打通获证全链路。',
    deliverables: ['能耗 / 日光 / 热舒适量化模拟', '多体系技术可行性与得分校核', '关键节点复核与官方审图技术答复'],
    accent: 'champagne',
  },
];

export const KICKOFF_STEPS: KickoffStep[] = [
  {
    step: '01',
    title: '技术边界与工况对齐',
    detail: '明确项目业态、面积、目标体系条款、现场实测专项或模拟需求及关键交付节点',
  },
  {
    step: '02',
    title: '布点方案与排期计划',
    detail: '输出工作范围清单、Sampling Plan 采样逻辑、计量与 17025 实验室衔接及进度计划',
  },
  {
    step: '03',
    title: '驻场实测或专项核算',
    detail: '由持证 WELL PTA 及工程技术团队按节点进场检测、调试见证或开展 LCA / 物理模拟',
  },
  {
    step: '04',
    title: '官方递交与审图闭环',
    detail: '出具权威合规报告并跟进 IWBI / GBCI 技术澄清直至获证，衔接年度监测与再认证',
  },
];
