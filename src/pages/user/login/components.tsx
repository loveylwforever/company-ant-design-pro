import {
  AlignCenterOutlined,
  AlignLeftOutlined,
  AlignRightOutlined,
  AlipayCircleOutlined,
  LayoutOutlined,
  TaobaoCircleOutlined,
  WeiboCircleOutlined,
} from '@ant-design/icons';
import { SelectLang, useIntl } from '@umijs/max';
import type { MenuProps } from 'antd';
import { Alert, Button, Dropdown } from 'antd';
import React from 'react';
import type { LoginLayout } from './style';
import { useStyles } from './style';

export const ActionIcons = () => {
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

export const Lang = () => {
  const { styles } = useStyles();

  return (
    <div className={styles.lang} data-lang>
      {SelectLang && <SelectLang />}
    </div>
  );
};

export const LayoutSwitch = ({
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

export const BrandPanel = () => {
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

export const LoginMessage: React.FC<{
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
