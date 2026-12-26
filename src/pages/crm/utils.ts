import type { OpportunityStage, OpportunityStatus } from './types';

/** 金额展示：CRM 里都是整数金额，统一千分位 + 人民币符号 */
export const formatMoney = (value: number) =>
  `¥${value.toLocaleString('zh-CN', { maximumFractionDigits: 0 })}`;

/** 赢率展示：整数百分比，避免 0.6 这种小数在页面上来回换算 */
export const formatPercent = (value: number) => `${value}%`;

export const STAGE_TEXT: Record<OpportunityStage, string> = {
  initial: '初步沟通',
  proposal: '方案报价',
  negotiation: '商务谈判',
  won: '赢单',
  lost: '输单',
};

export const STATUS_TEXT: Record<OpportunityStatus, string> = {
  following: '跟进中',
  won: '已成交',
  lost: '已流失',
};

export const STATUS_COLOR: Record<OpportunityStatus, string> = {
  following: 'processing',
  won: 'success',
  lost: 'error',
};

/** 阶段到页面状态的映射：只有赢单/输单会改变页面状态 */
export const toStatus = (stage: OpportunityStage): OpportunityStatus => {
  if (stage === 'won') return 'won';
  if (stage === 'lost') return 'lost';
  return 'following';
};

/** 阶段进度：用于详情页的阶段条，0-100 */
export const STAGE_PROGRESS: Record<OpportunityStage, number> = {
  initial: 20,
  proposal: 45,
  negotiation: 72,
  won: 100,
  lost: 100,
};
