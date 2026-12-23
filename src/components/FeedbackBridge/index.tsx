import { message, notification } from 'antd';
import type { ReactNode } from 'react';
import React, { useEffect } from 'react';

type MessageApi = ReturnType<typeof message.useMessage>[0];
type NotificationApi = ReturnType<typeof notification.useNotification>[0];

interface FeedbackApi {
  message: MessageApi;
  notification: NotificationApi;
}

let currentApi: FeedbackApi | null = null;
let pendingQueue: Array<(api: FeedbackApi) => void> = [];

const withApi = (task: (api: FeedbackApi) => void) => {
  if (currentApi) {
    task(currentApi);
    return;
  }
  pendingQueue.push(task);
};

/**
 * 全局反馈 API：从 <FeedbackBridge /> 所在位置的 ConfigProvider 上下文取实例，
 * 因此能跟随主题、暗色模式和语言。Bridge 挂载前的调用会排队，挂载后统一发出。
 */
export const feedback = {
  success(content: ReactNode) {
    withApi((api) => api.message.success(content));
  },
  warning(content: ReactNode) {
    withApi((api) => api.message.warning(content));
  },
  error(content: ReactNode) {
    withApi((api) => api.message.error(content));
  },
  notify(config: { title: ReactNode; description: ReactNode }) {
    withApi((api) => api.notification.open(config));
  },
};

/**
 * 无 UI 的桥接组件：必须在页面布局（ConfigProvider 内部）渲染一次，
 * 以把 useMessage / useNotification 实例桥接到非组件模块（如 requestErrorConfig）。
 */
export const FeedbackBridge: React.FC = () => {
  const [messageApi, messageHolder] = message.useMessage();
  const [notificationApi, notificationHolder] = notification.useNotification();

  useEffect(() => {
    const api: FeedbackApi = {
      message: messageApi,
      notification: notificationApi,
    };
    currentApi = api;
    const queued = pendingQueue;
    pendingQueue = [];
    for (const task of queued) {
      task(api);
    }
    return () => {
      if (currentApi === api) {
        currentApi = null;
      }
    };
  }, [messageApi, notificationApi]);

  return (
    <>
      {messageHolder}
      {notificationHolder}
    </>
  );
};

export default FeedbackBridge;
