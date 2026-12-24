import type { Request, Response } from 'express';
import type { ModelItem } from '../shared/model';
import models from '../shared/models.json';

/**
 * 模型库模拟接口，数据来自 shared/models.json，与 cloudflare-worker 共用同一份，
 * 避免两套后端各存一份目录后慢慢分叉。
 * 页面通过 GET /api/models 一次取回全量目录，筛选、排序与分页在前端完成。
 */
const modelDataSource = models as ModelItem[];

const sortModels = (list: ModelItem[], sort: string, order: string) => {
  const factor = order === 'asc' ? 1 : -1;
  return [...list].sort((a, b) => {
    let result = 0;
    switch (sort) {
      case 'likes':
        result = a.likes - b.likes;
        break;
      case 'updated':
        result = a.updatedAt.localeCompare(b.updatedAt);
        break;
      case 'name':
        result = a.name.localeCompare(b.name);
        break;
      default:
        result = a.downloads - b.downloads;
        break;
    }
    return result * factor;
  });
};

const getModels = (req: Request, res: Response) => {
  const keyword = String(req.query.keyword ?? '')
    .trim()
    .toLowerCase();
  const list = keyword
    ? modelDataSource.filter((model) =>
        `${model.name} ${model.orgId} ${model.framework} ${model.license}`
          .toLowerCase()
          .includes(keyword),
      )
    : modelDataSource;

  res.json({
    success: true,
    // 排序只作用在副本上，模块级原始数组保持声明顺序
    data: sortModels(
      list,
      String(req.query.sort ?? 'downloads'),
      String(req.query.order ?? 'desc'),
    ),
    total: list.length,
  });
};

export default {
  'GET /api/models': getModels,
};