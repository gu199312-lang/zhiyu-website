export type ProjectSector =
  | '甲级写字楼'
  | '金融与跨国办公'
  | '医疗与生命科学'
  | '工业研发制造'
  | '高端健康住宅'
  | '商业更新与教育';

export type ProjectServiceTag =
  | 'WELL 官方 PV / 预检'
  | '7×24 空气实时监测'
  | 'Cx / BECx 与外围护诊断'
  | '多体系技术与性能支持';

export type ProjectRegion = '香港' | '上海' | '北京' | '华东与北方' | '西南与华南';

export interface ProjectItem {
  slug: string;
  name: string;
  enName?: string;
  city: string;
  region: ProjectRegion;
  sector: ProjectSector;
  serviceTag: ProjectServiceTag;
  certifications: string[];
  area?: string;
  year?: string;
  roleSummary: string;
  featured: boolean;
  hasDetailPage: boolean;
  image?: string;
  imageAlt?: string;
  /** Full detail page fields (for flagship cases) */
  overview?: string;
  scopeItems?: string[];
  metrics?: { label: string; value: string }[];
  engineeringValue?: string;
}

export const PROJECTS: ProjectItem[] = [
  // ================= 8 FLAGSHIP PROJECTS WITH DEDICATED DETAIL PAGES =================
  {
    slug: 'invesco-hk',
    name: '景顺投资香港办公室',
    enName: 'Invesco Hong Kong Office',
    city: '香港 · 中环怡和大厦 43–45F',
    region: '香港',
    sector: '金融与跨国办公',
    serviceTag: 'WELL 官方 PV / 预检',
    certifications: ['WELL 官方 PV', 'LEED IAQ 实测', '双金级'],
    area: '约 2,850 m²（3 层）',
    year: '跨国金融总部办公',
    roleSummary: 'WELL 预检测（Pre-PV）· WELL 官方性能验证（PV）· LEED 竣工室内空气质量实测',
    featured: true,
    hasDetailPage: true,
    image: '/images/case-invesco-hk.webp',
    imageAlt: '香港中环怡和大厦外观实拍',
    overview:
      '景顺投资香港办公室位于香港中环地标怡和大厦 43–45 层，总建筑面积约 2,850 平方米。项目同步推进 WELL 与 LEED 双金级认证，对三层跨国金融办公空间的空气品质、直饮水质、节律照明及声环境均提出严苛的现场实测要求。',
    scopeItems: [
      '承接认证前 WELL 预检测（Pre-PV），提前摸排三层办公空间的空气污染物、末端饮水与环境薄弱点并协助整改复测；',
      '作为 IWBI 官方认可性能验证机构（WELL PTO），派遣持证 WELL PTA 团队独立执行正式现场性能验证（Performance Verification）；',
      '同步完成 LEED 室内空气质量（IAQ Testing）现场采样与实验室分析，实现 WELL 与 LEED 双体系实测的高效协同验收。',
    ],
    metrics: [
      { label: '实测覆盖面积', value: '2,850 m²' },
      { label: '服务楼层范围', value: '43–45F（3 层）' },
      { label: '认证等级', value: 'WELL + LEED 双金级' },
      { label: '智禹角色', value: 'Pre-PV + 官方 PV + LEED IAQ' },
    ],
    engineeringValue:
      '通过由同一实测团队统筹预检摸排、官方五维性能验证与 LEED 空气测试，显著压缩双体系进场协调与复测周期，确保跨国金融办公如期高标准启用。',
  },
  {
    slug: 'one-taikoo-place',
    name: '香港太古坊壹号',
    enName: 'One Taikoo Place',
    city: '香港 · 鲗鱼涌',
    region: '香港',
    sector: '甲级写字楼',
    serviceTag: 'WELL 官方 PV / 预检',
    certifications: ['WELL C&S 终铂金', 'LEED 铂金', 'BEAM Plus 铂金'],
    area: '标杆甲级写字楼',
    year: '2018 竣工 / 2020 获证',
    roleSummary: '健康建筑环境性能专项技术支持，助力达成亚洲首个 WELL C&S 终铂金及香港首个三重铂金认证',
    featured: true,
    hasDetailPage: true,
    image: '/images/case-one-taikoo-place.webp',
    imageAlt: '香港太古坊壹号甲级写字楼实景',
    overview:
      '太古坊壹号是香港新一代超甲级写字楼标杆，为亚洲首个获得 WELL Core & Shell 最终铂金认证的商业建筑，同时是香港首个囊括 WELL、LEED 与 BEAM Plus 三重铂金认证的甲级写字楼项目。',
    scopeItems: [
      '围绕 WELL Core & Shell 健康建筑核心性能原则提供专项健康环境技术支持；',
      '协助项目团队在核心筒公共区域、新风过滤与室内污染物控制维度满足国际高标准健康办公要求；',
      '衔接国际评审技术口径，支持项目顺利实现多体系最高等级认证目标。',
    ],
    metrics: [
      { label: '行业里程碑', value: '亚洲首个 WELL C&S 终铂金' },
      { label: '国际认证矩阵', value: 'WELL · LEED · BEAM Plus 三铂金' },
      { label: '所在区域', value: '香港鲗鱼涌核心商办区' },
      { label: '竣工 / 获证', value: '2018 / 2020' },
    ],
    engineeringValue:
      '印证智禹在高标准核心筒写字楼健康环境控制与国际顶配认证技术协同方面的实战经验。',
  },
  {
    slug: 'siemens-nanjing',
    name: '南京西门子数控中心',
    enName: 'Siemens Numerical Control Ltd., Nanjing',
    city: '江苏 · 南京',
    region: '华东与北方',
    sector: '工业研发制造',
    serviceTag: 'Cx / BECx 与外围护诊断',
    certifications: ['LEED 机电与外围护调试', 'Cx / BECx'],
    area: '新建工业研发制造基地',
    year: '2020 交付',
    roleSummary: 'LEED 机电与外围护全周期调试（Cx / BECx），覆盖设计审图、施工现场见证、功能测试与运维培训',
    featured: true,
    hasDetailPage: true,
    image: '/images/case-siemens-nanjing.webp',
    imageAlt: '南京西门子数控中心厂房实景',
    overview:
      '南京西门子数控中心为高精度工业制造与研发基地，对空调温湿度稳定、洁净能耗效率及外围护气密水密性能提出极高工程要求。智禹承担项目 LEED 机电与外围护全周期调试（Cx / BECx）服务。',
    scopeItems: [
      '设计早期介入协同审核暖通空调、自控系统及外围护热工构造，消除施工图阶段潜在性能短板；',
      '施工阶段开展驻场质量审核、关键机电设备安装见证与外围护节点抽查；',
      '竣工验收阶段组织系统功能性能测试（FPT）并完成物业运维团队交接培训与最终调试报告归档。',
    ],
    metrics: [
      { label: '项目业态', value: '高端工业研发与制造厂房' },
      { label: '认证体系', value: 'LEED 全周期调试' },
      { label: '覆盖阶段', value: '设计 → 施工 → 验收 → 运维' },
      { label: '服务范围', value: '机电 Cx + 外围护 BECx' },
    ],
    engineeringValue:
      '保障精密工业厂房空调与围护系统按设计意图稳定运行，降低投产后能耗偏差与高湿季围护维护隐患。',
  },
  {
    slug: 'infinitus-plaza-hk',
    name: '香港无限极广场',
    enName: 'Infinitus Plaza Hong Kong',
    city: '香港 · 上环',
    region: '香港',
    sector: '甲级写字楼',
    serviceTag: 'WELL 官方 PV / 预检',
    certifications: ['WELL 银级', '31,117 m² 大体量预检'],
    area: '约 31,117 m²（30+ 层）',
    year: '甲级写字楼 + 底层商业',
    roleSummary: '大体量在用及改造甲级商办 WELL 空气与饮用水质多层分区预检测（Pre-PV）',
    featured: true,
    hasDetailPage: true,
    image: '/images/case-infinitus-plaza.webp',
    imageAlt: '香港上环无限极广场外立面实拍',
    overview:
      '无限极广场坐落于香港上环干诺道中核心商段，总建筑面积约 31,117 平方米，包含 30 余层甲级写字楼与底层商业裙房。针对大体量在用及升级改造商办的复杂通风与供水分区，智禹承担 WELL 空气与水质预检测工作。',
    scopeItems: [
      '依据建筑体量、多楼层新风系统分区及公区饮水末端布局编制科学抽样方案；',
      '分楼层开展室内空气污染物现场直读/吸附采样及末端饮用水理化与卫生指标排查；',
      '精准定位高人流区域及末梢管网潜在超标风险，提供分项工程整改清单，为正式性能验证奠定达标基础。',
    ],
    metrics: [
      { label: '项目总建面', value: '31,117 m²' },
      { label: '楼宇规模', value: '30+ 层甲写 + 商业裙房' },
      { label: '认证等级', value: 'WELL 银级' },
      { label: '智禹服务', value: 'WELL 空气与水质多层分区预检测' },
    ],
    engineeringValue:
      '在 3 万平方米以上复杂在用商业楼宇中高效完成多层分区抽样摸排，验证了智禹团队在大体量商办实测调度与数据质控上的执行力。',
  },
  {
    slug: 'cook-medical-hk',
    name: '库克医疗香港办事处',
    enName: 'Cook Medical Hong Kong Office',
    city: '香港 · 甲级写字楼',
    region: '香港',
    sector: '医疗与生命科学',
    serviceTag: 'WELL 官方 PV / 预检',
    certifications: ['WELL v2 金级', '亚太区首个'],
    area: '约 2,000 m²',
    year: '2023 获证',
    roleSummary: 'WELL 空气与水质预检测，支持项目取得库克医疗亚太区首个 WELL v2 金级认证及再认证衔接',
    featured: false,
    hasDetailPage: true,
    image: '/images/svc-well-office.webp',
    imageAlt: '自然采光现代健康办公空间',
    overview:
      '库克医疗香港办事处建筑面积约 2,000 平方米，作为跨国医疗器械企业的区域核心办公空间，项目于 2023 年成功获得库克医疗亚太区首个 WELL v2 金级认证，对室内环境健康与持续复测合规保持严格标准。',
    scopeItems: [
      '开展 WELL v2 空气质量与饮用水安全现场预检测（Pre-PV），提前核查工位与茶水间末端达标余量；',
      '针对检测数据提出精细化新风及净水维护优化建议，保障正式性能验证一次顺利过关；',
      '同步建立周期复测基线，衔接后续 WELL 再认证（Recertification）持续性能要求。',
    ],
    metrics: [
      { label: '办公面积', value: '约 2,000 m²' },
      { label: '企业里程碑', value: '亚太区首个 WELL v2 金级' },
      { label: '获证年份', value: '2023 年' },
      { label: '智禹服务', value: 'WELL 空气与水质预检测' },
    ],
    engineeringValue:
      '帮助高标准生命科学跨国企业在亚太区树立健康办公标杆，并将一次性认证达标转化为可持续的运营期空气与水质管理机制。',
  },
  {
    slug: 'shenyang-k11',
    name: '沈阳 K11 艺术购物中心',
    enName: 'Shenyang K11 Select',
    city: '辽宁 · 沈阳',
    region: '华东与北方',
    sector: '商业更新与教育',
    serviceTag: 'Cx / BECx 与外围护诊断',
    certifications: ['运营期外围护评估', '红外热成像诊断'],
    area: '大型艺术商业综合体',
    year: '严寒地区运营期诊断',
    roleSummary: '运营期建筑外围护热工性能评估、红外热成像冷桥与渗漏排查及工程整改建议',
    featured: false,
    hasDetailPage: true,
    image: '/images/case-shenyang-k11.webp',
    imageAlt: '沈阳 K11 艺术购物中心建筑外观',
    overview:
      '沈阳地处严寒气候区，冬季室外低温与大温差对大型商业综合体幕墙气密性与热桥控制构成严峻考验。针对运营期局部室内过冷及热工失温问题，智禹开展专项外围护性能评估与红外热成像扫描诊断。',
    scopeItems: [
      '针对运营期温湿异常与冷风渗透区域，制定严寒工况外围护现场诊断方案；',
      '采用高精度红外热成像技术全面扫描玻璃幕墙、开启扇、转角节点及屋面交接处的隐蔽冷桥与漏风路径；',
      '系统梳理热工缺陷分布图谱，出具可落地的气密密封与保温修缮建议方案，协助运维团队改善体感舒适度并降低采暖能耗。',
    ],
    metrics: [
      { label: '气候分区', value: '严寒气候区（东北）' },
      { label: '项目阶段', value: '既有商业运营期排查' },
      { label: '核心手段', value: '外围护热工评估 + 红外热成像' },
      { label: '解决痛点', value: '隐蔽冷桥、漏风与局部失温' },
    ],
    engineeringValue:
      '以非破坏性红外热工实测精准定位大型商业幕墙隐蔽缺陷，避免盲目拆改，为既有商办围护节能修缮提供量化依据。',
  },
  {
    slug: 'hk-iaq-monitoring',
    name: '香港跨国办公 7×24 IAQ 实时监测',
    enName: 'Hong Kong Corporate Office Continuous IAQ Monitoring',
    city: '香港 · 甲级办公空间',
    region: '香港',
    sector: '金融与跨国办公',
    serviceTag: '7×24 空气实时监测',
    certifications: ['7×24 持续监测', '11 台终端 · 6 项指标'],
    area: '跨国企业甲级办公空间',
    year: '2023 年投运',
    roleSummary: '布设 11 台连续监测终端，7×24 实时追踪 6 项核心空气参数并接入公区大屏公开与云端留存',
    featured: false,
    hasDetailPage: true,
    image: '/images/case-hk-iaq-monitoring.webp',
    imageAlt: '香港甲级办公空间 7×24 IAQ 连续监测终端实景',
    overview:
      '针对跨国企业员工对办公室内空气透明度的持续关注，智禹于 2023 年在香港甲级办公空间落地 11 台 IAQ 连续监测终端，构建集感知采集、大屏公开与云端趋势管理于一体的长期室内空气质量监测体系。',
    scopeItems: [
      '结合办公区面积与功能分区科学规划 11 台终端点位，灵活适配壁挂与吊顶/桌面部署条件；',
      '7×24 小时连续采集甲醛、PM2.5、CO₂、TVOC、温度与相对湿度 6 项核心指标；',
      '实时数据同步接入办公区显示屏面向员工公开展示，历史监测记录云端自动留存并支持随时导出做新风策略优化。',
    ],
    metrics: [
      { label: '部署终端数量', value: '11 台连续传感器' },
      { label: '监测频率', value: '7×24 小时不间断' },
      { label: '核心参数', value: '甲醛/PM2.5/CO₂/TVOC/温湿度' },
      { label: '投运年份', value: '2023 年' },
    ],
    engineeringValue:
      '打通竣工后“一次性测试”向“全年持续空气透明”的跨越，直接为 WELL 持续监测、RESET Air 及高污染季新风调控提供数据底座。',
  },
  {
    slug: 'one-innovale-hk',
    name: '香港 ONE INNOVALE',
    enName: 'ONE INNOVALE Hong Kong',
    city: '香港 · 粉岭北',
    region: '香港',
    sector: '高端健康住宅',
    serviceTag: 'WELL 官方 PV / 预检',
    certifications: ['WELL v2 铂金', 'CHBL 2021 铂金'],
    area: '3 座 20 层住宅社区',
    year: '全港首个双铂金住宅',
    roleSummary: '全港首个同时荣获 WELL v2 铂金与 CHBL 2021 铂金双铂金认证的健康住宅社区性能验证支持',
    featured: false,
    hasDetailPage: true,
    image: '/images/case-one-innovale.webp',
    imageAlt: '香港 ONE INNOVALE 住宅社区实景',
    overview:
      '香港 ONE INNOVALE 位于粉岭北新发展区，由 3 座 20 层住宅楼宇构成，是全港首个同时斩获 WELL v2 铂金及 CHBL 2021 铂金双铂金认证的健康住宅标杆社区。',
    scopeItems: [
      '围绕高密度住宅社区健康人居标准，提供健康建筑性能验证与环境技术支持；',
      '覆盖住户关注的室内空气品质、饮用水安全、自然采光及声热舒适等核心健康人居维度；',
      '结合智禹在高端健康住宅（如香港圣佐治大厦 WELL 预检测及 LEED Residential Provider 气密核验）的跨项目经验，推动国际健康标准在住宅业态落地。',
    ],
    metrics: [
      { label: '项目定位', value: '全港首个双铂金健康住宅' },
      { label: '认证等级', value: 'WELL v2 铂金 + CHBL 铂金' },
      { label: '建筑规模', value: '3 座 20 层住宅社区' },
      { label: '所在地区', value: '香港粉岭北' },
    ],
    engineeringValue:
      '展现智禹将国际健康建筑实测与验证标准延伸至多户住宅社区的综合实力。',
  },

  // ================= 4 LANDMARK PHOTO PORTFOLIO ITEMS (COMPLETES 4 FULL 3-COL PHOTO ROWS = 12) =================
  {
    slug: 'beijing-citic-tower',
    name: '北京中信大厦（中国尊）',
    enName: 'CITIC Tower Beijing',
    city: '北京 · CBD',
    region: '北京',
    sector: '甲级写字楼',
    serviceTag: '多体系技术与性能支持',
    certifications: ['超高层总部地标', '性能验证与技术支持'],
    area: '528 m 超高层地标',
    roleSummary: '超高层总部写字楼建筑环境性能技术支持与现场验证实践',
    featured: false,
    hasDetailPage: false,
    image: '/images/case-citic-tower.webp',
    imageAlt: '北京中信大厦日景实拍',
  },
  {
    slug: 'beijing-officezip',
    name: '北京中海财富中心 OFFICEZIP',
    enName: 'COOC OFFICEZIP Beijing',
    city: '北京 · 金融街',
    region: '北京',
    sector: '甲级写字楼',
    serviceTag: '多体系技术与性能支持',
    certifications: ['联合办公标杆', '健康环境技术支持'],
    roleSummary: '甲级商务与联合办公旗舰空间室内环境品质与验证技术支持',
    featured: false,
    hasDetailPage: false,
    image: '/images/case-hk-iaq-office.webp',
    imageAlt: '北京中海财富中心大堂空间',
  },
  {
    slug: 'jincang-mandarin-shanghai',
    name: '上海锦沧文华广场',
    enName: 'JC Plaza Shanghai',
    city: '上海 · 南京西路',
    region: '上海',
    sector: '商业更新与教育',
    serviceTag: '多体系技术与性能支持',
    certifications: ['LEED CS 金级', '绿建二星'],
    roleSummary: '核心商圈高端商办城市更新多体系认证技术协同与性能支持',
    featured: false,
    hasDetailPage: false,
    image: '/images/case-jincang-mandarin.webp',
    imageAlt: '上海锦沧文华广场外立面实拍',
  },
  {
    slug: 'ycis-chongqing',
    name: '重庆耀中国际学校（YCIS）',
    enName: 'Yew Chung International School of Chongqing',
    city: '重庆',
    region: '西南与华南',
    sector: '商业更新与教育',
    serviceTag: '多体系技术与性能支持',
    certifications: ['国际教育校园', '健康校园环境'],
    roleSummary: '国际学校校园室内环境品质与建筑物理性能技术支持实践',
    featured: false,
    hasDetailPage: false,
    image: '/images/case-ycis-chongqing.webp',
    imageAlt: '重庆耀中国际学校实拍',
  },

  // ================= 9 SUPPLEMENTAL CROSS-SECTOR PORTFOLIO ITEMS =================
  {
    slug: 'st-georges-mansions',
    name: '香港圣佐治大厦',
    enName: "St. George's Mansions",
    city: '香港 · 加多利山',
    region: '香港',
    sector: '高端健康住宅',
    serviceTag: 'WELL 官方 PV / 预检',
    certifications: ['WELL 健康住宅', '空气与水质预检测'],
    roleSummary: '高端住宅项目 WELL 空气质量与饮用水质预检测（Pre-PV）',
    featured: false,
    hasDetailPage: false,
    image: '/images/case-st-georges.webp',
    imageAlt: '香港加多利山低密健康住宅建筑外景',
  },
  {
    slug: 'hang-seng-bank',
    name: '恒生银行办公空间',
    enName: 'Hang Seng Bank',
    city: '香港 / 大中华区',
    region: '香港',
    sector: '金融与跨国办公',
    serviceTag: '多体系技术与性能支持',
    certifications: ['国际金融办公', '健康环境验证实践'],
    roleSummary: '区域领先银行机构办公空间健康与绿色建筑性能技术支持',
    featured: false,
    hasDetailPage: false,
    image: '/images/case-hang-seng.webp',
    imageAlt: '香港中环恒生银行总行大厦建筑实拍',
  },
  {
    slug: 'ubs-shanghai',
    name: '瑞银上海办公室（UBS）',
    enName: 'UBS Shanghai Office',
    city: '上海',
    region: '上海',
    sector: '金融与跨国办公',
    serviceTag: '多体系技术与性能支持',
    certifications: ['跨国金融办公', '环境性能支持'],
    roleSummary: '国际金融机构上海总部办公环境品质与认证技术协同实践',
    featured: false,
    hasDetailPage: false,
    image: '/images/case-ubs-shanghai.webp',
    imageAlt: '瑞银上海办公机构标识立面实景',
  },
  {
    slug: 'linkedin-china',
    name: '领英办公室（LinkedIn）',
    enName: 'LinkedIn Shanghai / Beijing',
    city: '上海 · 北京',
    region: '上海',
    sector: '金融与跨国办公',
    serviceTag: '多体系技术与性能支持',
    certifications: ['跨国科技办公', '健康办公实践'],
    roleSummary: '跨国科技企业中国区办公空间健康环境验证与技术支持',
    featured: false,
    hasDetailPage: false,
    image: '/images/case-linkedin-china.webp',
    imageAlt: '领英中国办公空间前台接待区实景',
  },
  {
    slug: 'hks-shanghai',
    name: '豪科上海办公室（HKS）',
    enName: 'HKS Architects Shanghai',
    city: '上海',
    region: '上海',
    sector: '金融与跨国办公',
    serviceTag: '多体系技术与性能支持',
    certifications: ['国际建筑设计院办公', '性能验证支持'],
    roleSummary: '国际知名建筑设计事务所自用办公空间可持续性能验证实践',
    featured: false,
    hasDetailPage: false,
    image: '/images/case-hks-shanghai.webp',
    imageAlt: '现代建筑设计事务所上海办公空间实景',
  },
  {
    slug: 'msd-china',
    name: '默沙东制药（MSD）',
    enName: 'MSD China',
    city: '中国内地',
    region: '上海',
    sector: '医疗与生命科学',
    serviceTag: '多体系技术与性能支持',
    certifications: ['跨国生命科学', '健康环境实践'],
    roleSummary: '跨国医药生命科学企业办公与环境品质验证技术支持',
    featured: false,
    hasDetailPage: false,
    image: '/images/case-msd-china.webp',
    imageAlt: '默沙东中国总部办公大楼建筑外观',
  },
  {
    slug: 'landsea-hongqiao',
    name: '朗诗虹桥新西郊',
    enName: 'Landsea Hongqiao Xinxijiao',
    city: '上海 · 虹桥',
    region: '上海',
    sector: '高端健康住宅',
    serviceTag: '多体系技术与性能支持',
    certifications: ['绿色科技住宅', '性能验证实践'],
    roleSummary: '上海绿色科技健康住宅建筑物理与环境性能验证支持',
    featured: false,
    hasDetailPage: false,
    image: '/images/case-landsea-hongqiao.webp',
    imageAlt: '上海虹桥绿色科技低密健康住宅建筑外景',
  },
  {
    slug: 'sino-ocean-zhongshan',
    name: '远洋中山名门世家花园',
    enName: 'Sino-Ocean Zhongshan',
    city: '广东 · 中山',
    region: '西南与华南',
    sector: '高端健康住宅',
    serviceTag: '多体系技术与性能支持',
    certifications: ['健康住宅社区', '人居环境支持'],
    roleSummary: '大型住宅社区绿色与健康人居环境性能技术支持实践',
    featured: false,
    hasDetailPage: false,
    image: '/images/case-sino-ocean-zhongshan.webp',
    imageAlt: '广东中山当代健康住宅社区庭院实景',
  },
  {
    slug: 'ikea-xuhui-shanghai',
    name: '宜家上海徐汇商场焕新',
    enName: 'IKEA Xuhui Shanghai',
    city: '上海 · 徐汇',
    region: '上海',
    sector: '商业更新与教育',
    serviceTag: '多体系技术与性能支持',
    certifications: ['零售商业可持续改造'],
    roleSummary: '大型零售商业空间室内环境品质与可持续改造技术支持',
    featured: false,
    hasDetailPage: false,
    image: '/images/case-ikea-xuhui.webp',
    imageAlt: '现代北欧风商业中庭自然采光焕新空间',
  },
];

export const ALL_SECTORS: ProjectSector[] = [
  '甲级写字楼',
  '金融与跨国办公',
  '医疗与生命科学',
  '工业研发制造',
  '高端健康住宅',
  '商业更新与教育',
];

export const ALL_SERVICE_TAGS: ProjectServiceTag[] = [
  'WELL 官方 PV / 预检',
  '7×24 空气实时监测',
  'Cx / BECx 与外围护诊断',
  '多体系技术与性能支持',
];

export const ALL_REGIONS: ProjectRegion[] = ['香港', '上海', '北京', '华东与北方', '西南与华南'];
