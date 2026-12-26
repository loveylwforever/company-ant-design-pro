import type {
  ModelFramework,
  ModelItem,
  ModelLanguage,
  ModelLicense,
  ModelOrg,
  ModelStatus,
  ModelTask,
} from '../../../shared/model';

export type {
  ModelFramework,
  ModelItem,
  ModelLanguage,
  ModelLicense,
  ModelOrg,
  ModelStatus,
  ModelTask,
};

export type TaskIcon =
  | 'edit'
  | 'message'
  | 'code'
  | 'picture'
  | 'video'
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
  video: {
    zh: '视频生成',
    en: 'Video Generation',
    color: 'volcano',
    icon: 'video',
  },
  speech: {
    zh: '语音',
    en: 'Speech',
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
  { id: 'zhipu', name: 'Z.ai / 智谱', shortName: 'Z', color: '#3b82f6' },
  { id: 'moonshot', name: 'Moonshot AI', shortName: 'K', color: '#7c3aed' },
  { id: 'minimax', name: 'MiniMax', shortName: 'Mx', color: '#f59e0b' },
  { id: 'tencent', name: 'Tencent', shortName: 'T', color: '#0ea5e9' },
  { id: 'meta', name: 'Meta', shortName: 'M', color: '#0668e1' },
  { id: 'google', name: 'Google', shortName: 'G', color: '#4285f4' },
  { id: 'mistral', name: 'Mistral AI', shortName: 'AI', color: '#fa500e' },
  { id: 'openai', name: 'OpenAI', shortName: 'O', color: '#10b981' },
  { id: 'nvidia', name: 'NVIDIA', shortName: 'N', color: '#76b900' },
  { id: 'baidu', name: 'Baidu', shortName: '百', color: '#2563eb' },
  { id: 'baai', name: 'BAAI', shortName: 'B', color: '#059669' },
  { id: 'shail', name: 'Shanghai AI Lab', shortName: 'SA', color: '#6366f1' },
  { id: 'inclusionai', name: 'InclusionAI', shortName: 'IA', color: '#0d9488' },
  {
    id: 'thinkingmachines',
    name: 'Thinking Machines',
    shortName: 'TM',
    color: '#475569',
  },
  { id: 'openbmb', name: 'OpenBMB', shortName: 'OB', color: '#8b5cf6' },
  { id: 'rednote', name: 'RedNote HiLab', shortName: 'dot', color: '#e11d48' },
  { id: 'stability', name: 'Stability AI', shortName: 'S', color: '#ec4899' },
  { id: 'bfl', name: 'Black Forest Labs', shortName: 'FL', color: '#111827' },
  { id: 'tongyimai', name: 'Tongyi-MAI', shortName: 'TY', color: '#6d28d9' },
  { id: 'hidream', name: 'HiDream.ai', shortName: 'HD', color: '#db2777' },
  { id: 'lightricks', name: 'Lightricks', shortName: 'LT', color: '#f97316' },
  { id: 'meituan', name: 'Meituan', shortName: 'LC', color: '#facc15' },
  { id: 'kandid', name: 'Kandinsky Lab', shortName: 'KD', color: '#a855f7' },
  { id: 'roboflow', name: 'Roboflow', shortName: 'RF', color: '#6706ce' },
  { id: 'ultralytics', name: 'Ultralytics', shortName: 'Y', color: '#ef4444' },
  { id: 'hexgrad', name: 'hexgrad', shortName: 'H', color: '#0891b2' },
  { id: 'jina', name: 'Jina AI', shortName: 'J', color: '#4f46e5' },
  { id: 'nomic', name: 'Nomic AI', shortName: 'No', color: '#84cc16' },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    shortName: 'HF',
    color: '#fbbf24',
  },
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
  'video',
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
