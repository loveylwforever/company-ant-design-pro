import { request } from '@umijs/max';
import type { ModelItem } from './data';

export interface ModelListResult {
  success: boolean;
  data: ModelItem[];
  total: number;
}

/** 模型目录：一次取回全量列表，筛选、排序与分页在前端完成 */
export const queryModels = async () => request<ModelListResult>('/api/models');
