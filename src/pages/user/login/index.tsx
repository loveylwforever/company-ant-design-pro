import {
  AlignCenterOutlined,
  AlignLeftOutlined,
  AlignRightOutlined,
  AlipayCircleOutlined,
  LayoutOutlined,
  LockOutlined,
  MobileOutlined,
  TaobaoCircleOutlined,
  UserOutlined,
  WeiboCircleOutlined,
} from '@ant-design/icons';
import {
  LoginForm,
  ProFormCaptcha,
  ProFormCheckbox,
  ProFormText,
} from '@ant-design/pro-components';
import {
  FormattedMessage,
  Helmet,
  SelectLang,
  useIntl,
  useModel,
} from '@umijs/max';
import type { MenuProps } from 'antd';
import { Alert, App, Button, Dropdown, Tabs } from 'antd';
import { createStyles } from 'antd-style';
import clsx from 'clsx';
import React, { startTransition, useEffect, useState } from 'react';
import { Footer } from '@/components';
import { login } from '@/services/ant-design-pro/api';
import { getFakeCaptcha } from '@/services/ant-design-pro/login';
import Settings from '../../../../config/defaultSettings';

/**
 * Validate redirect URL to prevent open redirect attacks.
 * Only allow same-origin relative paths starting with '/'.
 */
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

type LoginLayout = 'left' | 'center' | 'right';

const useStyles = createStyles(({ token }) => {
  return {
    action: {
      marginLeft: '8px',
      color: 'rgba(0, 0, 0, 0.2)',
      fontSize: '24px',
      verticalAlign: 'middle',
      cursor: 'pointer',
      transition: 'color 0.3s',
      '&:hover': {
        color: token.colorPrimaryActive,
      },
    },
    toolbar: {
      position: 'fixed',
      top: 16,
      right: 16,
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      gap: 8,
    },
    toolButton: {
      width: 42,
      height: 42,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: token.borderRadius,
      color: token.colorTextSecondary,
      '&:hover': {
        backgroundColor: token.colorBgTextHover,
      },
    },
    lang: {
      width: 42,
      height: 42,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: token.borderRadius,
      '&:hover': {
        backgroundColor: token.colorBgTextHover,
      },
    },
    container: {
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      '@supports (height: 100dvh)': {
        height: '100dvh',
      },
      overflow: 'hidden',
      overscrollBehavior: 'none',
      background: `linear-gradient(135deg, ${token.colorBgLayout} 0%, ${token.colorBgContainer} 100%)`,
      '& .ant-pro-form-login-container': {
        overflow: 'hidden',
        overscrollBehavior: 'none',
      },
    },
    main: {
      flex: 1,
      minHeight: 0,
      display: 'flex',
      overflow: 'hidden',
      overscrollBehavior: 'none',
    },
    panel: {
      display: 'flex',
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      overscrollBehavior: 'none',
      background: token.colorBgContainer,
    },
    panelCenter: {
      background: 'transparent',
    },
    panelLeft: {
      flexDirection: 'row-reverse',
    },
    panelRight: {
      flexDirection: 'row',
    },
    brand: {
      position: 'relative',
      flex: 1,
      minWidth: 0,
      overflow: 'hidden',
      color: '#fff',
      backgroundImage: `radial-gradient(circle at 18% 22%, rgba(255, 255, 255, 0.2), transparent 34%), linear-gradient(135deg, ${token.colorPrimary} 0%, #2f54eb 100%)`,
      '@media (max-width: 900px)': {
        display: 'none',
      },
    },
    brandInner: {
      position: 'relative',
      zIndex: 1,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      height: '100%',
      padding: '32px 48px',
    },
    brandHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontSize: 16,
      fontWeight: 600,
    },
    brandLogo: {
      width: 32,
      height: 32,
    },
    brandBody: {
      maxWidth: 420,
    },
    brandTag: {
      display: 'inline-block',
      padding: '4px 10px',
      color: 'rgba(255, 255, 255, 0.86)',
      fontSize: 11,
      letterSpacing: 2,
      background: 'rgba(255, 255, 255, 0.16)',
      borderRadius: 999,
    },
    brandTitle: {
      margin: '18px 0 12px',
      fontSize: 32,
      fontWeight: 700,
      lineHeight: 1.3,
    },
    brandDesc: {
      margin: 0,
      color: 'rgba(255, 255, 255, 0.78)',
      fontSize: 14,
      lineHeight: 1.8,
    },
    brandFeatures: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 20,
      marginTop: 28,
    },
    brandFeature: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: 12,
    },
    brandFeatureDot: {
      width: 6,
      height: 6,
      background: token.colorPrimary,
      borderRadius: '50%',
    },
    brandFooter: {
      color: 'rgba(255, 255, 255, 0.55)',
      fontSize: 12,
    },
    formArea: {
      display: 'flex',
      flexShrink: 0,
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
      width: '50%',
      padding: '24px 48px',
      overflow: 'hidden',
      overscrollBehavior: 'none',
      background: token.colorBgContainer,
      '@media (max-width: 900px)': {
        width: '100%',
        padding: '24px 16px',
      },
      '@media (max-height: 700px)': {
        padding: '16px 48px',
      },
    },
    formAreaSide: {
      width: '46%',
    },
    formAreaCenter: {
      width: '100%',
      maxWidth: 'none',
      padding: 0,
      background: 'transparent',
      '@media (max-height: 700px)': {
        padding: 0,
      },
    },
    formContent: {
      width: '100%',
      maxWidth: 400,
    },
  };
});

const ActionIcons = () => {
  const { styles } = useStyles();

  return (
    <>
      <AlipayCircleOutlined
        key="AlipayCircleOutlined"
        className={styles.action}
      />
      <TaobaoCircleOutlined
        key="TaobaoCircleOutlined"
        className={styles.action}
      />
      <WeiboCircleOutlined
        key="WeiboCircleOutlined"
        className={styles.action}
      />
    </>
  );
};

const Lang = () => {
  const { styles } = useStyles();

  return (
    <div className={styles.lang} data-lang>
      {SelectLang && <SelectLang />}
    </div>
  );
};

const LayoutSwitch = ({
  value,
  onChange,
}: {
  value: LoginLayout;
  onChange: (layout: LoginLayout) => void;
}) => {
  const { styles } = useStyles();
  const intl = useIntl();
  const label = intl.formatMessage({
    id: 'pages.login.layout.title',
    defaultMessage: '布局模式',
  });

  const items: MenuProps['items'] = [
    {
      key: 'left',
      icon: <AlignLeftOutlined />,
      label: intl.formatMessage({
        id: 'pages.login.layout.left',
        defaultMessage: '表单居左',
      }),
    },
    {
      key: 'center',
      icon: <AlignCenterOutlined />,
      label: intl.formatMessage({
        id: 'pages.login.layout.center',
        defaultMessage: '居中',
      }),
    },
    {
      key: 'right',
      icon: <AlignRightOutlined />,
      label: intl.formatMessage({
        id: 'pages.login.layout.right',
        defaultMessage: '表单居右',
      }),
    },
  ];

  return (
    <Dropdown
      trigger={['click']}
      placement="bottomRight"
      menu={{
        items,
        selectedKeys: [value],
        onClick: ({ key }) => onChange(key as LoginLayout),
      }}
    >
      <Button
        type="text"
        aria-label={label}
        icon={<LayoutOutlined />}
        className={styles.toolButton}
      />
    </Dropdown>
  );
};

const BrandPanel = () => {
  const { styles } = useStyles();
  const intl = useIntl();

  return (
    <div className={styles.brand}>
      <div className={styles.brandInner}>
        <div className={styles.brandHeader}>
          <img alt="logo" src="/logo.svg" className={styles.brandLogo} />
          <span>Ant Design Pro</span>
        </div>
        <div className={styles.brandBody}>
          <span className={styles.brandTag}>
            {intl.formatMessage({
              id: 'pages.login.brand.tag',
              defaultMessage: 'ENTERPRISE DESIGN',
            })}
          </span>
          <h2 className={styles.brandTitle}>
            {intl.formatMessage({
              id: 'pages.login.brand.title',
              defaultMessage: '让复杂业务，拥有简单体验',
            })}
          </h2>
          <p className={styles.brandDesc}>
            {intl.formatMessage({
              id: 'pages.login.brand.description',
              defaultMessage:
                '企业级中后台前端解决方案，沉淀多年最佳实践，帮助团队高效构建稳定、可信赖的产品。',
            })}
          </p>
          <div className={styles.brandFeatures}>
            {['feature1', 'feature2', 'feature3'].map((key) => (
              <span key={key} className={styles.brandFeature}>
                <span className={styles.brandFeatureDot} />
                {intl.formatMessage({
                  id: `pages.login.brand.${key}`,
                  defaultMessage: key,
                })}
              </span>
            ))}
          </div>
        </div>
        <div className={styles.brandFooter}>© 2026 Ant Design Pro</div>
      </div>
    </div>
  );
};

const LoginMessage: React.FC<{
  content: string;
}> = ({ content }) => {
  return (
    <Alert
      style={{
        marginBottom: 24,
      }}
      title={content}
      type="error"
      showIcon
    />
  );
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
                <Tabs
                  activeKey={type}
                  onChange={setType}
                  centered
                  items={[
                    {
                      key: 'account',
                      label: intl.formatMessage({
                        id: 'pages.login.accountLogin.tab',
                        defaultMessage: '账户密码登录',
                      }),
                    },
                    {
                      key: 'mobile',
                      label: intl.formatMessage({
                        id: 'pages.login.phoneLogin.tab',
                        defaultMessage: '手机号登录',
                      }),
                    },
                  ]}
                />

                {status === 'error' && loginType === 'account' && (
                  <LoginMessage
                    content={intl.formatMessage({
                      id: 'pages.login.accountLogin.errorMessage',
                      defaultMessage: '账户或密码错误(admin/ant.design)',
                    })}
                  />
                )}
                {type === 'account' && (
                  <>
                    <ProFormText
                      name="username"
                      fieldProps={{
                        size: 'large',
                        prefix: <UserOutlined />,
                      }}
                      placeholder={intl.formatMessage({
                        id: 'pages.login.username.placeholder',
                        defaultMessage: '用户名: admin or user',
                      })}
                      rules={[
                        {
                          required: true,
                          message: (
                            <FormattedMessage
                              id="pages.login.username.required"
                              defaultMessage="请输入用户名!"
                            />
                          ),
                        },
                      ]}
                    />
                    <ProFormText.Password
                      name="password"
                      fieldProps={{
                        size: 'large',
                        prefix: <LockOutlined />,
                      }}
                      placeholder={intl.formatMessage({
                        id: 'pages.login.password.placeholder',
                        defaultMessage: '密码: ant.design',
                      })}
                      rules={[
                        {
                          required: true,
                          message: (
                            <FormattedMessage
                              id="pages.login.password.required"
                              defaultMessage="请输入密码！"
                            />
                          ),
                        },
                      ]}
                    />
                  </>
                )}

                {status === 'error' && loginType === 'mobile' && (
                  <LoginMessage content="验证码错误" />
                )}
                {type === 'mobile' && (
                  <>
                    <ProFormText
                      fieldProps={{
                        size: 'large',
                        prefix: <MobileOutlined />,
                      }}
                      name="mobile"
                      placeholder={intl.formatMessage({
                        id: 'pages.login.phoneNumber.placeholder',
                        defaultMessage: '手机号',
                      })}
                      rules={[
                        {
                          required: true,
                          message: (
                            <FormattedMessage
                              id="pages.login.phoneNumber.required"
                              defaultMessage="请输入手机号！"
                            />
                          ),
                        },
                        {
                          pattern: /^1\d{10}$/,
                          message: (
                            <FormattedMessage
                              id="pages.login.phoneNumber.invalid"
                              defaultMessage="手机号格式错误！"
                            />
                          ),
                        },
                      ]}
                    />
                    <ProFormCaptcha
                      fieldProps={{
                        size: 'large',
                        prefix: <LockOutlined />,
                      }}
                      captchaProps={{
                        size: 'large',
                      }}
                      placeholder={intl.formatMessage({
                        id: 'pages.login.captcha.placeholder',
                        defaultMessage: '请输入验证码',
                      })}
                      captchaTextRender={(timing, count) => {
                        if (timing) {
                          return `${count} ${intl.formatMessage({
                            id: 'pages.getCaptchaSecondText',
                            defaultMessage: '获取验证码',
                          })}`;
                        }
                        return intl.formatMessage({
                          id: 'pages.login.phoneLogin.getVerificationCode',
                          defaultMessage: '获取验证码',
                        });
                      }}
                      name="captcha"
                      rules={[
                        {
                          required: true,
                          message: (
                            <FormattedMessage
                              id="pages.login.captcha.required"
                              defaultMessage="请输入验证码！"
                            />
                          ),
                        },
                      ]}
                      onGetCaptcha={async (phone) => {
                        const result = await getFakeCaptcha({
                          phone,
                        });
                        if (!result) {
                          return;
                        }
                        message.success('获取验证码成功！验证码为：1234');
                      }}
                    />
                  </>
                )}
                <div
                  style={{
                    marginBottom: 24,
                  }}
                >
                  <ProFormCheckbox noStyle name="autoLogin">
                    <FormattedMessage
                      id="pages.login.rememberMe"
                      defaultMessage="自动登录"
                    />
                  </ProFormCheckbox>
                  <Button
                    type="link"
                    style={{
                      float: 'right',
                      padding: 0,
                    }}
                  >
                    <FormattedMessage
                      id="pages.login.forgotPassword"
                      defaultMessage="忘记密码"
                    />
                  </Button>
                </div>
              </LoginForm>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Login;
