import { useIntl } from '@umijs/max';
import type { TableColumnsType } from 'antd';
import { App, Button, Col, Form, Input, Row, Switch, Table, Tag } from 'antd';
import React, { useState } from 'react';
import type { LoginDevice } from '../service';
import { changePassword, revokeDevice } from '../service';
import { useStyles } from '../style';

interface PasswordValues {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

/** 修改密码：两次输入一致用表单校验兜住 */
const PasswordForm: React.FC = () => {
  const intl = useIntl();
  const { styles } = useStyles();
  const { message } = App.useApp();
  const [form] = Form.useForm<PasswordValues>();
  const [saving, setSaving] = useState(false);

  const t = (id: string, text: string) =>
    intl.formatMessage({ id: `pages.account.${id}`, defaultMessage: text });

  const onSubmit = async () => {
    const values = await form.validateFields();
    setSaving(true);
    try {
      await changePassword({
        oldPassword: values.oldPassword,
        newPassword: values.newPassword,
      });
      message.success(t('passwordUpdated', '密码已更新'));
      form.resetFields();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Form form={form} layout="vertical">
      <Row gutter={16}>
        <Col xs={24} md={8}>
          <Form.Item
            name="oldPassword"
            label={t('field.oldPassword', '当前密码')}
            rules={[
              {
                required: true,
                message: t('field.oldPasswordRequired', '请输入当前密码'),
              },
            ]}
          >
            <Input.Password autoComplete="current-password" />
          </Form.Item>
        </Col>
        <Col xs={24} md={8}>
          <Form.Item
            name="newPassword"
            label={t('field.newPassword', '新密码')}
            rules={[
              {
                required: true,
                message: t('field.newPasswordRequired', '请输入新密码'),
              },
              { min: 8, message: t('field.passwordMin', '至少 8 位字符') },
            ]}
          >
            <Input.Password autoComplete="new-password" />
          </Form.Item>
        </Col>
        <Col xs={24} md={8}>
          <Form.Item
            name="confirmPassword"
            label={t('field.confirmPassword', '确认新密码')}
            dependencies={['newPassword']}
            rules={[
              {
                required: true,
                message: t('field.confirmRequired', '请再次输入新密码'),
              },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('newPassword') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(
                    new Error(
                      t('field.confirmMismatch', '两次输入的密码不一致'),
                    ),
                  );
                },
              }),
            ]}
          >
            <Input.Password autoComplete="new-password" />
          </Form.Item>
        </Col>
      </Row>
      <div className={styles.footerActions}>
        <Button type="primary" loading={saving} onClick={onSubmit}>
          {t('updatePassword', '更新密码')}
        </Button>
      </div>
    </Form>
  );
};

/** 登录设备 + 两步验证 */
const SecurityTab: React.FC<{ devices: LoginDevice[] }> = ({ devices }) => {
  const intl = useIntl();
  const { styles } = useStyles();
  const { message, modal } = App.useApp();
  const [twoFactor, setTwoFactor] = useState(true);

  const t = (id: string, text: string) =>
    intl.formatMessage({ id: `pages.account.${id}`, defaultMessage: text });

  const revoke = (device: LoginDevice) => {
    modal.confirm({
      title: t('revokeTitle', '退出该设备？'),
      content: `${device.name} · ${device.location}`,
      okText: t('revokeOk', '退出登录'),
      cancelText: t('revokeCancel', '取消'),
      onOk: async () => {
        await revokeDevice(device.id);
        message.success(t('revoked', '已退出该设备'));
      },
    });
  };

  const columns: TableColumnsType<LoginDevice> = [
    {
      title: t('device.name', '设备'),
      key: 'name',
      render: (_, device) => (
        <div className={styles.deviceName}>
          <span>{device.name}</span>
          {device.current ? (
            <Tag color="processing" variant="filled">
              {t('device.current', '当前设备')}
            </Tag>
          ) : null}
          <div className={styles.settingDesc}>{device.os}</div>
        </div>
      ),
    },
    { title: t('device.location', '位置'), dataIndex: 'location', width: 100 },
    { title: t('device.ip', 'IP'), dataIndex: 'ip', width: 140 },
    {
      title: t('device.lastActive', '最近活跃'),
      dataIndex: 'lastActive',
      width: 160,
    },
    {
      title: t('device.action', '操作'),
      key: 'action',
      width: 110,
      render: (_, device) => (
        <Button
          type="link"
          size="small"
          disabled={device.current}
          onClick={() => revoke(device)}
        >
          {t('device.revoke', '退出登录')}
        </Button>
      ),
    },
  ];

  return (
    <div>
      <section className={styles.section}>
        <div className={styles.sectionTitle}>
          {t('changePassword', '修改密码')}
        </div>
        <PasswordForm />
      </section>

      <section className={styles.section}>
        <div className={styles.sectionTitle}>{t('twoFactor', '两步验证')}</div>
        <div className={styles.settingRow}>
          <div className={styles.settingText}>
            <div>{t('twoFactorTitle', '登录时校验动态验证码')}</div>
            <div className={styles.settingDesc}>
              {t(
                'twoFactorDesc',
                '开启后在新设备登录需要输入手机验证码，建议常开。',
              )}
            </div>
          </div>
          <Switch
            checked={twoFactor}
            onChange={(checked) => {
              setTwoFactor(checked);
              message.success(
                checked
                  ? t('twoFactorOn', '已开启两步验证')
                  : t('twoFactorOff', '已关闭两步验证'),
              );
            }}
          />
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionTitle}>{t('devices', '登录设备')}</div>
        <Table<LoginDevice>
          rowKey="id"
          size="small"
          columns={columns}
          dataSource={devices}
          pagination={false}
          scroll={{ x: 760 }}
        />
      </section>
    </div>
  );
};

export default SecurityTab;
