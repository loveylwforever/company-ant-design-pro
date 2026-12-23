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

export const MODELS: ModelItem[] = [
  {
    id: 'qwen2p5-72b',
    name: 'Qwen2.5-72B-Instruct',
    orgId: 'qwen',
    description: {
      zh: '通义千问新一代大语言模型，在推理、数学与多语言能力上表现卓越，支持 128K 长上下文。',
      en: 'Next-generation Qwen LLM with strong reasoning, math and multilingual capabilities, supporting a 128K context window.',
    },
    task: 'conversational',
    params: '72B',
    framework: 'Transformers',
    language: 'multilingual',
    license: 'apache-2.0',
    licenseLabel: 'Apache-2.0',
    status: 'online',
    downloads: 1258000,
    likes: 48600,
    updatedAt: '2026-11-28',
    icon: 'Q',
    color: '#615ced',
  },
  {
    id: 'deepseek-v3',
    name: 'DeepSeek-V3',
    orgId: 'deepseek',
    description: {
      zh: '采用 MoE 架构的旗舰模型，671B 总参数激活 37B，在代码与数学推理任务上达到开源领先水平。',
      en: 'Flagship MoE model with 671B total and 37B active parameters, reaching leading open-source results on code and math reasoning.',
    },
    task: 'code',
    params: '671B',
    framework: 'PyTorch',
    language: 'multilingual',
    license: 'mit',
    licenseLabel: 'MIT',
    status: 'online',
    downloads: 986400,
    likes: 41200,
    updatedAt: '2026-11-25',
    icon: 'D',
    color: '#4d6bfe',
  },
  {
    id: 'llama-3p1-405b',
    name: 'Llama-3.1-405B',
    orgId: 'meta',
    description: {
      zh: 'Meta 开源的最大规模语言模型，支持 128K 上下文窗口，适用于复杂推理与长文本理解。',
      en: 'The largest open-source language model from Meta, with a 128K context window for complex reasoning and long-document understanding.',
    },
    task: 'text-generation',
    params: '405B',
    framework: 'Safetensors',
    language: 'en',
    license: 'llama-3.1',
    licenseLabel: 'Llama-3.1',
    status: 'online',
    downloads: 763200,
    likes: 38500,
    updatedAt: '2026-11-20',
    icon: 'L',
    color: '#0668e1',
  },
  {
    id: 'mistral-7b',
    name: 'Mistral-7B-Instruct-v0.3',
    orgId: 'mistral',
    description: {
      zh: '轻量高效的指令微调模型，以更小的参数规模实现出色的推理速度，适合边缘部署。',
      en: 'Lightweight instruction-tuned model delivering strong inference speed at smaller scale, ideal for edge deployment.',
    },
    task: 'text-generation',
    params: '7B',
    framework: 'GGUF',
    language: 'en',
    license: 'apache-2.0',
    licenseLabel: 'Apache-2.0',
    status: 'online',
    downloads: 2145600,
    likes: 29800,
    updatedAt: '2026-11-18',
    icon: 'M',
    color: '#fa500e',
  },
  {
    id: 'chatglm4-9b',
    name: 'ChatGLM4-9B',
    orgId: 'zhipu',
    description: {
      zh: '智谱 AI 开源的中等规模对话模型，中英双语能力均衡，支持工具调用与 Agent 场景。',
      en: 'Open-source mid-size chat model from Zhipu AI with balanced Chinese-English ability, supporting tool calls and agent scenarios.',
    },
    task: 'conversational',
    params: '9B',
    framework: 'Transformers',
    language: 'zh',
    license: 'apache-2.0',
    licenseLabel: 'Apache-2.0',
    status: 'online',
    downloads: 648900,
    likes: 22100,
    updatedAt: '2026-11-15',
    icon: 'G',
    color: '#3b82f6',
  },
  {
    id: 'sd35-large',
    name: 'Stable Diffusion 3.5 Large',
    orgId: 'stability',
    description: {
      zh: '新一代文生图模型，显著提升排版质量与文字渲染能力，支持复杂提示词理解。',
      en: 'Next-generation text-to-image model with significantly improved typography and text rendering, supporting complex prompt understanding.',
    },
    task: 'image',
    params: '8B',
    framework: 'PyTorch',
    language: 'en',
    license: 'other',
    licenseLabel: 'Stability AI',
    status: 'online',
    downloads: 892300,
    likes: 36400,
    updatedAt: '2026-11-12',
    icon: 'S',
    color: '#ec4899',
  },
  {
    id: 'whisper-large-v3',
    name: 'Whisper-Large-v3',
    orgId: 'openai',
    description: {
      zh: '鲁棒的多语言语音识别与翻译模型，支持 99 种语言，在嘈杂环境下仍保持稳定表现。',
      en: 'Robust multilingual speech recognition and translation model covering 99 languages, staying reliable even in noisy environments.',
    },
    task: 'speech',
    params: '1.55B',
    framework: 'Transformers',
    language: 'multilingual',
    license: 'mit',
    licenseLabel: 'MIT',
    status: 'online',
    downloads: 3421000,
    likes: 52100,
    updatedAt: '2026-11-08',
    icon: 'W',
    color: '#10b981',
  },
  {
    id: 'bge-m3',
    name: 'BGE-M3',
    orgId: 'baai',
    description: {
      zh: '多功能文本嵌入模型，同时支持稠密检索、稀疏检索与多向量检索，覆盖 100+ 语言。',
      en: 'Multi-functional text embedding model supporting dense, sparse and multi-vector retrieval across 100+ languages.',
    },
    task: 'embedding',
    params: '568M',
    framework: 'Transformers',
    language: 'multilingual',
    license: 'mit',
    licenseLabel: 'MIT',
    status: 'online',
    downloads: 1567800,
    likes: 18700,
    updatedAt: '2026-11-05',
    icon: 'B',
    color: '#059669',
  },
  {
    id: 'yolov11',
    name: 'YOLOv11',
    orgId: 'ultralytics',
    description: {
      zh: '最新一代实时目标检测模型，在精度与速度间取得更好平衡，支持检测、分割与姿态估计。',
      en: 'Latest real-time object detection model with a better accuracy-speed trade-off, supporting detection, segmentation and pose estimation.',
    },
    task: 'detection',
    params: '12M',
    framework: 'ONNX',
    language: 'en',
    license: 'agpl-3.0',
    licenseLabel: 'AGPL-3.0',
    status: 'online',
    downloads: 723400,
    likes: 24600,
    updatedAt: '2026-11-02',
    icon: 'Y',
    color: '#ef4444',
  },
  {
    id: 'gemma-2-27b',
    name: 'Gemma-2-27B',
    orgId: 'google',
    description: {
      zh: 'Google 轻量级开放模型，基于 Gemini 研究成果构建，擅长推理与内容生成任务。',
      en: 'Lightweight open model from Google built on Gemini research, strong at reasoning and content generation tasks.',
    },
    task: 'text-generation',
    params: '27B',
    framework: 'Safetensors',
    language: 'en',
    license: 'gemma',
    licenseLabel: 'Gemma',
    status: 'maintenance',
    downloads: 512600,
    likes: 19800,
    updatedAt: '2026-10-28',
    icon: 'Gem',
    color: '#4285f4',
  },
  {
    id: 'internvl2-8b',
    name: 'InternVL2-8B',
    orgId: 'shail',
    description: {
      zh: '开源视觉语言大模型，在图表理解、文档 OCR 与视觉推理基准上表现优异。',
      en: 'Open-source vision-language model excelling on chart understanding, document OCR and visual reasoning benchmarks.',
    },
    task: 'multimodal',
    params: '8B',
    framework: 'PyTorch',
    language: 'zh',
    license: 'apache-2.0',
    licenseLabel: 'Apache-2.0',
    status: 'training',
    downloads: 284500,
    likes: 12300,
    updatedAt: '2026-10-25',
    icon: 'IV',
    color: '#6366f1',
  },
  {
    id: 'phi-4-mini',
    name: 'Phi-4-mini-instruct',
    orgId: 'microsoft',
    description: {
      zh: '微软小型语言模型，参数仅 3.8B 却具备出色的数学推理能力，适合本地运行。',
      en: 'Compact 3.8B language model from Microsoft with strong math reasoning, suitable for local execution.',
    },
    task: 'conversational',
    params: '3.8B',
    framework: 'ONNX',
    language: 'en',
    license: 'mit',
    licenseLabel: 'MIT',
    status: 'online',
    downloads: 678900,
    likes: 15600,
    updatedAt: '2026-10-20',
    icon: 'P',
    color: '#0078d4',
  },
  {
    id: 'codellama-34b',
    name: 'CodeLlama-34B-Instruct',
    orgId: 'meta',
    description: {
      zh: '面向代码生成与理解的专用模型，支持多种编程语言，具备代码补全与调试能力。',
      en: 'Specialized model for code generation and understanding across multiple programming languages, with code completion and debugging.',
    },
    task: 'code',
    params: '34B',
    framework: 'PyTorch',
    language: 'en',
    license: 'llama-2',
    licenseLabel: 'Llama-2',
    status: 'online',
    downloads: 934100,
    likes: 28100,
    updatedAt: '2026-10-18',
    icon: 'CL',
    color: '#8b5cf6',
  },
  {
    id: 'qwen2-vl-7b',
    name: 'Qwen2-VL-7B-Instruct',
    orgId: 'qwen',
    description: {
      zh: '通义千问视觉语言模型，支持图像理解、视频分析与多轮视觉对话。',
      en: 'Qwen vision-language model supporting image understanding, video analysis and multi-turn visual dialogue.',
    },
    task: 'multimodal',
    params: '7B',
    framework: 'Transformers',
    language: 'zh',
    license: 'apache-2.0',
    licenseLabel: 'Apache-2.0',
    status: 'online',
    downloads: 445600,
    likes: 17400,
    updatedAt: '2026-10-15',
    icon: 'QV',
    color: '#7c3aed',
  },
  {
    id: 'baichuan2-13b',
    name: 'Baichuan2-13B-Chat',
    orgId: 'baichuan',
    description: {
      zh: '百川智能开源对话模型，中文知识问答与逻辑推理能力突出，支持多轮对话。',
      en: 'Open-source chat model from Baichuan with strong Chinese knowledge QA and logical reasoning, supporting multi-turn dialogue.',
    },
    task: 'conversational',
    params: '13B',
    framework: 'Transformers',
    language: 'zh',
    license: 'other',
    licenseLabel: 'Baichuan-2',
    status: 'offline',
    downloads: 321800,
    likes: 9800,
    updatedAt: '2026-09-30',
    icon: 'BC',
    color: '#0891b2',
  },
  {
    id: 'ernie-4-8k',
    name: 'ERNIE-4.0-8K',
    orgId: 'baidu',
    description: {
      zh: '百度文心大模型，具备强大的中文理解与生成能力，支持知识增强与多任务处理。',
      en: 'ERNIE model from Baidu with strong Chinese understanding and generation, supporting knowledge enhancement and multi-task processing.',
    },
    task: 'conversational',
    params: 'Unknown',
    framework: 'PaddlePaddle',
    language: 'zh',
    license: 'other',
    licenseLabel: 'ERNIE',
    status: 'maintenance',
    downloads: 189300,
    likes: 7200,
    updatedAt: '2026-09-25',
    icon: 'E',
    color: '#2563eb',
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
