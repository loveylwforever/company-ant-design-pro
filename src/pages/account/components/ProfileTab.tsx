import { useIntl } from '@umijs/max';
import { App, Avatar, Button, Col, Form, Input, Row, Upload } from 'antd';
import React, { useState } from 'react';
import type { AccountProfile } from '../service';
import { updateProfile } from '../service';
import { useStyles } from '../style';

/** 个人资料：头像 + 基本信息，保存走一个接口 */
const ProfileTab: React.FC<{ profile: AccountProfile }> = ({ profile }) => {
  const intl = useIntl();
  const { styles } = useStyles();
  const { message } = App.useApp();
  const [form] = Form.useForm<AccountProfile>();
  const [avatarPreview, setAvatarPreview] = useState<string>();
  const avatar = avatarPreview ?? profile.avatar;
  const [saving, setSaving] = useState(false);

  const t = (id: string, text: string) =>
    intl.formatMessage({ id: `pages.account.${id}`, defaultMessage: text });

  const onSave = async () => {
    const values = await form.validateFields();
    setSaving(true);
    try {
      await updateProfile({ ...values, avatar });
      message.success(t('saved', '资料已保存'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className={styles.profileHead}>
        <div className={styles.avatarBlock}>
          <Avatar size={72} src={avatar}>
            {profile.nickname.slice(0, 1)}
          </Avatar>
          <Upload
            showUploadList={false}
            beforeUpload={(file) => {
              // 用 DataURL 做本地预览：不产生 blob 地址，也就没有回收问题
              const reader = new FileReader();
              reader.onload = () => setAvatarPreview(String(reader.result));
              reader.readAsDataURL(file);
              return false;
            }}
          >
            <Button size="small">{t('changeAvatar', '更换头像')}</Button>
          </Upload>
        </div>
        <div>
          <div className={styles.profileTitle}>{profile.nickname}</div>
          <div className={styles.profileMeta}>
            {profile.title} · {profile.department}
          </div>
          <div className={styles.profileMeta}>{profile.email}</div>
        </div>
      </div>

      <Form form={form} layout="vertical" initialValues={profile}>
        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Form.Item
              name="nickname"
              label={t('field.nickname', '昵称')}
              rules={[
                {
                  required: true,
                  message: t('field.nicknameRequired', '请填写昵称'),
                },
              ]}
            >
              <Input maxLength={20} />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              name="email"
              label={t('field.email', '邮箱')}
              rules={[
                {
                  type: 'email',
                  message: t('field.emailInvalid', '邮箱格式不正确'),
                },
              ]}
            >
              <Input maxLength={60} />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item name="phone" label={t('field.phone', '手机号')}>
              <Input maxLength={20} />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item name="title" label={t('field.title', '职位')}>
              <Input maxLength={30} />
            </Form.Item>
          </Col>
          <Col xs={24}>
            <Form.Item name="bio" label={t('field.bio', '个人简介')}>
              <Input.TextArea rows={3} maxLength={200} showCount />
            </Form.Item>
          </Col>
        </Row>
      </Form>

      <div className={styles.footerActions}>
        <Button type="primary" loading={saving} onClick={onSave}>
          {t('saveProfile', '保存资料')}
        </Button>
      </div>
    </div>
  );
};

export default ProfileTab;
