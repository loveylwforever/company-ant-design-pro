import { LoginForm } from '@ant-design/pro-components';
import { FormattedMessage, Helmet, useIntl, useModel } from '@umijs/max';
import { App } from 'antd';
import clsx from 'clsx';
import React, { startTransition, useEffect, useState } from 'react';
import { FeedbackBridge, Footer } from '@/components';
import { login } from '@/services/ant-design-pro/api';
import { getFakeCaptcha } from '@/services/ant-design-pro/login';
import Settings from '../../../../config/defaultSettings';
import { ActionIcons, BrandPanel, Lang, LayoutSwitch } from './components';
import LoginFormFields from './LoginFormFields';
import type { LoginLayout } from './style';
import { useStyles } from './style';

/**
 * Validate redirect URL to prevent open redirect attacks.
 * Only allow same-origin relative paths starting with '/'.
 */
/** mock 环境固定验证码，和 mock/user.ts 里的常量保持一致 */
const MOCK_CAPTCHA_HINT = '1234';

const getSafeRedirectUrl = (redirect: string | null): string => {
  if (!redirect?.startsWith('/')) return '/';

  if (redirect.startsWith('//')) return '/';

  try {
    const parsed = new URL(redirect, window.location.origin);
    if (parsed.origin !== window.location.origin) return '/';
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return '/';
  }
};

const Login: React.FC = () => {
  const [userLoginState, setUserLoginState] = useState<API.LoginResult>({});
  const [type, setType] = useState<string>('account');
  const [layout, setLayout] = useState<LoginLayout>('center');
  const { initialState, setInitialState } = useModel('@@initialState');
  const { styles } = useStyles();
  const { message } = App.useApp();
  const intl = useIntl();

  useEffect(() => {
    const { documentElement, body } = document;
    const prev = {
      htmlOverflow: documentElement.style.overflow,
      bodyOverflow: body.style.overflow,
      htmlOverscroll: documentElement.style.overscrollBehavior,
      bodyOverscroll: body.style.overscrollBehavior,
    };
    documentElement.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    documentElement.style.overscrollBehavior = 'none';
    body.style.overscrollBehavior = 'none';
    return () => {
      documentElement.style.overflow = prev.htmlOverflow;
      body.style.overflow = prev.bodyOverflow;
      documentElement.style.overscrollBehavior = prev.htmlOverscroll;
      body.style.overscrollBehavior = prev.bodyOverscroll;
    };
  }, []);

  const fetchUserInfo = async () => {
    const userInfo = await initialState?.fetchUserInfo?.();
    if (userInfo) {
      startTransition(() => {
        setInitialState((s) => ({
          ...s,
          currentUser: userInfo,
        }));
      });
    }
  };

  const handleSubmit = async (values: API.LoginParams) => {
    try {
      // 登录
      const msg = await login({ ...values, type });
      if (msg.status === 'ok') {
        const defaultLoginSuccessMessage = intl.formatMessage({
          id: 'pages.login.success',
          defaultMessage: '登录成功！',
        });
        message.success(defaultLoginSuccessMessage);
        await fetchUserInfo();
        const urlParams = new URL(window.location.href).searchParams;
        const redirectUrl = getSafeRedirectUrl(urlParams.get('redirect'));
        window.location.href = redirectUrl;
        return;
      }
      // 如果失败去设置用户错误信息
      setUserLoginState(msg);
    } catch {
      const defaultLoginFailureMessage = intl.formatMessage({
        id: 'pages.login.failure',
        defaultMessage: '登录失败，请重试！',
      });
      message.error(defaultLoginFailureMessage);
    }
  };

  const handleGetCaptcha = async (phone: string) => {
    const result = await getFakeCaptcha({
      phone,
    });
    if (!result) {
      return;
    }
    message.success(
      `获取验证码成功！mock 环境固定验证码为：${MOCK_CAPTCHA_HINT}`,
    );
  };

  const { status, type: loginType } = userLoginState;

  return (
    <div className={styles.container}>
      <Helmet>
        <title>
          {intl.formatMessage({
            id: 'menu.login',
            defaultMessage: '登录页',
          })}
          {Settings.title && ` - ${Settings.title}`}
        </title>
      </Helmet>
      <div className={styles.toolbar}>
        <LayoutSwitch value={layout} onChange={setLayout} />
        <Lang />
      </div>
      <main className={styles.main}>
        <div
          className={clsx(
            styles.panel,
            layout === 'center' && styles.panelCenter,
            layout === 'left' && styles.panelLeft,
            layout === 'right' && styles.panelRight,
          )}
        >
          {layout !== 'center' && <BrandPanel />}
          <div
            className={clsx(
              styles.formArea,
              layout === 'center' ? styles.formAreaCenter : styles.formAreaSide,
            )}
          >
            <div className={styles.formContent}>
              <LoginForm
                contentStyle={{
                  width: '100%',
                  maxWidth: 'none',
                }}
                logo={<img alt="logo" src="/logo.svg" />}
                title="Ant Design"
                subTitle={intl.formatMessage({
                  id: 'pages.layouts.userLayout.title',
                })}
                initialValues={{
                  autoLogin: true,
                }}
                actions={[
                  <FormattedMessage
                    key="loginWith"
                    id="pages.login.loginWith"
                    defaultMessage="其他登录方式"
                  />,
                  <ActionIcons key="icons" />,
                ]}
                onFinish={async (values) => {
                  await handleSubmit(values as API.LoginParams);
                }}
              >
                <LoginFormFields
                  type={type}
                  status={status}
                  loginType={loginType}
                  onTypeChange={setType}
                  onGetCaptcha={handleGetCaptcha}
                />
              </LoginForm>
            </div>
          </div>
        </div>
      </main>
      <FeedbackBridge />
      <Footer />
    </div>
  );
};

export default Login;
