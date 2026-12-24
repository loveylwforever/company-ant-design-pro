// src/pages/chatbot/service.ts
import { OpenAIChatProvider, XRequest } from '@ant-design/x-sdk';

const envApiUrl =
  typeof process !== 'undefined' ? process.env.CHAT_API_URL : undefined;

/**
 * 模型服务地址必须由 CHAT_API_URL 显式提供。
 * 不设默认值：默认直连公共演示接口会把用户输入发送到第三方，聊天内容可能含内部信息。
 */
export const CHAT_API_URL = envApiUrl ?? '';

/** 未配置模型服务时，页面禁用发送并给出说明，而不是把内容发往未知地址。 */
export const CHAT_CONFIGURED = CHAT_API_URL.length > 0;

/**
 * 未配置时的占位地址：XRequest 构造时就要求合法 baseURL，
 * 这里指向一个本地不存在的路径，永远不该被真正请求到。
 */
const PLACEHOLDER_URL = '/__chat-not-configured__';

/**
 * Factory — call once per component mount (wrap in useMemo).
 * OpenAIChatProvider handles SSE parsing and history accumulation internally.
 */
export const createChatProvider = () =>
  new OpenAIChatProvider({
    request: XRequest(CHAT_CONFIGURED ? CHAT_API_URL : PLACEHOLDER_URL, {
      manual: true,
      params: { model: 'glm-4.5-flash', stream: true },
    }),
  });
