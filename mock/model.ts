import type { Request, Response } from 'express';
import type { ModelItem } from '../src/pages/model/data';

/**
 * 模型库模拟数据，字段与 src/pages/model/data.ts 的 ModelItem 保持一致。
 * 页面通过 GET /api/models 一次取回全量目录，筛选、排序与分页在前端完成。
 */
const modelDataSource: ModelItem[] = [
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

/** 按下载量降序作为目录的初始顺序 */
modelDataSource.sort((a, b) => b.downloads - a.downloads);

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
