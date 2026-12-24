export type ModelStatus = 'online' | 'training' | 'maintenance' | 'offline';

export type ModelTask =
  | 'text-generation'
  | 'conversational'
  | 'code'
  | 'image'
  | 'speech'
  | 'embedding'
  | 'detection'
  | 'multimodal';

export type ModelFramework =
  | 'Transformers'
  | 'PyTorch'
  | 'Safetensors'
  | 'GGUF'
  | 'ONNX'
  | 'PaddlePaddle';

export type ModelLanguage = 'en' | 'zh' | 'multilingual';

export type ModelLicense =
  | 'apache-2.0'
  | 'mit'
  | 'llama-3.1'
  | 'llama-2'
  | 'gemma'
  | 'agpl-3.0'
  | 'other';

export interface ModelOrg {
  id: string;
  name: string;
  shortName: string;
  color: string;
}

export interface ModelItem {
  id: string;
  name: string;
  orgId: string;
  description: { zh: string; en: string };
  task: ModelTask;
  params: string;
  framework: ModelFramework;
  language: ModelLanguage;
  license: ModelLicense;
  licenseLabel: string;
  status: ModelStatus;
  downloads: number;
  likes: number;
  updatedAt: string;
  icon: string;
  color: string;
}

export type TaskIcon =
  | 'edit'
  | 'message'
  | 'code'
  | 'picture'
  | 'audio'
  | 'number'
  | 'aim'
  | 'block';

export const TASK_LABELS: Record<
  ModelTask,
  { zh: string; en: string; color: string; icon: TaskIcon }
> = {
  'text-generation': {
    zh: '文本生成',
    en: 'Text Generation',
    color: 'blue',
    icon: 'edit',
  },
  conversational: {
    zh: '对话',
    en: 'Conversational',
    color: 'cyan',
    icon: 'message',
  },
  code: {
    zh: '代码生成',
    en: 'Code Generation',
    color: 'purple',
    icon: 'code',
  },
  image: {
    zh: '图像生成',
    en: 'Image Generation',
    color: 'magenta',
    icon: 'picture',
  },
  speech: {
    zh: '语音识别',
    en: 'Speech Recognition',
    color: 'orange',
    icon: 'audio',
  },
  embedding: {
    zh: '文本嵌入',
    en: 'Text Embedding',
    color: 'green',
    icon: 'number',
  },
  detection: {
    zh: '目标检测',
    en: 'Object Detection',
    color: 'red',
    icon: 'aim',
  },
  multimodal: {
    zh: '多模态',
    en: 'Multimodal',
    color: 'geekblue',
    icon: 'block',
  },
};

export const STATUS_LABELS: Record<
  ModelStatus,
  {
    zh: string;
    en: string;
    zhDesc: string;
    enDesc: string;
  }
> = {
  online: {
    zh: '已上线',
    en: 'Online',
    zhDesc: '服务正常运行，可直接使用',
    enDesc: 'Running normally and ready to use',
  },
  training: {
    zh: '训练中',
    en: 'Training',
    zhDesc: '模型正在训练，暂不可用',
    enDesc: 'Model is training and not yet available',
  },
  maintenance: {
    zh: '维护中',
    en: 'Maintenance',
    zhDesc: '服务维护升级中，稍后恢复',
    enDesc: 'Under maintenance, will be back soon',
  },
  offline: {
    zh: '已下线',
    en: 'Offline',
    zhDesc: '已停止服务，不再维护',
    enDesc: 'Service stopped and no longer maintained',
  },
};

export type LanguageIcon = 'global' | 'read' | 'translation';

export const LANGUAGE_LABELS: Record<
  ModelLanguage,
  { zh: string; en: string; icon: LanguageIcon }
> = {
  en: { zh: '英语', en: 'English', icon: 'global' },
  zh: { zh: '中文', en: 'Chinese', icon: 'read' },
  multilingual: { zh: '多语言', en: 'Multilingual', icon: 'translation' },
};

export const LICENSE_LABELS: Record<ModelLicense, { label: string }> = {
  'apache-2.0': { label: 'apache-2.0' },
  mit: { label: 'mit' },
  'llama-3.1': { label: 'llama-3.1' },
  'llama-2': { label: 'llama-2' },
  gemma: { label: 'gemma' },
  'agpl-3.0': { label: 'agpl-3.0' },
  other: { label: 'other' },
};

export const ORGS: ModelOrg[] = [
  { id: 'qwen', name: 'Qwen', shortName: 'Q', color: '#615ced' },
  { id: 'deepseek', name: 'DeepSeek', shortName: 'DS', color: '#4d6bfe' },
  { id: 'meta', name: 'Meta', shortName: 'M', color: '#0668e1' },
  { id: 'mistral', name: 'Mistral AI', shortName: 'AI', color: '#fa500e' },
  { id: 'zhipu', name: 'Zhipu AI', shortName: 'Z', color: '#3b82f6' },
  { id: 'stability', name: 'Stability AI', shortName: 'S', color: '#ec4899' },
  { id: 'openai', name: 'OpenAI', shortName: 'O', color: '#10b981' },
  { id: 'baai', name: 'BAAI', shortName: 'B', color: '#059669' },
  { id: 'ultralytics', name: 'Ultralytics', shortName: 'Y', color: '#ef4444' },
  { id: 'google', name: 'Google', shortName: 'G', color: '#4285f4' },
  { id: 'shail', name: 'Shanghai AI Lab', shortName: 'AI', color: '#6366f1' },
  { id: 'microsoft', name: 'Microsoft', shortName: 'Ms', color: '#0078d4' },
  { id: 'baichuan', name: 'Baichuan', shortName: 'BC', color: '#0891b2' },
  { id: 'baidu', name: 'Baidu', shortName: '百', color: '#2563eb' },
];

export const FRAMEWORKS: ModelFramework[] = [
  'Transformers',
  'PyTorch',
  'Safetensors',
  'GGUF',
  'ONNX',
  'PaddlePaddle',
];

export const TASKS: ModelTask[] = [
  'text-generation',
  'conversational',
  'code',
  'image',
  'speech',
  'embedding',
  'detection',
  'multimodal',
];

export const LANGUAGES: ModelLanguage[] = ['en', 'zh', 'multilingual'];

export const LICENSES: ModelLicense[] = [
  'apache-2.0',
  'mit',
  'llama-3.1',
  'llama-2',
  'gemma',
  'agpl-3.0',
  'other',
];

export const getOrg = (id: string): ModelOrg | undefined =>
  ORGS.find((org) => org.id === id);
