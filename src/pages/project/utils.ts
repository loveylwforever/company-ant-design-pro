import { useIntl } from '@umijs/max';
import type { BizType, EnumItem, EnumSemantic } from './types';

export const SEMANTIC_TEXT: Record<EnumSemantic, { zh: string; en: string }> = {
  todo: { zh: '待办', en: 'To do' },
  doing: { zh: '进行中', en: 'In progress' },
  done: { zh: '已完成', en: 'Done' },
  blocked: { zh: '阻塞', en: 'Blocked' },
  cancelled: { zh: '已取消', en: 'Cancelled' },
};

export const SEMANTIC_COLOR: Record<EnumSemantic, string> = {
  todo: 'default',
  doing: 'blue',
  done: 'green',
  blocked: 'red',
  cancelled: 'default',
};

export const isEn = (locale: string) => locale.toLowerCase().startsWith('en');

export const BIZ_TYPE_TEXT: Record<BizType, { zh: string; en: string }> = {
  project: { zh: '项目', en: 'Project' },
  product: { zh: '产品', en: 'Product' },
  requirement: { zh: '需求', en: 'Requirement' },
  task: { zh: '任务', en: 'Task' },
  test: { zh: '测试', en: 'Test' },
};

export const bizTypeLabel = (type: BizType, locale: string) =>
  isEn(locale) ? BIZ_TYPE_TEXT[type].en : BIZ_TYPE_TEXT[type].zh;

export const BIZ_TYPE_OPTIONS = (Object.keys(BIZ_TYPE_TEXT) as BizType[]).map(
  (value) => ({ value, label: BIZ_TYPE_TEXT[value].zh }),
);

export const dictLabel = (item: EnumItem | undefined, locale: string) => {
  if (!item) return '-';
  return isEn(locale) ? item.labelEn || item.label : item.label;
};

/** 已通过或已归档视为终态；自定义状态按 semantic=done 判断 */
export const isDoneStatus = (item: EnumItem | undefined, key?: string) =>
  item
    ? item.semantic === 'done' || item.key === 'archived'
    : key === 'approved' || key === 'archived';

export const formatMoney = (value: number) =>
  `¥${value.toLocaleString('zh-CN', { maximumFractionDigits: 0 })}`;

export const formatDateRange = (start?: string, end?: string) =>
  start && end ? `${start} ~ ${end}` : '-';

/** 项目阶段进度：立项 0 → 结项 100；已终止没有进度 */
export const stageProgress = (stageKey: string): number | null => {
  if (stageKey === 'terminated') return null;
  const index = ['initiating', 'active', 'acceptance', 'closed'].indexOf(
    stageKey,
  );
  return index < 0 ? null : Math.round(((index + 1) / 4) * 100);
};

export const useProjectT = () => {
  const intl = useIntl();
  return (id: string, text: string, values?: Record<string, string | number>) =>
    intl.formatMessage(
      { id: `pages.project.${id}`, defaultMessage: text },
      values,
    );
};
