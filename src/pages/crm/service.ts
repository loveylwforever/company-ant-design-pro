import { request } from '@umijs/max';
import type {
  BasicFormValues,
  OpportunityResult,
  StepFormValues,
  SubmitResult,
} from './types';

/** 详情页数据：带 id 查指定商机，不带取最新一条，结果页可直接带 query 跳过来 */
export const queryOpportunity = async (id?: string) =>
  request<OpportunityResult>(
    id ? `/api/crm/opportunities/${id}` : '/api/crm/opportunities/latest',
  );

/** 单页表单提交 */
export const submitBasicForm = (data: BasicFormValues) =>
  request<SubmitResult>('/api/crm/opportunities/basic', {
    method: 'POST',
    data,
  });

/** 单页表单存草稿：不校验，只落一份半成品 */
export const saveBasicDraft = (data: Partial<BasicFormValues>) =>
  request<SubmitResult>('/api/crm/opportunities/draft', {
    method: 'POST',
    data,
  });

/** 分步表单提交 */
export const submitStepForm = (data: StepFormValues) =>
  request<SubmitResult>('/api/crm/opportunities/step', {
    method: 'POST',
    data,
  });
