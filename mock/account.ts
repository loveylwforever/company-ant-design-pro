import type { Request, Response } from 'express';
import { waitTime } from './utils';

/**
 * 个人中心 mock：资料、登录设备、通知偏好都在一个 overview 里返回，
 * 页面按 tab 拆分渲染，保存接口只回成功与否。
 */
const overview = {
  profile: {
    nickname: 'Serati Ma',
    email: 'serati.ma@example.com',
    phone: '138-0000-9527',
    title: '交互专家',
    department: '蚂蚁集团 · UED',
    bio: '负责中后台设计体系与组件规范，长期关注复杂业务的信息密度与可读性。',
    avatar:
      'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
  },
  devices: [
    {
      id: 'device-1',
      name: 'MacBook Pro 14"',
      os: 'macOS 15.2 · Chrome 132',
      location: '上海',
      ip: '10.12.34.56',
      lastActive: '2026-12-25 09:12',
      current: true,
    },
    {
      id: 'device-2',
      name: 'iPhone 15 Pro',
      os: 'iOS 18.2 · App 6.0.3',
      location: '上海',
      ip: '10.12.34.88',
      lastActive: '2026-12-24 21:40',
      current: false,
    },
    {
      id: 'device-3',
      name: 'Windows 工作站',
      os: 'Windows 11 · Edge 131',
      location: '杭州',
      ip: '10.18.2.31',
      lastActive: '2026-12-19 14:05',
      current: false,
    },
  ],
  notifications: {
    site: true,
    email: true,
    sms: false,
    browser: true,
    dnd: ['22:00', '08:00'],
  },
};

export default {
  'GET /api/account/overview': async (_req: Request, res: Response) => {
    await waitTime(300);
    res.send({ success: true, data: overview });
  },

  'POST /api/account/profile': async (req: Request, res: Response) => {
    await waitTime(400);
    res.send({ success: true, data: { ...overview.profile, ...req.body } });
  },

  'POST /api/account/password': async (req: Request, res: Response) => {
    await waitTime(500);
    if (String(req.body?.newPassword ?? '').length < 8) {
      res.status(400).send({ success: false, data: null });
      return;
    }
    res.send({ success: true, data: null });
  },

  'POST /api/account/notifications': async (req: Request, res: Response) => {
    await waitTime(300);
    res.send({ success: true, data: { ...overview.notifications, ...req.body } });
  },

  'POST /api/account/devices/revoke': async (_req: Request, res: Response) => {
    await waitTime(300);
    res.send({ success: true, data: null });
  },
};