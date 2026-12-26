import {
  AimOutlined,
  AudioOutlined,
  BlockOutlined,
  CheckCircleFilled,
  CodeOutlined,
  EditOutlined,
  GlobalOutlined,
  MessageOutlined,
  NumberOutlined,
  PauseCircleFilled,
  PictureOutlined,
  ReadOutlined,
  SyncOutlined,
  ToolFilled,
  TranslationOutlined,
  VideoCameraOutlined,
} from '@ant-design/icons';
import React from 'react';
import type {
  LanguageIcon,
  ModelFramework,
  ModelItem,
  ModelLanguage,
  ModelLicense,
  ModelStatus,
  ModelTask,
  TaskIcon,
} from './data';

export const TASK_ICONS: Record<TaskIcon, React.ReactNode> = {
  edit: <EditOutlined />,
  message: <MessageOutlined />,
  code: <CodeOutlined />,
  picture: <PictureOutlined />,
  video: <VideoCameraOutlined />,
  audio: <AudioOutlined />,
  number: <NumberOutlined />,
  aim: <AimOutlined />,
  block: <BlockOutlined />,
};

export const LANGUAGE_ICONS: Record<LanguageIcon, React.ReactNode> = {
  global: <GlobalOutlined />,
  read: <ReadOutlined />,
  translation: <TranslationOutlined />,
};

export const STATUS_ICONS: Record<ModelStatus, React.ReactNode> = {
  online: <CheckCircleFilled />,
  training: <SyncOutlined />,
  maintenance: <ToolFilled />,
  offline: <PauseCircleFilled />,
};

export const formatCount = (value: number): string => {
  if (value >= 1000000000) return `${(value / 1000000000).toFixed(1)}B`;
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;
  return String(value);
};

const countBy = <T extends string>(
  models: ModelItem[],
  getKey: (model: ModelItem) => T,
): Record<T, number> => {
  const counts: Record<string, number> = {};
  models.forEach((model) => {
    const key = getKey(model);
    counts[key] = (counts[key] ?? 0) + 1;
  });
  return counts as Record<T, number>;
};

/** 侧栏各分组显示的数量，随接口返回的模型列表计算 */
export interface FilterCounts {
  task: Record<ModelTask, number>;
  framework: Record<ModelFramework, number>;
  language: Record<ModelLanguage, number>;
  license: Record<ModelLicense, number>;
  org: Record<string, number>;
}

export const EMPTY_FILTER_COUNTS: FilterCounts = {
  task: {} as Record<ModelTask, number>,
  framework: {} as Record<ModelFramework, number>,
  language: {} as Record<ModelLanguage, number>,
  license: {} as Record<ModelLicense, number>,
  org: {},
};

export const buildFilterCounts = (models: ModelItem[]): FilterCounts => ({
  task: countBy<ModelTask>(models, (model) => model.task),
  framework: countBy<ModelFramework>(models, (model) => model.framework),
  language: countBy<ModelLanguage>(models, (model) => model.language),
  license: countBy<ModelLicense>(models, (model) => model.license),
  org: countBy<string>(models, (model) => model.orgId),
});
