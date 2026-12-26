import {
  LinkOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from '@ant-design/icons';
import type { Settings as LayoutSettings } from '@ant-design/pro-components';
import type { RequestConfig, RunTimeLayoutConfig } from '@umijs/max';
import { getIntl, history, Link } from '@umijs/max';
import { Alert, Tooltip } from 'antd';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import React from 'react';

// Initialize dayjs plugins globally
dayjs.extend(relativeTime);

import {
  AvatarDropdown,
  DocLink,
  ErrorBoundary,
  FeedbackBridge,
  Footer,
  LangDropdown,
  OfflineBanner,
  SettingDrawer,
} from '@/components';
import SiderResizer from '@/components/SiderResizer';
import { currentUser as queryCurrentUser } from '@/services/ant-design-pro/api';
import defaultSettings from '../config/defaultSettings';
import { errorConfig } from './requestErrorConfig';

const isDev = process.env.NODE_ENV === 'development';
const loginPath = '/user/login';
const apiBaseUrl =
  typeof process !== 'undefined' ? process.env.API_BASE_URL : undefined;

/** 只有鉴权失败才算「未登录」；网络中断、5xx 不能把用户当成退出登录 */
const isAuthError = (error: any) => {
  const status = error?.response?.status ?? error?.info?.errorCode;
  return status === 401 || status === 403;
};

const describeFetchError = (error: any) => {
  const status = error?.response?.status ?? error?.info?.errorCode;
  return status ? `HTTP ${status}` : error?.message || 'Network error';
};

const redirectToLogin = () => {
  const { pathname, search, hash } = history.location;
  if (pathname === loginPath) return;
  history.replace(
    `${loginPath}?redirect=${encodeURIComponent(pathname + search + hash)}`,
  );
};

/**
 * @see https://umijs.org/docs/api/runtime-config#getinitialstate
 * */
export async function getInitialState(): Promise<{
  settings?: Partial<LayoutSettings>;
  currentUser?: API.CurrentUser;
  loading?: boolean;
  fetchUserInfo?: () => Promise<API.CurrentUser | undefined>;
  settingDrawerOpen?: boolean;
  /** 拉取用户信息失败（非鉴权原因）时的原因；有值时表示「用户未知」而非「未登录」 */
  userLoadError?: string;
}> {
  let userLoadError: string | undefined;

  const fetchUserInfo = async () => {
    try {
      const msg = await queryCurrentUser({
        skipErrorHandler: true,
      });
      userLoadError = undefined;
      return msg.data;
    } catch (error) {
      if (isAuthError(error)) {
        userLoadError = undefined;
        redirectToLogin();
      } else {
        userLoadError = describeFetchError(error);
      }
    }
    return undefined;
  };
  // 如果不是登录页面，执行
  const { location } = history;
  const currentUser =
    location.pathname !== loginPath ? await fetchUserInfo() : undefined;
  return {
    fetchUserInfo,
    currentUser,
    userLoadError,
    settings: defaultSettings as Partial<LayoutSettings>,
    settingDrawerOpen: false,
  };
}

// ProLayout 支持的api https://procomponents.ant.design/components/layout
export const layout: RunTimeLayoutConfig = ({
  initialState,
  setInitialState,
}) => {
  const intl = getIntl();
  const footerVisible =
    (initialState?.settings as { footerVisible?: boolean })?.footerVisible !==
    false;

  return {
    // ProLayout 默认给外层 Layout 设了 min-height: 100%，但它的父级高度是
    // auto，导致短内容页面撑不满视口、页脚跟着内容上移。这里显式覆盖。
    style: { minHeight: '100vh' },
    menuItemRender: (item, dom) => {
      if (item.path) {
        return (
          <Link to={item.path} prefetch>
            {dom}
          </Link>
        );
      }
      return dom;
    },
    actionsRender: () => {
      // `locale: false` opts out of the language switcher. ProLayout's own
      // `locale` prop is a locale string, so narrow to the boolean toggle here.
      const localeEnabled =
        (initialState?.settings as { locale?: boolean })?.locale !== false;
      return [
        <DocLink key="doc" />,
        localeEnabled && <LangDropdown key="lang" />,
      ].filter(Boolean);
    },
    avatarProps: {
      src: initialState?.currentUser?.avatar,
      title: initialState?.currentUser?.name ?? 'ProUser',
      render: (_, avatarChildren) => (
        <AvatarDropdown>{avatarChildren}</AvatarDropdown>
      ),
    },
    // waterMarkProps: {
    //   content: initialState?.currentUser?.name,
    // },
    // 页脚显隐交给 footerVisible 布尔值；footerRender 始终保持为函数，
    // 避免设置里出现 footerRender: undefined 时把这里的默认渲染覆盖掉。
    footerRender: () => (footerVisible ? <Footer /> : null),
    onPageChange: () => {
      const { location } = history;
      // 只有确认「未登录」才跳登录页；用户信息拉取失败（网络/5xx）时留在当前页并提示
      if (
        !initialState?.currentUser &&
        !initialState?.userLoadError &&
        location.pathname !== loginPath
      ) {
        redirectToLogin();
      }
    },
    bgLayoutImgList: [
      {
        src: 'https://mdn.alipayobjects.com/yuyan_qk0oxh/afts/img/D2LWSqNny4sAAAAAAAAAAAAAFl94AQBr',
        left: 85,
        bottom: 100,
        height: '303px',
      },
      {
        src: 'https://mdn.alipayobjects.com/yuyan_qk0oxh/afts/img/C2TWRpJpiC0AAAAAAAAAAAAAFl94AQBr',
        bottom: -68,
        right: -45,
        height: '303px',
      },
      {
        src: 'https://mdn.alipayobjects.com/yuyan_qk0oxh/afts/img/F6vSTbj8KpYAAAAAAAAAAAAAFl94AQBr',
        bottom: 0,
        left: 0,
        width: '331px',
      },
    ],
    links: isDev
      ? [
          <Link key="openapi" to="/umi/plugin/openapi" target="_blank">
            <LinkOutlined />
            <span>OpenAPI 文档</span>
          </Link>,
        ]
      : [],
    // Replace ProLayout's default ErrorBoundary with our offline-aware version,
    // so chunk load errors show friendly messages instead of "Something went wrong."
    ErrorBoundary,
    collapsedButtonRender: (collapsed, defaultDom) => {
      const label = intl.formatMessage({
        id: collapsed
          ? 'component.globalHeader.siderExpand'
          : 'component.globalHeader.siderCollapse',
        defaultMessage: collapsed ? '展开菜单' : '收起菜单',
      });
      const { onClick } = (
        defaultDom as React.ReactElement<{
          onClick?: React.MouseEventHandler<HTMLElement>;
        }>
      ).props;

      return (
        <Tooltip title={label} placement="right">
          <button
            type="button"
            aria-label={label}
            onClick={onClick}
            style={{
              position: 'absolute',
              insetBlockStart: 14,
              insetInlineEnd: -14,
              zIndex: 101,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 28,
              height: 28,
              padding: 0,
              color: 'var(--ant-color-text-secondary, #595959)',
              fontSize: 14,
              background: 'var(--ant-color-bg-container, #fff)',
              border: '1px solid var(--ant-color-border-secondary, #e5e7eb)',
              borderRadius: 8,
              boxShadow: 'none',
              cursor: 'pointer',
            }}
          >
            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </button>
        </Tooltip>
      );
    },
    menuHeaderRender: undefined,
    // 自定义 403 页面
    // unAccessible: <div>unAccessible</div>,
    // 增加一个 loading 的状态
    childrenRender: (children) => {
      // if (initialState?.loading) return <PageLoading />;
      return (
        <>
          {initialState?.userLoadError ? (
            <Alert
              banner
              type="warning"
              style={{ marginBlockEnd: 12 }}
              title={intl.formatMessage(
                {
                  id: 'app.user.loadFailed',
                  defaultMessage:
                    '用户信息加载失败（{reason}），页面数据可能不完整，请刷新重试。',
                },
                { reason: initialState.userLoadError },
              )}
            />
          ) : null}
          {children}
          <FeedbackBridge />
          <SiderResizer
            label={intl.formatMessage({
              id: 'component.globalHeader.siderResize',
              defaultMessage: '调整侧栏宽度',
            })}
            disabled={initialState?.settings?.layout === 'top'}
            onWidthChange={(siderWidth) => {
              setInitialState((s) => ({
                ...s,
                settings: { ...s?.settings, siderWidth },
              }));
            }}
          />
          <SettingDrawer
            enableDarkTheme
            collapse={initialState?.settingDrawerOpen}
            onCollapseChange={(open) => {
              setInitialState((s) => ({
                ...s,
                settingDrawerOpen: open,
              }));
            }}
            settings={initialState?.settings}
            onSettingChange={(settings) => {
              setInitialState((s) => ({
                ...s,
                settings,
              }));
            }}
          />
        </>
      );
    },
    ...initialState?.settings,
  };
};

/**
 * @name request 配置，可以配置错误处理
 * 它基于 axios 提供了一套统一的网络请求和错误处理方案。
 * @doc https://umijs.org/docs/max/request#配置
 */
export const request: RequestConfig = {
  baseURL: isDev
    ? ''
    : apiBaseUrl || 'https://pro-api.ant-design-demo.workers.dev',
  ...errorConfig,
};

export function rootContainer(container: React.ReactNode) {
  return (
    <>
      <OfflineBanner />
      <ErrorBoundary>{container}</ErrorBoundary>
    </>
  );
}
