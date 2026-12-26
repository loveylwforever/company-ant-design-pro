/** 字典项的状态语义：自定义状态名，但看板分列、统计、门禁只认这五种 */
export type EnumSemantic = 'todo' | 'doing' | 'done' | 'blocked' | 'cancelled';

export interface EnumItem {
  key: string;
  label: string;
  labelEn: string;
  color: string;
  order: number;
  enabled: boolean;
  semantic: EnumSemantic;
  /** 系统预置项：可改文案、可停用，不能删除 */
  system?: boolean;
}

export interface EnumType {
  code: string;
  name: string;
  nameEn: string;
  scope: string;
  system: boolean;
  items: EnumItem[];
}

/** 交付物可以挂在哪些业务对象上 */
export type BizType = 'project' | 'product' | 'requirement' | 'task' | 'test';

export interface Product {
  id: string;
  code: string;
  name: string;
  owner: string;
  statusKey: string;
  version: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface Milestone {
  id: string;
  name: string;
  date: string;
  status: 'done' | 'doing' | 'todo';
}

export interface Project {
  id: string;
  code: string;
  name: string;
  typeKey: string;
  stageKey: string;
  manager: string;
  memberCount: number;
  startDate: string;
  endDate: string;
  budget: number;
  healthKey: string;
  goal: string;
  scope: string;
  productIds: string[];
  milestones: Milestone[];
  createdAt: string;
  updatedAt: string;
}

/** 项目详情一次带回关联产品与各阶段门禁结果，页面不再二次计算 */
export interface ProjectDetail extends Project {
  products: Product[];
  gates: StageGate[];
  deliverableStat: { required: number; approved: number };
}

export interface StageGate {
  stageKey: string;
  pass: boolean;
  required: GatewayRequired[];
}

export interface GatewayRequired {
  templateId: string;
  name: string;
  deliverableId?: string;
  statusKey?: string;
}

export interface DeliverableReview {
  id: string;
  reviewer: string;
  action: 'submit' | 'approve' | 'reject' | 'archive';
  comment?: string;
  time: string;
}

export interface DeliverableFile {
  name: string;
  size: string;
}

export interface Deliverable {
  id: string;
  code: string;
  name: string;
  templateId?: string;
  bizType: BizType;
  bizId: string;
  projectId?: string;
  productId?: string;
  categoryKey: string;
  statusKey: string;
  version: string;
  owner: string;
  reviewer?: string;
  dueDate?: string;
  updatedAt: string;
  files: DeliverableFile[];
  reviews: DeliverableReview[];
  /** 列表接口补充的展示字段 */
  bizName?: string;
  projectName?: string;
}

export interface DeliverableTemplate {
  id: string;
  name: string;
  categoryKey: string;
  bizType: BizType;
  stageKey?: string;
  required: boolean;
  description?: string;
}

export interface ProjectQuery {
  keyword?: string;
  typeKey?: string;
  stageKey?: string;
}

export interface DeliverableQuery {
  keyword?: string;
  bizType?: BizType;
  bizId?: string;
  statusKey?: string;
  projectId?: string;
}

export interface ProductDetail extends Product {
  projects: Project[];
  deliverableStat: { required: number; approved: number };
}

export interface ApiResult<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface CreateProjectValues {
  name: string;
  typeKey: string;
  manager: string;
  startDate: string;
  endDate: string;
  budget: number;
  productIds: string[];
  goal: string;
  scope: string;
  templateIds: string[];
}
