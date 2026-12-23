import { LockOutlined, MobileOutlined, UserOutlined } from '@ant-design/icons';
import {
  ProFormCaptcha,
  ProFormCheckbox,
  ProFormText,
} from '@ant-design/pro-components';
import { FormattedMessage, useIntl } from '@umijs/max';
import { Button, Tabs } from 'antd';
import React from 'react';
import { LoginMessage } from './components';

interface LoginFormFieldsProps {
  type: string;
  status?: string;
  loginType?: string;
  onTypeChange: (type: string) => void;
  onGetCaptcha: (phone: string) => Promise<void>;
}

const LoginFormFields: React.FC<LoginFormFieldsProps> = ({
  type,
  status,
  loginType,
  onTypeChange,
  onGetCaptcha,
}) => {
  const intl = useIntl();

  return (
    <>
      <Tabs
        activeKey={type}
        onChange={onTypeChange}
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
            onGetCaptcha={onGetCaptcha}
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
    </>
  );
};

export default LoginFormFields;
