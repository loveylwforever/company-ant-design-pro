import { request } from '@umijs/max';

export interface AccountProfile {
  nickname: string;
  email: string;
  phone: string;
  title: string;
  department: string;
  bio: string;
  avatar: string;
}

export interface LoginDevice {
  id: string;
  name: string;
  os: string;
  location: string;
  ip: string;
  lastActive: string;
  current: boolean;
}

export interface NotificationSettings {
  site: boolean;
  email: boolean;
  sms: boolean;
  browser: boolean;
  dnd: [string, string];
}

export interface AccountOverview {
  profile: AccountProfile;
  devices: LoginDevice[];
  notifications: NotificationSettings;
}

export interface AccountOverviewResult {
  success: boolean;
  data: AccountOverview;
}

/** 个人中心一次性取回资料、设备、通知偏好，三个 tab 共享一份数据 */
export const queryAccountOverview = async () =>
  request<AccountOverviewResult>('/api/account/overview');

export const updateProfile = (data: Partial<AccountProfile>) =>
  request('/api/account/profile', { method: 'POST', data });

export const changePassword = (data: {
  oldPassword: string;
  newPassword: string;
}) => request('/api/account/password', { method: 'POST', data });

export const updateNotifications = (data: Partial<NotificationSettings>) =>
  request('/api/account/notifications', { method: 'POST', data });

export const revokeDevice = (id: string) =>
  request('/api/account/devices/revoke', { method: 'POST', data: { id } });
