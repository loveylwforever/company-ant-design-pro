import type { Request, Response } from 'express';
import type {
  BizType,
  Deliverable,
  DeliverableTemplate,
  EnumItem,
  EnumType,
  Product,
  Project,
  StageGate,
} from '../src/pages/project/types';
import { waitTime } from './utils';

/**
 * 项目管理 P0 mock：
 * - 字典（枚举）+ 交付物模板可增删改，改完立即影响页面；
 * - 产品 / 项目 / 交付物共用一份内存数据，刷新浏览器不丢，重启 dev server 复位。
 */

const now = '2026-12-25 09:30';

const item = (
  key: string,
  label: string,
  labelEn: string,
  color: string,
  order: number,
  semantic: EnumItem['semantic'],
  system = true,
): EnumItem => ({
  key,
  label,
  labelEn,
  color,
  order,
  enabled: true,
  semantic,
  system,
});

let enumTypes: EnumType[] = [
  {
    code: 'project.type',
    name: '项目类型',
    nameEn: 'Project type',
    scope: '项目',
    system: true,
    items: [
      item('self', '自研产品', 'In-house product', 'blue', 1, 'doing'),
      item('delivery', '客户交付', 'Client delivery', 'geekblue', 2, 'doing'),
      item('internal', '内部改进', 'Internal', 'purple', 3, 'doing'),
      item('solo', '个人项目', 'Solo project', 'cyan', 4, 'doing'),
    ],
  },
  {
    code: 'project.stage',
    name: '项目阶段',
    nameEn: 'Project stage',
    scope: '项目',
    system: true,
    items: [
      item('initiating', '立项中', 'Initiating', 'gold', 1, 'todo'),
      item('active', '执行中', 'In progress', 'blue', 2, 'doing'),
      item('acceptance', '验收中', 'Acceptance', 'cyan', 3, 'doing'),
      item('closed', '已结项', 'Closed', 'green', 4, 'done'),
      item('terminated', '已终止', 'Terminated', 'default', 5, 'cancelled'),
    ],
  },
  {
    code: 'project.health',
    name: '健康度',
    nameEn: 'Health',
    scope: '项目',
    system: true,
    items: [
      item('normal', '正常', 'On track', 'green', 1, 'done'),
      item('risk', '风险', 'At risk', 'red', 2, 'blocked'),
      item('delayed', '延期', 'Delayed', 'orange', 3, 'blocked'),
    ],
  },
  {
    code: 'product.status',
    name: '产品状态',
    nameEn: 'Product status',
    scope: '产品',
    system: true,
    items: [
      item('planning', '规划中', 'Planning', 'default', 1, 'todo'),
      item('active', '迭代中', 'Iterating', 'blue', 2, 'doing'),
      item('live', '已上线', 'Live', 'green', 3, 'done'),
      item('archived', '已归档', 'Archived', 'default', 4, 'cancelled'),
    ],
  },
  {
    code: 'deliverable.category',
    name: '交付物类型',
    nameEn: 'Deliverable type',
    scope: '交付物',
    system: true,
    items: [
      item('doc', '文档', 'Document', 'blue', 1, 'done'),
      item('plan', '计划', 'Plan', 'cyan', 2, 'done'),
      item('report', '报告', 'Report', 'purple', 3, 'done'),
      item('list', '清单', 'List', 'gold', 4, 'done'),
      item('record', '记录', 'Record', 'default', 5, 'done'),
    ],
  },
  {
    code: 'deliverable.status',
    name: '交付物状态',
    nameEn: 'Deliverable status',
    scope: '交付物',
    system: true,
    items: [
      item('draft', '草稿', 'Draft', 'default', 1, 'todo'),
      item('reviewing', '评审中', 'In review', 'blue', 2, 'doing'),
      item('approved', '已通过', 'Approved', 'green', 3, 'done'),
      item('rejected', '已退回', 'Rejected', 'red', 4, 'blocked'),
      item('archived', '已归档', 'Archived', 'default', 5, 'cancelled'),
    ],
  },
];

let templates: DeliverableTemplate[] = [
  {
    id: 'tpl-initiation',
    name: '立项申请书',
    categoryKey: 'doc',
    bizType: 'project',
    stageKey: 'initiating',
    required: true,
    description: '说明项目背景、目标、范围与投入，是立项审批的入口材料',
  },
  {
    id: 'tpl-feasibility',
    name: '可行性分析',
    categoryKey: 'doc',
    bizType: 'project',
    stageKey: 'initiating',
    required: true,
    description: '从业务价值、技术方案、成本收益三个维度论证',
  },
  {
    id: 'tpl-charter',
    name: '项目章程',
    categoryKey: 'doc',
    bizType: 'project',
    stageKey: 'initiating',
    required: true,
    description: '明确目标、范围边界、关键干系人与成功标准',
  },
  {
    id: 'tpl-plan',
    name: '项目计划',
    categoryKey: 'plan',
    bizType: 'project',
    stageKey: 'active',
    required: true,
    description: '里程碑、资源与预算的执行计划',
  },
  {
    id: 'tpl-wbs',
    name: 'WBS 分解',
    categoryKey: 'list',
    bizType: 'project',
    stageKey: 'active',
    required: true,
    description: '工作包拆解与责任人分配',
  },
  {
    id: 'tpl-acceptance',
    name: '验收报告',
    categoryKey: 'report',
    bizType: 'project',
    stageKey: 'acceptance',
    required: true,
    description: '验收范围、结果与遗留问题',
  },
  {
    id: 'tpl-closing',
    name: '结项报告',
    categoryKey: 'report',
    bizType: 'project',
    stageKey: 'closed',
    required: true,
    description: '目标达成情况、复盘结论与经验沉淀',
  },
  {
    id: 'tpl-prd',
    name: '产品需求文档',
    categoryKey: 'doc',
    bizType: 'product',
    required: true,
    description: '产品范围、核心流程与版本规划',
  },
  {
    id: 'tpl-manual',
    name: '用户手册',
    categoryKey: 'doc',
    bizType: 'product',
    required: false,
    description: '面向最终用户的使用说明',
  },
];

const products: Product[] = [
  {
    id: 'PD-2026-001',
    code: 'PD-2026-001',
    name: '云启数据中台',
    owner: '曲丽丽',
    statusKey: 'active',
    version: 'v2.4.0',
    description:
      '面向制造与零售客户的一站式数据平台，覆盖数据接入、建模、指标与自助分析。',
    createdAt: '2025-11-12 10:00',
    updatedAt: '2026-12-22 15:40',
  },
  {
    id: 'PD-2026-002',
    code: 'PD-2026-002',
    name: '恒瑞 CRM 私有化套件',
    owner: '林东',
    statusKey: 'active',
    version: 'v1.8.2',
    description: '医药行业客户关系管理套件，支持私有化部署与合规审计。',
    createdAt: '2025-08-20 09:30',
    updatedAt: '2026-12-18 11:20',
  },
  {
    id: 'PD-2026-003',
    code: 'PD-2026-003',
    name: '星野门店会员系统',
    owner: '周敏',
    statusKey: 'live',
    version: 'v3.1.2',
    description: '连锁咖啡门店会员、储值与营销一体化系统。',
    createdAt: '2024-06-01 14:00',
    updatedAt: '2026-08-30 18:00',
  },
];

let deliverables: Deliverable[] = [];
let deliverableSeq = 40;

const reviewTime = ['2026-12-02 10:12', '2026-12-08 16:40', '2026-12-15 09:25'];

const addDeliverable = (opts: {
  templateId: string;
  bizType: BizType;
  bizId: string;
  projectId?: string;
  productId?: string;
  statusKey: string;
  version?: string;
  owner: string;
  reviewer?: string;
  dueDate?: string;
  updatedAt?: string;
}): Deliverable => {
  const template = templates.find((it) => it.id === opts.templateId);
  deliverableSeq += 1;
  const id = `DLV-2026-${String(deliverableSeq).padStart(4, '0')}`;
  const reviews: Deliverable['reviews'] = [];
  if (opts.statusKey !== 'draft') {
    reviews.push({
      id: `${id}-R1`,
      reviewer: opts.owner,
      action: 'submit',
      comment: '提交评审',
      time: reviewTime[0],
    });
  }
  if (opts.statusKey === 'approved' || opts.statusKey === 'archived') {
    reviews.push({
      id: `${id}-R2`,
      reviewer: opts.reviewer ?? '王昭君',
      action: 'approve',
      comment: '内容完整，同意通过',
      time: reviewTime[1],
    });
  }
  if (opts.statusKey === 'rejected') {
    reviews.push({
      id: `${id}-R3`,
      reviewer: opts.reviewer ?? '王昭君',
      action: 'reject',
      comment: '范围边界不清，补充后再提交',
      time: reviewTime[2],
    });
  }
  const deliverable: Deliverable = {
    id,
    code: id,
    name: template?.name ?? '交付物',
    templateId: opts.templateId,
    bizType: opts.bizType,
    bizId: opts.bizId,
    projectId: opts.projectId,
    productId: opts.productId,
    categoryKey: template?.categoryKey ?? 'doc',
    statusKey: opts.statusKey,
    version: opts.version ?? 'v1.0',
    owner: opts.owner,
    reviewer: opts.reviewer,
    dueDate: opts.dueDate,
    updatedAt: opts.updatedAt ?? now,
    files:
      opts.statusKey === 'draft'
        ? []
        : [{ name: `${template?.name ?? '交付物'}-${opts.version ?? 'v1.0'}.pdf`, size: '248 KB' }],
    reviews,
  };
  deliverables.push(deliverable);
  return deliverable;
};

let projects: Project[] = [
  {
    id: 'PJ-2026-001',
    code: 'PJ-2026-001',
    name: '云启数据中台一期',
    typeKey: 'self',
    stageKey: 'active',
    manager: '曲丽丽',
    memberCount: 12,
    startDate: '2026-09-01',
    endDate: '2027-03-31',
    budget: 2860000,
    healthKey: 'normal',
    goal: '完成数据中台 2.4 版本建设，支撑云启智能 6 个业务域的数据接入与自助分析。',
    scope: '本期包含平台 License、数据接入与建模、指标中心、两期培训；不含移动端 BI。',
    productIds: ['PD-2026-001'],
    milestones: [
      { id: 'M-1', name: '需求与方案确认', date: '2026-10-15', status: 'done' },
      { id: 'M-2', name: '平台与指标中心搭建', date: '2026-12-20', status: 'doing' },
      { id: 'M-3', name: '业务域数据接入', date: '2027-01-31', status: 'todo' },
      { id: 'M-4', name: '试运行与调优', date: '2027-02-28', status: 'todo' },
      { id: 'M-5', name: '项目验收', date: '2027-03-31', status: 'todo' },
    ],
    createdAt: '2026-09-01 09:00',
    updatedAt: '2026-12-24 17:20',
  },
  {
    id: 'PJ-2026-002',
    code: 'PJ-2026-002',
    name: '恒瑞 CRM 私有化交付',
    typeKey: 'delivery',
    stageKey: 'acceptance',
    manager: '林东',
    memberCount: 8,
    startDate: '2026-04-01',
    endDate: '2026-12-31',
    budget: 860000,
    healthKey: 'risk',
    goal: '在客户内网完成 CRM 私有化部署与医药代表作业流程上线，通过合规审计。',
    scope: '私有化部署、权限与审计改造、历史数据迁移、UAT 支持；不含二次开发。',
    productIds: ['PD-2026-002'],
    milestones: [
      { id: 'M-1', name: '合同签署', date: '2026-04-10', status: 'done' },
      { id: 'M-2', name: '私有化部署完成', date: '2026-08-30', status: 'done' },
      { id: 'M-3', name: 'UAT 测试', date: '2026-12-15', status: 'doing' },
      { id: 'M-4', name: '客户验收', date: '2026-12-31', status: 'todo' },
    ],
    createdAt: '2026-04-01 10:00',
    updatedAt: '2026-12-23 10:05',
  },
  {
    id: 'PJ-2026-003',
    code: 'PJ-2026-003',
    name: '星野会员系统升级',
    typeKey: 'delivery',
    stageKey: 'closed',
    manager: '周敏',
    memberCount: 6,
    startDate: '2026-01-05',
    endDate: '2026-08-30',
    budget: 320000,
    healthKey: 'normal',
    goal: '完成 120 家门店会员系统升级，支持储值、积分与跨店核销。',
    scope: '会员中心、储值、营销活动、门店收银对接。',
    productIds: ['PD-2026-003'],
    milestones: [
      { id: 'M-1', name: '方案确认', date: '2026-02-10', status: 'done' },
      { id: 'M-2', name: '首批 40 家门店上线', date: '2026-05-20', status: 'done' },
      { id: 'M-3', name: '全量上线', date: '2026-07-31', status: 'done' },
      { id: 'M-4', name: '项目验收', date: '2026-08-30', status: 'done' },
    ],
    createdAt: '2026-01-05 09:20',
    updatedAt: '2026-09-02 14:10',
  },
  {
    id: 'PJ-2026-004',
    code: 'PJ-2026-004',
    name: '内部报表平台',
    typeKey: 'internal',
    stageKey: 'initiating',
    manager: '陈晨',
    memberCount: 4,
    startDate: '2026-12-01',
    endDate: '2027-06-30',
    budget: 180000,
    healthKey: 'normal',
    goal: '统一内部经营报表口径，替代手工 Excel 汇总。',
    scope: '指标口径管理、报表订阅、权限控制。',
    productIds: [],
    milestones: [
      { id: 'M-1', name: '立项评审', date: '2026-12-28', status: 'doing' },
      { id: 'M-2', name: '原型与方案', date: '2027-02-15', status: 'todo' },
      { id: 'M-3', name: '一期上线', date: '2027-06-30', status: 'todo' },
    ],
    createdAt: '2026-12-01 11:00',
    updatedAt: '2026-12-25 09:30',
  },
];

/* -------------------- 初始交付物 -------------------- */

const p1 = 'PJ-2026-001';
addDeliverable({ templateId: 'tpl-initiation', bizType: 'project', bizId: p1, projectId: p1, statusKey: 'approved', owner: '曲丽丽', reviewer: '王昭君', dueDate: '2026-09-05', updatedAt: '2026-09-04 15:00' });
addDeliverable({ templateId: 'tpl-feasibility', bizType: 'project', bizId: p1, projectId: p1, statusKey: 'approved', owner: '曲丽丽', reviewer: '王昭君', dueDate: '2026-09-10', updatedAt: '2026-09-09 10:00' });
addDeliverable({ templateId: 'tpl-charter', bizType: 'project', bizId: p1, projectId: p1, statusKey: 'approved', owner: '曲丽丽', reviewer: '王昭君', dueDate: '2026-09-15', updatedAt: '2026-09-14 16:00' });
addDeliverable({ templateId: 'tpl-plan', bizType: 'project', bizId: p1, projectId: p1, statusKey: 'approved', owner: '曲丽丽', reviewer: '王昭君', dueDate: '2026-09-20', updatedAt: '2026-09-19 11:30' });
addDeliverable({ templateId: 'tpl-wbs', bizType: 'project', bizId: p1, projectId: p1, statusKey: 'reviewing', owner: '陈晨', reviewer: '王昭君', dueDate: '2026-12-20', updatedAt: '2026-12-22 09:40' });
addDeliverable({ templateId: 'tpl-acceptance', bizType: 'project', bizId: p1, projectId: p1, statusKey: 'draft', owner: '曲丽丽', dueDate: '2027-03-25', updatedAt: '2026-12-01 10:00' });
addDeliverable({ templateId: 'tpl-closing', bizType: 'project', bizId: p1, projectId: p1, statusKey: 'draft', owner: '曲丽丽', dueDate: '2027-04-05', updatedAt: '2026-12-01 10:00' });

const p2 = 'PJ-2026-002';
addDeliverable({ templateId: 'tpl-initiation', bizType: 'project', bizId: p2, projectId: p2, statusKey: 'approved', owner: '林东', reviewer: '王昭君', dueDate: '2026-04-05', updatedAt: '2026-04-04 14:00' });
addDeliverable({ templateId: 'tpl-feasibility', bizType: 'project', bizId: p2, projectId: p2, statusKey: 'approved', owner: '林东', reviewer: '王昭君', dueDate: '2026-04-08', updatedAt: '2026-04-07 16:20' });
addDeliverable({ templateId: 'tpl-charter', bizType: 'project', bizId: p2, projectId: p2, statusKey: 'approved', owner: '林东', reviewer: '王昭君', dueDate: '2026-04-12', updatedAt: '2026-04-11 09:10' });
addDeliverable({ templateId: 'tpl-plan', bizType: 'project', bizId: p2, projectId: p2, statusKey: 'approved', owner: '林东', reviewer: '王昭君', dueDate: '2026-04-20', updatedAt: '2026-04-18 17:00' });
addDeliverable({ templateId: 'tpl-wbs', bizType: 'project', bizId: p2, projectId: p2, statusKey: 'approved', owner: '林东', reviewer: '王昭君', dueDate: '2026-04-25', updatedAt: '2026-04-24 15:20' });
addDeliverable({ templateId: 'tpl-acceptance', bizType: 'project', bizId: p2, projectId: p2, statusKey: 'reviewing', owner: '林东', reviewer: '王昭君', dueDate: '2026-12-28', updatedAt: '2026-12-23 10:05' });
addDeliverable({ templateId: 'tpl-closing', bizType: 'project', bizId: p2, projectId: p2, statusKey: 'draft', owner: '林东', dueDate: '2027-01-10', updatedAt: '2026-12-01 10:00' });

const p3 = 'PJ-2026-003';
for (const tpl of ['tpl-initiation', 'tpl-feasibility', 'tpl-charter', 'tpl-plan', 'tpl-wbs', 'tpl-acceptance', 'tpl-closing']) {
  addDeliverable({ templateId: tpl, bizType: 'project', bizId: p3, projectId: p3, statusKey: 'approved', owner: '周敏', reviewer: '王昭君', dueDate: '2026-08-25', updatedAt: '2026-08-28 16:00' });
}

const p4 = 'PJ-2026-004';
addDeliverable({ templateId: 'tpl-initiation', bizType: 'project', bizId: p4, projectId: p4, statusKey: 'reviewing', owner: '陈晨', reviewer: '王昭君', dueDate: '2026-12-26', updatedAt: '2026-12-24 18:30' });
addDeliverable({ templateId: 'tpl-feasibility', bizType: 'project', bizId: p4, projectId: p4, statusKey: 'draft', owner: '陈晨', dueDate: '2026-12-28', updatedAt: '2026-12-22 10:00' });
addDeliverable({ templateId: 'tpl-charter', bizType: 'project', bizId: p4, projectId: p4, statusKey: 'draft', owner: '陈晨', dueDate: '2026-12-30', updatedAt: '2026-12-22 10:00' });

const pd1 = 'PD-2026-001';
addDeliverable({ templateId: 'tpl-prd', bizType: 'product', bizId: pd1, productId: pd1, statusKey: 'approved', owner: '曲丽丽', reviewer: '王昭君', updatedAt: '2026-10-08 10:00' });
addDeliverable({ templateId: 'tpl-manual', bizType: 'product', bizId: pd1, productId: pd1, statusKey: 'draft', owner: '曲丽丽', updatedAt: '2026-12-01 10:00' });

const pd2 = 'PD-2026-002';
addDeliverable({ templateId: 'tpl-prd', bizType: 'product', bizId: pd2, productId: pd2, statusKey: 'approved', owner: '林东', reviewer: '王昭君', updatedAt: '2026-09-12 14:00' });
addDeliverable({ templateId: 'tpl-manual', bizType: 'product', bizId: pd2, productId: pd2, statusKey: 'reviewing', owner: '林东', updatedAt: '2026-12-20 09:00' });

const pd3 = 'PD-2026-003';
addDeliverable({ templateId: 'tpl-prd', bizType: 'product', bizId: pd3, productId: pd3, statusKey: 'approved', owner: '周敏', reviewer: '王昭君', updatedAt: '2026-03-02 11:00' });
addDeliverable({ templateId: 'tpl-manual', bizType: 'product', bizId: pd3, productId: pd3, statusKey: 'approved', owner: '周敏', reviewer: '王昭君', updatedAt: '2026-08-20 16:00' });

/* -------------------- 计算工具 -------------------- */

const STAGE_ORDER = ['initiating', 'active', 'acceptance', 'closed'];

const projectOf = (projectId: string) =>
  projects.find((it) => it.id === projectId);

const statusItemsOf = () =>
  enumTypes.find((it) => it.code === 'deliverable.status')?.items ?? [];

/** 字典语义为 done，或归档终态，才算交付完成 */
const isDoneStatus = (statusKey?: string) => {
  if (!statusKey) return false;
  const item = statusItemsOf().find((it) => it.key === statusKey);
  if (!item) return statusKey === 'approved' || statusKey === 'archived';
  return item.semantic === 'done' || item.key === 'archived';
};

/** 目标阶段 ← 需要完成的前一（或同）阶段交付物 */
const GATE_SOURCE_STAGES: Record<string, string[]> = {
  active: ['initiating'],
  acceptance: ['active'],
  closed: ['acceptance', 'closed'],
};

const gateTemplatesOf = (stageKey: string) => {
  const sources = GATE_SOURCE_STAGES[stageKey] ?? [];
  return templates.filter(
    (t) =>
      t.bizType === 'project' &&
      t.required &&
      !!t.stageKey &&
      sources.includes(t.stageKey),
  );
};

/** 字典项被业务数据引用的次数，删除前必须为 0 */
const enumUsageCount = (code: string, key: string): number => {
  switch (code) {
    case 'project.type':
      return projects.filter((it) => it.typeKey === key).length;
    case 'project.stage':
      return (
        projects.filter((it) => it.stageKey === key).length +
        templates.filter((it) => it.stageKey === key).length
      );
    case 'project.health':
      return projects.filter((it) => it.healthKey === key).length;
    case 'product.status':
      return products.filter((it) => it.statusKey === key).length;
    case 'deliverable.category':
      return (
        deliverables.filter((it) => it.categoryKey === key).length +
        templates.filter((it) => it.categoryKey === key).length
      );
    case 'deliverable.status':
      return deliverables.filter((it) => it.statusKey === key).length;
    default:
      return 0;
  }
};

const deliverableStat = (bizType: BizType, bizId: string) => {
  const required = templates.filter(
    (t) => t.bizType === bizType && t.required,
  );
  const mine = deliverables.filter(
    (d) => d.bizType === bizType && d.bizId === bizId,
  );
  const approved = required.filter((t) =>
    mine.some((d) => d.templateId === t.id && isDoneStatus(d.statusKey)),
  ).length;
  return { required: required.length, approved };
};

const gatesOf = (project: Project): StageGate[] =>
  STAGE_ORDER.map((stageKey) => {
    const mine = deliverables.filter(
      (d) => d.bizType === 'project' && d.bizId === project.id,
    );
    const required = gateTemplatesOf(stageKey).map((template) => {
      const found =
        mine.find(
          (d) => d.templateId === template.id && isDoneStatus(d.statusKey),
        ) ?? mine.find((d) => d.templateId === template.id);
      return {
        templateId: template.id,
        name: template.name,
        deliverableId: found?.id,
        statusKey: found?.statusKey,
      };
    });
    return {
      stageKey,
      required,
      pass: required.every((it) => isDoneStatus(it.statusKey)),
    };
  });

const enrichDeliverable = (d: Deliverable): Deliverable => {
  const bizName =
    d.bizType === 'project'
      ? projectOf(d.bizId)?.name
      : d.bizType === 'product'
        ? products.find((p) => p.id === d.bizId)?.name
        : undefined;
  return {
    ...d,
    bizName,
    projectName: d.projectId ? projectOf(d.projectId)?.name : undefined,
  };
};

const ok = <T>(res: Response, data: T) =>
  res.send({ success: true, data } as { success: boolean; data: T });

const fail = (res: Response, message: string, extra?: object) =>
  res
    .status(200)
    .send({ success: false, message, errorMessage: message, ...extra });

const nextDeliverableId = () => {
  deliverableSeq += 1;
  return `DLV-2026-${String(deliverableSeq).padStart(4, '0')}`;
};

/* -------------------- 接口 -------------------- */

export default {
  'GET /api/meta/enums': async (_req: Request, res: Response) => {
    await waitTime(120);
    ok(res, enumTypes);
  },

  'POST /api/meta/enums': async (req: Request, res: Response) => {
    await waitTime(150);
    const { code, name, nameEn, scope } = req.body ?? {};
    if (!code || !name) return fail(res, '字典编码和名称不能为空');
    if (enumTypes.some((it) => it.code === code)) {
      return fail(res, '字典编码已存在');
    }
    const created: EnumType = {
      code,
      name,
      nameEn: nameEn || name,
      scope: scope || '自定义',
      system: false,
      items: [],
    };
    enumTypes = [...enumTypes, created];
    return ok(res, created);
  },

  'POST /api/meta/enums/:code/items': async (req: Request, res: Response) => {
    await waitTime(150);
    const type = enumTypes.find((it) => it.code === req.params.code);
    if (!type) return fail(res, '字典不存在');
    const { key, label, labelEn, color, order, semantic } = req.body ?? {};
    if (!key || !label) return fail(res, '编码和名称不能为空');
    if (type.items.some((it) => it.key === key)) {
      return fail(res, '字典项编码已存在');
    }
    const created: EnumItem = {
      key,
      label,
      labelEn: labelEn || label,
      color: color || 'default',
      order: Number(order) || type.items.length + 1,
      enabled: true,
      semantic: semantic || 'todo',
      system: false,
    };
    type.items = [...type.items, created];
    return ok(res, created);
  },

  'PUT /api/meta/enums/:code/items/:key': async (
    req: Request,
    res: Response,
  ) => {
    await waitTime(150);
    const type = enumTypes.find((it) => it.code === req.params.code);
    const target = type?.items.find((it) => it.key === req.params.key);
    if (!type || !target) return fail(res, '字典项不存在');
    Object.assign(target, req.body ?? {}, { key: target.key });
    return ok(res, target);
  },

  'DELETE /api/meta/enums/:code/items/:key': async (
    req: Request,
    res: Response,
  ) => {
    await waitTime(150);
    const type = enumTypes.find((it) => it.code === req.params.code);
    const target = type?.items.find((it) => it.key === req.params.key);
    if (!type || !target) return fail(res, '字典项不存在');
    if (target.system) {
      return fail(res, '系统字典项不能删除，可以改为停用');
    }
    const used = enumUsageCount(type.code, target.key);
    if (used > 0) {
      return fail(res, `该字典项已被 ${used} 条业务数据引用，不能删除`);
    }
    type.items = type.items.filter((it) => it.key !== target.key);
    return ok(res, true);
  },

  'DELETE /api/meta/enums/:code': async (req: Request, res: Response) => {
    await waitTime(150);
    const target = enumTypes.find((it) => it.code === req.params.code);
    if (!target) return fail(res, '字典不存在');
    if (target.system) return fail(res, '系统字典不能删除');
    if (target.items.length) {
      return fail(res, '请先删除该类型下的字典项');
    }
    enumTypes = enumTypes.filter((it) => it.code !== target.code);
    return ok(res, true);
  },

  'GET /api/meta/templates': async (_req: Request, res: Response) => {
    await waitTime(120);
    ok(res, templates);
  },

  'POST /api/meta/templates': async (req: Request, res: Response) => {
    await waitTime(150);
    const body = req.body ?? {};
    if (!body.name) return fail(res, '名称不能为空');
    const created: DeliverableTemplate = {
      id: `tpl-${Date.now()}`,
      name: body.name,
      categoryKey: body.categoryKey || 'doc',
      bizType: body.bizType || 'project',
      stageKey: body.stageKey,
      required: Boolean(body.required),
      description: body.description,
    };
    templates = [...templates, created];
    return ok(res, created);
  },

  'PUT /api/meta/templates/:id': async (req: Request, res: Response) => {
    await waitTime(150);
    const target = templates.find((it) => it.id === req.params.id);
    if (!target) return fail(res, '模板不存在');
    Object.assign(target, req.body ?? {}, { id: target.id });
    return ok(res, target);
  },

  'GET /api/products': async (req: Request, res: Response) => {
    await waitTime(150);
    const keyword = String(req.query.keyword ?? '').trim();
    const statusKey = String(req.query.statusKey ?? '');
    const list = products
      .filter(
        (p) =>
          (!keyword ||
            p.name.includes(keyword) ||
            p.code.toLowerCase().includes(keyword.toLowerCase())) &&
          (!statusKey || p.statusKey === statusKey),
      )
      .map((p) => ({
        ...p,
        projectCount: projects.filter((it) => it.productIds.includes(p.id))
          .length,
      }));
    ok(res, list);
  },

  'GET /api/products/:id': async (req: Request, res: Response) => {
    await waitTime(150);
    const product = products.find((it) => it.id === req.params.id);
    if (!product) return fail(res, '产品不存在');
    const related = projects.filter((it) => it.productIds.includes(product.id));
    return ok(res, {
      ...product,
      projects: related,
      deliverableStat: deliverableStat('product', product.id),
    });
  },

  'GET /api/projects': async (req: Request, res: Response) => {
    await waitTime(150);
    const keyword = String(req.query.keyword ?? '').trim();
    const typeKey = String(req.query.typeKey ?? '');
    const stageKey = String(req.query.stageKey ?? '');
    const list = projects
      .filter(
        (p) =>
          (!keyword ||
            p.name.includes(keyword) ||
            p.code.toLowerCase().includes(keyword.toLowerCase()) ||
            p.manager.includes(keyword)) &&
          (!typeKey || p.typeKey === typeKey) &&
          (!stageKey || p.stageKey === stageKey),
      )
      .map((p) => ({
        ...p,
        deliverableStat: deliverableStat('project', p.id),
      }));
    ok(res, list);
  },

  'GET /api/projects/:id': async (req: Request, res: Response) => {
    await waitTime(180);
    const project = projects.find((it) => it.id === req.params.id);
    if (!project) return fail(res, '项目不存在');
    return ok(res, {
      ...project,
      products: products.filter((p) => project.productIds.includes(p.id)),
      gates: gatesOf(project),
      deliverableStat: deliverableStat('project', project.id),
    });
  },

  'POST /api/projects': async (req: Request, res: Response) => {
    await waitTime(300);
    const body = req.body ?? {};
    if (!body.name || !body.typeKey || !body.manager) {
      return fail(res, '项目名称、类型和负责人不能为空');
    }
    const seq = projects.length + 1;
    const id = `PJ-2026-${String(seq + 4).padStart(3, '0')}`;
    const project: Project = {
      id,
      code: id,
      name: body.name,
      typeKey: body.typeKey,
      stageKey: 'initiating',
      manager: body.manager,
      memberCount: 1,
      startDate: body.startDate,
      endDate: body.endDate,
      budget: Number(body.budget) || 0,
      healthKey: 'normal',
      goal: body.goal || '',
      scope: body.scope || '',
      productIds: body.productIds ?? [],
      milestones: [
        { id: 'M-1', name: '立项评审', date: body.startDate, status: 'doing' },
        { id: 'M-2', name: '项目启动', date: body.startDate, status: 'todo' },
        { id: 'M-3', name: '项目验收', date: body.endDate, status: 'todo' },
      ],
      createdAt: now,
      updatedAt: now,
    };
    projects = [project, ...projects];
    const selected: string[] = body.templateIds ?? [];
    for (const templateId of selected) {
      const template = templates.find((t) => t.id === templateId);
      if (!template) continue;
      deliverables = [
        ...deliverables,
        {
          id: nextDeliverableId(),
          code: '',
          name: template.name,
          templateId: template.id,
          bizType: 'project',
          bizId: id,
          projectId: id,
          categoryKey: template.categoryKey,
          statusKey: 'draft',
          version: 'v1.0',
          owner: body.manager,
          updatedAt: now,
          files: [],
          reviews: [],
        },
      ];
    }
    deliverables = deliverables.map((d) =>
      d.code ? d : { ...d, code: d.id },
    );
    return ok(res, project);
  },

  'PUT /api/projects/:id/stage': async (req: Request, res: Response) => {
    await waitTime(250);
    const project = projectOf(String(req.params.id));
    if (!project) return fail(res, '项目不存在');
    if (['closed', 'terminated'].includes(project.stageKey)) {
      return fail(res, '项目已结束，不能继续推进阶段');
    }
    const target = String(req.body?.stageKey ?? '');
    if (target === 'terminated') {
      return fail(res, '不支持通过推进接口终止项目');
    }
    const targetIndex = STAGE_ORDER.indexOf(target);
    const currentIndex = STAGE_ORDER.indexOf(project.stageKey);
    if (targetIndex < 0) return fail(res, '目标阶段不合法');
    if (targetIndex !== currentIndex + 1) {
      return fail(res, '一次只能推进一个阶段');
    }
    const gate = gatesOf(project).find((it) => it.stageKey === target);
    if (gate && !gate.pass) {
      const missing = gate.required
        .filter((it) => !isDoneStatus(it.statusKey))
        .map((it) => it.name);
      return fail(res, '阶段门禁未通过', { missing });
    }
    project.stageKey = target;
    project.updatedAt = now;
    return ok(res, project);
  },

  'GET /api/deliverables': async (req: Request, res: Response) => {
    await waitTime(150);
    const keyword = String(req.query.keyword ?? '').trim();
    const bizType = String(req.query.bizType ?? '');
    const statusKey = String(req.query.statusKey ?? '');
    const projectId = String(req.query.projectId ?? '');
    const bizId = String(req.query.bizId ?? '');
    const list = deliverables
      .filter(
        (d) =>
          (!keyword ||
            d.name.includes(keyword) ||
            d.id.toLowerCase().includes(keyword.toLowerCase())) &&
          (!bizType || d.bizType === bizType) &&
          (!statusKey || d.statusKey === statusKey) &&
          (!projectId || d.projectId === projectId) &&
          (!bizId || d.bizId === bizId),
      )
      .map(enrichDeliverable)
      .sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
    ok(res, list);
  },

  'POST /api/deliverables/generate': async (req: Request, res: Response) => {
    await waitTime(250);
    const { bizType, bizId, projectId, productId } = req.body ?? {};
    if (!bizType || !bizId) return fail(res, '缺少业务对象');
    const targetTemplates = templates.filter((t) => t.bizType === bizType);
    const existing = deliverables.filter(
      (d) => d.bizType === bizType && d.bizId === bizId,
    );
    let created = 0;
    for (const template of targetTemplates) {
      if (existing.some((d) => d.templateId === template.id)) continue;
      const id = nextDeliverableId();
      deliverables.push({
        id,
        code: id,
        name: template.name,
        templateId: template.id,
        bizType,
        bizId,
        projectId,
        productId,
        categoryKey: template.categoryKey,
        statusKey: 'draft',
        version: 'v1.0',
        owner:
          projectId != null
            ? (projectOf(projectId)?.manager ?? '未分配')
            : (products.find((p) => p.id === bizId)?.owner ?? '未分配'),
        updatedAt: now,
        files: [],
        reviews: [],
      });
      created += 1;
    }
    return ok(res, { created });
  },

  'POST /api/deliverables/:id/submit': async (req: Request, res: Response) => {
    await waitTime(200);
    const target = deliverables.find((d) => d.id === req.params.id);
    if (!target) return fail(res, '交付物不存在');
    if (!['draft', 'rejected'].includes(target.statusKey)) {
      return fail(res, '只有草稿或被退回的交付物可以提交评审');
    }
    target.statusKey = 'reviewing';
    target.updatedAt = now;
    target.reviews.push({
      id: `${target.id}-R${target.reviews.length + 1}`,
      reviewer: target.owner,
      action: 'submit',
      comment: '提交评审',
      time: now,
    });
    return ok(res, enrichDeliverable(target));
  },

  'POST /api/deliverables/:id/review': async (req: Request, res: Response) => {
    await waitTime(200);
    const target = deliverables.find((d) => d.id === req.params.id);
    if (!target) return fail(res, '交付物不存在');
    if (target.statusKey !== 'reviewing') {
      return fail(res, '只有评审中的交付物可以评审');
    }
    const action = req.body?.action;
    if (!['approve', 'reject'].includes(action)) {
      return fail(res, '评审动作不合法');
    }
    target.statusKey = action === 'approve' ? 'approved' : 'rejected';
    if (action === 'approve') {
      const [major, minor] = target.version.replace('v', '').split('.').map(Number);
      target.version = `v${major}.${minor + 1}`;
    }
    target.updatedAt = now;
    target.reviews.push({
      id: `${target.id}-R${target.reviews.length + 1}`,
      reviewer: target.reviewer ?? '王昭君',
      action,
      comment: req.body?.comment,
      time: now,
    });
    return ok(res, enrichDeliverable(target));
  },

  'POST /api/deliverables/:id/archive': async (req: Request, res: Response) => {
    await waitTime(200);
    const target = deliverables.find((d) => d.id === req.params.id);
    if (!target) return fail(res, '交付物不存在');
    if (target.statusKey !== 'approved') {
      return fail(res, '只有已通过的交付物可以归档');
    }
    target.statusKey = 'archived';
    target.updatedAt = now;
    target.reviews.push({
      id: `${target.id}-R${target.reviews.length + 1}`,
      reviewer: target.reviewer ?? '王昭君',
      action: 'archive',
      comment: '归档留存',
      time: now,
    });
    return ok(res, enrichDeliverable(target));
  },
};

