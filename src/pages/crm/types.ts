/** 商机阶段：销售漏斗的标准五段，详情、表单、结果页共用 */
export type OpportunityStage =
  | 'initial'
  | 'proposal'
  | 'negotiation'
  | 'won'
  | 'lost';

/** 页面级状态：由阶段推导，跟进中 / 已成交 / 已流失 */
export type OpportunityStatus = 'following' | 'won' | 'lost';

export interface CrmContact {
  name: string;
  title: string;
  phone: string;
  email: string;
  address: string;
}

export interface CrmProduct {
  id: string;
  name: string;
  spec: string;
  quantity: number;
  unitPrice: number;
}

export interface CrmLog {
  id: string;
  time: string;
  operator: string;
  action: string;
  note?: string;
}

export interface Opportunity {
  id: string;
  name: string;
  customer: string;
  industry: string;
  stage: OpportunityStage;
  amount: number;
  probability: number;
  owner: string;
  team: string;
  source: string;
  expectedCloseDate: string;
  createdAt: string;
  updatedAt: string;
  remark: string;
  contact: CrmContact;
  products: CrmProduct[];
  logs: CrmLog[];
}

export interface OpportunityResult {
  success: boolean;
  data: Opportunity;
}

export interface SubmitResult {
  success: boolean;
  data: { id: string };
}

/** 单页表单字段，与 mock 的提交接口一一对应 */
export interface BasicFormValues {
  customer: string;
  industry: string;
  source: string;
  contactName: string;
  phone: string;
  name: string;
  stage: OpportunityStage;
  amount: number;
  probability: number;
  expectedCloseDate: string;
  remark?: string;
  attachments?: string[];
}

/** 分步表单字段：前两步收集，最后一步只读确认 */
export interface StepFormValues {
  customer: string;
  industry: string;
  contactName: string;
  phone: string;
  name: string;
  stage: OpportunityStage;
  amount: number;
  expectedCloseDate: string;
  remark?: string;
}
