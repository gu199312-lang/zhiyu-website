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
  tagline: '从前期建筑物理模拟，到现场官方性能实测',
  summary:
    '2012 年创立于上海，长期专注可持续与健康建筑全过程咨询、机电与外围护调试及官方现场性能验证测试。具备 IWBI 官方 WELL 性能验证机构（WELL PTO）、USGBC 组织会员与 LEED Residential Provider 三重身份，服务覆盖中国内地、香港及东南亚区域。',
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
    detail: '2012 年创立于上海，专注绿色与健康建筑咨询及实测',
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
    value: '7',
    unit: '大专项',
    label: '现场实测能力',
    detail: '空气、水质、光、声、热、外围护气密与 7×24 IAQ 监测',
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
  'LEED v4 / v4.1 / v5',
  'WELL v2 / WELL Core',
  '中国绿色建筑标识',
  'BREEAM',
  'RESET Air',
  'TREES',
  'TRUE 零废弃',
  '零碳建筑 / ESG 隐含碳',
] as const;

export const COOPERATION_MODES: CooperationMode[] = [
  {
    code: '01',
    title: '全过程绿建与健康咨询',
    tag: '新建开发 / 既有改造',
    description:
      '从前期认证定档、建筑物理模拟到设计复核、招标技术规范、施工跟踪及官方递交的全周期打包管理。',
    deliverables: ['得分策略与模拟优化报告', '绿色建材招标技术条款', '全过程认证递交与审图回复'],
    accent: 'moss',
  },
  {
    code: '02',
    title: 'WELL 官方性能验证（PV / Pre-PV）',
    tag: 'IWBI 认可 PTO 独立执行',
    description:
      '可独立承接已由其他咨询方推进的 WELL 项目，提供认证前预检测排查、分区采样、17025 送检与官方 PV 递交。',
    deliverables: ['Sampling Plan 分区布点方案', 'Pre-PV 风险排查与复测清单', '官方实测数据与 17025 合规报告'],
    accent: 'champagne',
  },
  {
    code: '03',
    title: '声学、调试与外围护专项诊断',
    tag: '新建验收 / 运营疑难排查',
    description:
      '针对建筑隔声与背景噪声、机电与外围护调试（Cx/BECx）、鼓风门气密核验及红外冷桥/结露霉菌溯源提供独立实测。',
    deliverables: ['1 级声级计实测与整改建议', '红外热成像与鼓风门气密报告', 'Cx / BECx 调试计划与终版报告'],
    accent: 'moss',
  },
  {
    code: '04',
    title: '建筑 LCA 与 7×24 IAQ 持续监测',
    tag: '双碳核算 / 运营空气透明',
    description:
      '围绕 EN 15978 建筑全生命周期隐含碳比选与办公空间 7×24 空气监测部署，支撑 LEED 隐含碳、RESET 与企业 ESG 披露。',
    deliverables: ['建筑碳热点与低碳比选报告', '多形态 IAQ 终端布设与大屏公开', '云端历史数据留存与再认证支撑'],
    accent: 'champagne',
  },
];

export const KICKOFF_STEPS: KickoffStep[] = [
  {
    step: '01',
    title: '需求边界对齐',
    detail: '明确项目业态、面积、目标认证体系或实测专项及关键交付节点',
  },
  {
    step: '02',
    title: '技术方案与排期',
    detail: '输出工作范围清单、采样布点逻辑、计量与实验室衔接及进度计划',
  },
  {
    step: '03',
    title: '咨询模拟或进场实测',
    detail: '由专业咨询与持证 WELL PTA 团队按节点开展模拟审核或驻场检测',
  },
  {
    step: '04',
    title: '官方递交与持续运维',
    detail: '出具权威技术报告并跟进官方审图澄清，衔接年度复测与再认证',
  },
];
