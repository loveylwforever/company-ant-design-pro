import { request } from '@umijs/max';
import type {
  ApiResult,
  CreateProjectValues,
  Deliverable,
  DeliverableQuery,
  DeliverableTemplate,
  EnumType,
  ProductDetail,
  Project,
  ProjectDetail,
  ProjectQuery,
} from './types';

type Result<T> = ApiResult<T> & { missing?: string[] };

/** 统一拆包：mock 用 success 字段表达业务失败，这里转成异常交给页面 message */
const unwrap = async <T>(promise: Promise<Result<T>>): Promise<T> => {
  const res = await promise;
  if (!res.success) {
    const error = new Error(res.message ?? '请求失败') as Error & {
      missing?: string[];
    };
    error.missing = res.missing;
    throw error;
  }
  return res.data;
};

/* -------------------- 字典 -------------------- */

export const queryEnums = () =>
  unwrap(request<Result<EnumType[]>>('/api/meta/enums'));

export const createEnumType = (data: {
  code: string;
  name: string;
  nameEn?: string;
  scope?: string;
}) =>
  unwrap(
    request<Result<EnumType>>('/api/meta/enums', { method: 'POST', data }),
  );

export const createEnumItem = (
  code: string,
  data: Partial<EnumType['items'][number]>,
) =>
  unwrap(
    request<Result<EnumType['items'][number]>>(
      `/api/meta/enums/${code}/items`,
      { method: 'POST', data },
    ),
  );

export const updateEnumItem = (
  code: string,
  key: string,
  data: Partial<EnumType['items'][number]>,
) =>
  unwrap(
    request<Result<EnumType['items'][number]>>(
      `/api/meta/enums/${code}/items/${key}`,
      { method: 'PUT', data },
    ),
  );

export const deleteEnumItem = (code: string, key: string) =>
  unwrap(
    request<Result<boolean>>(`/api/meta/enums/${code}/items/${key}`, {
      method: 'DELETE',
    }),
  );

export const deleteEnumType = (code: string) =>
  unwrap(
    request<Result<boolean>>(`/api/meta/enums/${code}`, {
      method: 'DELETE',
    }),
  );

/* -------------------- 交付物模板 -------------------- */

export const queryTemplates = () =>
  unwrap(request<Result<DeliverableTemplate[]>>('/api/meta/templates'));

export const createTemplate = (data: Partial<DeliverableTemplate>) =>
  unwrap(
    request<Result<DeliverableTemplate>>('/api/meta/templates', {
      method: 'POST',
      data,
    }),
  );

export const updateTemplate = (
  id: string,
  data: Partial<DeliverableTemplate>,
) =>
  unwrap(
    request<Result<DeliverableTemplate>>(`/api/meta/templates/${id}`, {
      method: 'PUT',
      data,
    }),
  );

/* -------------------- 产品 -------------------- */

export const queryProducts = (params?: {
  keyword?: string;
  statusKey?: string;
}) =>
  unwrap(
    request<Result<(ProductDetail & { projectCount: number })[]>>(
      '/api/products',
      { params },
    ),
  );

export const queryProduct = async (
  id?: string,
): Promise<{ data?: ProductDetail; error?: string }> => {
  if (!id) return { error: '缺少产品编号' };
  try {
    const data = await unwrap(
      request<Result<ProductDetail>>(
        `/api/products/${encodeURIComponent(id)}`,
        { skipErrorHandler: true },
      ),
    );
    return { data };
  } catch (error) {
    return { error: (error as Error).message || '产品加载失败' };
  }
};

/* -------------------- 项目 -------------------- */

export const queryProjects = (params?: ProjectQuery) =>
  unwrap(
    request<
      Result<
        (Project & { deliverableStat: ProjectDetail['deliverableStat'] })[]
      >
    >('/api/projects', { params }),
  );

export const queryProject = async (
  id?: string,
): Promise<{ data?: ProjectDetail; error?: string }> => {
  if (!id) return { error: '缺少项目编号' };
  try {
    const data = await unwrap(
      request<Result<ProjectDetail>>(
        `/api/projects/${encodeURIComponent(id)}`,
        { skipErrorHandler: true },
      ),
    );
    return { data };
  } catch (error) {
    return { error: (error as Error).message || '项目加载失败' };
  }
};

export const createProject = (data: CreateProjectValues) =>
  unwrap(request<Result<Project>>('/api/projects', { method: 'POST', data }));

export const advanceProjectStage = (id: string, stageKey: string) =>
  unwrap(
    request<Result<Project>>(`/api/projects/${id}/stage`, {
      method: 'PUT',
      data: { stageKey },
    }),
  );

/* -------------------- 交付物 -------------------- */

export const queryDeliverables = (params?: DeliverableQuery) =>
  unwrap(request<Result<Deliverable[]>>('/api/deliverables', { params }));

export const generateDeliverables = (data: {
  bizType: string;
  bizId: string;
  projectId?: string;
  productId?: string;
}) =>
  unwrap(
    request<Result<{ created: number }>>('/api/deliverables/generate', {
      method: 'POST',
      data,
    }),
  );

export const submitDeliverable = (id: string) =>
  unwrap(
    request<Result<Deliverable>>(`/api/deliverables/${id}/submit`, {
      method: 'POST',
    }),
  );

export const reviewDeliverable = (
  id: string,
  action: 'approve' | 'reject',
  comment?: string,
) =>
  unwrap(
    request<Result<Deliverable>>(`/api/deliverables/${id}/review`, {
      method: 'POST',
      data: { action, comment },
    }),
  );

export const archiveDeliverable = (id: string) =>
  unwrap(
    request<Result<Deliverable>>(`/api/deliverables/${id}/archive`, {
      method: 'POST',
    }),
  );
