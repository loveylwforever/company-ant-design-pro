/**
 * 模型目录的数据形状：页面、mock 和 cloudflare-worker 共用同一份定义，
 * 避免后端照抄一份类型后慢慢分叉。
 */
export type ModelStatus = 'online' | 'training' | 'maintenance' | 'offline';

export type ModelTask =
  | 'text-generation'
  | 'conversational'
  | 'code'
  | 'image'
  | 'video'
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
