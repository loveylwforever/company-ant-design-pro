import { Hono } from 'hono';
import type { ModelItem } from '../../../shared/model';
import models from '../../../shared/models.json';

const app = new Hono();

/**
 * 模型目录：开发环境由 mock/model.ts 提供，这里给预发/生产同一份数据，
 * 两边都读 shared/models.json，接口形状保持一致。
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

app.get('/models', (c) => {
  const keyword = (c.req.query('keyword') ?? '').trim().toLowerCase();
  const list = keyword
    ? modelDataSource.filter((model) =>
        `${model.name} ${model.orgId} ${model.framework} ${model.license}`
          .toLowerCase()
          .includes(keyword),
      )
    : modelDataSource;

  return c.json({
    success: true,
    data: sortModels(
      list,
      c.req.query('sort') ?? 'downloads',
      c.req.query('order') ?? 'desc',
    ),
    total: list.length,
  });
});

export default app;
