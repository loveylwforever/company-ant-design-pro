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
import { FRAMEWORKS, LANGUAGES, LICENSES, MODELS, TASKS } from './data';
import type { FilterType } from './types';

export const TASK_ICONS: Record<TaskIcon, React.ReactNode> = {
  edit: <EditOutlined />,
  message: <MessageOutlined />,
  code: <CodeOutlined />,
  picture: <PictureOutlined />,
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
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;
  return String(value);
};

const countBy = <T extends string>(
  getKey: (model: ModelItem) => T,
): Record<T, number> => {
  const counts: Record<string, number> = {};
  MODELS.forEach((model) => {
    const key = getKey(model);
    counts[key] = (counts[key] ?? 0) + 1;
  });
  return counts as Record<T, number>;
};

export const TASK_COUNTS = countBy<ModelTask>((model) => model.task);
export const FRAMEWORK_COUNTS = countBy<ModelFramework>(
  (model) => model.framework,
);
export const LANGUAGE_COUNTS = countBy<ModelLanguage>(
  (model) => model.language,
);
export const LICENSE_COUNTS = countBy<ModelLicense>((model) => model.license);
export const ORG_COUNTS = countBy<string>((model) => model.orgId);

const FILTER_TYPES: FilterType[] = [
  'home',
  'task',
  'library',
  'language',
  'license',
  'org',
];

export const isFilterType = (value: string): value is FilterType =>
  FILTER_TYPES.includes(value as FilterType);

export const isValidFilterValue = (
  type: FilterType,
  value: string,
): boolean => {
  if (!value) return false;

  switch (type) {
    case 'home':
      return value === 'home';
    case 'org':
      return true;
    case 'task':
      return (TASKS as readonly string[]).includes(value);
    case 'library':
      return (FRAMEWORKS as readonly string[]).includes(value);
    case 'language':
      return (LANGUAGES as readonly string[]).includes(value);
    case 'license':
      return (LICENSES as readonly string[]).includes(value);
  }

  return false;
};
