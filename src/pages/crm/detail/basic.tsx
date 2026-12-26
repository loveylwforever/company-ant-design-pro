import { PageContainer } from '@ant-design/pro-components';
import { history, useIntl, useSearchParams } from '@umijs/max';
import { App, Button, Card, Empty, Skeleton } from 'antd';
import React from 'react';
import LogTimeline from '../components/LogTimeline';
import {
  ContactInfo,
  CustomerInfo,
  OpportunityMetrics,
} from '../components/OpportunityInfo';
import PageTitle from '../components/PageTitle';
import { useOpportunity } from '../hooks';
import { useStyles } from '../style';
import { toStatus } from '../utils';

/** 基础详情：概览 + 客户与商机 + 联系人，一屏读完主要信息 */
const OpportunityDetail: React.FC = () => {
  const intl = useIntl();
  const { styles } = useStyles();
  const { message } = App.useApp();
  const [params] = useSearchParams();
  const { opportunity, loading } = useOpportunity(
    params.get('id') ?? undefined,
  );

  const t = (id: string, text: string) =>
    intl.formatMessage({ id: `pages.crm.${id}`, defaultMessage: text });

  const copyId = async () => {
    if (!opportunity) return;
    try {
      await navigator.clipboard.writeText(opportunity.id);
      message.success(t('detail.copied', '商机编号已复制'));
    } catch {
      message.warning(t('detail.copyFailed', '浏览器不允许读取剪贴板'));
    }
  };

  return (
    <PageContainer
      className={styles.pageShell}
      title={
        <PageTitle
          title={opportunity?.name ?? t('detail.title', '商机详情')}
          status={opportunity ? toStatus(opportunity.stage) : undefined}
        />
      }
      subTitle={opportunity?.id}
      loading={loading}
      extra={
        opportunity ? (
          <div className={styles.headerExtra}>
            <Button onClick={copyId}>{t('detail.copyId', '复制编号')}</Button>
            <Button
              type="primary"
              onClick={() => history.push('/crm/form/basic')}
            >
              {t('detail.edit', '编辑商机')}
            </Button>
          </div>
        ) : undefined
      }
    >
      <div className={styles.page}>
        {loading && !opportunity ? (
          <Card>
            <Skeleton active paragraph={{ rows: 8 }} />
          </Card>
        ) : opportunity ? (
          <>
            <Card variant="borderless" styles={{ body: { padding: 0 } }}>
              <OpportunityMetrics opportunity={opportunity} />
            </Card>
            <Card
              title={t('detail.customerSection', '客户与商机')}
              variant="borderless"
            >
              <CustomerInfo opportunity={opportunity} />
            </Card>
            <Card
              title={t('detail.contactSection', '联系人')}
              variant="borderless"
            >
              <ContactInfo contact={opportunity.contact} />
            </Card>
            <Card
              title={t('detail.recentSection', '最近跟进')}
              variant="borderless"
              extra={
                <Button
                  type="link"
                  size="small"
                  onClick={() =>
                    history.push(`/crm/detail/advanced?id=${opportunity.id}`)
                  }
                >
                  {t('detail.viewAll', '查看全部')}
                </Button>
              }
            >
              <LogTimeline logs={opportunity.logs} limit={3} />
            </Card>
          </>
        ) : (
          <Card>
            <Empty description={t('detail.empty', '没有找到这个商机')} />
          </Card>
        )}
      </div>
    </PageContainer>
  );
};

export default OpportunityDetail;
