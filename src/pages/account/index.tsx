import { PageContainer } from '@ant-design/pro-components';
import { useIntl, useRequest } from '@umijs/max';
import { Card, Tabs } from 'antd';
import React from 'react';
import NotificationTab from './components/NotificationTab';
import ProfileTab from './components/ProfileTab';
import SecurityTab from './components/SecurityTab';
import { queryAccountOverview } from './service';

/** 个人中心：资料 / 安全 / 通知三个 tab 共用一份 overview 数据 */
const Account: React.FC = () => {
  const intl = useIntl();
  const { data, loading } = useRequest(queryAccountOverview, {
    formatResult: (res) => res,
  });
  const overview = data?.data;

  return (
    <PageContainer
      title={intl.formatMessage({
        id: 'pages.account.title',
        defaultMessage: '个人中心',
      })}
      content={intl.formatMessage({
        id: 'pages.account.desc',
        defaultMessage: '维护个人资料、账号安全与通知偏好，改动即时生效。',
      })}
      loading={loading}
    >
      {overview ? (
        <Card variant="borderless">
          <Tabs
            defaultActiveKey="profile"
            items={[
              {
                key: 'profile',
                label: intl.formatMessage({
                  id: 'pages.account.tab.profile',
                  defaultMessage: '个人资料',
                }),
                children: <ProfileTab profile={overview.profile} />,
              },
              {
                key: 'security',
                label: intl.formatMessage({
                  id: 'pages.account.tab.security',
                  defaultMessage: '安全设置',
                }),
                children: <SecurityTab devices={overview.devices} />,
              },
              {
                key: 'notify',
                label: intl.formatMessage({
                  id: 'pages.account.tab.notify',
                  defaultMessage: '通知偏好',
                }),
                children: <NotificationTab settings={overview.notifications} />,
              },
            ]}
          />
        </Card>
      ) : null}
    </PageContainer>
  );
};

export default Account;
