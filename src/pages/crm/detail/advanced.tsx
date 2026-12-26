import { PageContainer } from '@ant-design/pro-components';
import { history, useIntl, useSearchParams } from '@umijs/max';
import { Anchor, Button, Card, Empty, Skeleton } from 'antd';
import React from 'react';
import LogTimeline from '../components/LogTimeline';
import {
  ContactInfo,
  CustomerInfo,
  OpportunityMetrics,
  ProductsTable,
} from '../components/OpportunityInfo';
import PageTitle from '../components/PageTitle';
import { useOpportunity } from '../hooks';
import { useStyles } from '../style';
import { toStatus } from '../utils';

/** 完整视图：主内容 + 右侧锚点，适合字段多、需要跳转的商机 */
const OpportunityDetailAdvanced: React.FC = () => {
  const intl = useIntl();
  const { styles } = useStyles();
  const [params] = useSearchParams();
  const { opportunity, loading } = useOpportunity(
    params.get('id') ?? undefined,
  );

  const t = (id: string, text: string) =>
    intl.formatMessage({ id: `pages.crm.${id}`, defaultMessage: text });

  const anchorItems = [
    {
      key: 'customer',
      href: '#customer',
      title: t('detail.customerSection', '客户与商机'),
    },
    {
      key: 'products',
      href: '#products',
      title: t('detail.productsSection', '产品明细'),
    },
    {
      key: 'contact',
      href: '#contact',
      title: t('detail.contactSection', '联系人'),
    },
    { key: 'logs', href: '#logs', title: t('detail.logsSection', '跟进记录') },
  ];

  return (
    <PageContainer
      className={styles.pageShell}
      title={
        <PageTitle
          title={opportunity?.name ?? t('detail.advancedTitle', '商机详情')}
          status={opportunity ? toStatus(opportunity.stage) : undefined}
        />
      }
      subTitle={opportunity?.id}
      loading={loading}
      extra={
        opportunity ? (
          <Button
            type="primary"
            onClick={() => history.push('/crm/form/basic')}
          >
            {t('detail.edit', '编辑商机')}
          </Button>
        ) : undefined
      }
    >
      <div className={styles.page}>
        {loading && !opportunity ? (
          <Card>
            <Skeleton active paragraph={{ rows: 10 }} />
          </Card>
        ) : opportunity ? (
          <div className={styles.advanced}>
            <div className={styles.advancedMain}>
              <Card variant="borderless" styles={{ body: { padding: 0 } }}>
                <OpportunityMetrics opportunity={opportunity} />
              </Card>

              <Card
                id="customer"
                title={t('detail.customerSection', '客户与商机')}
                variant="borderless"
              >
                <CustomerInfo opportunity={opportunity} />
              </Card>

              <Card
                id="products"
                title={t('detail.productsSection', '产品明细')}
                variant="borderless"
              >
                <ProductsTable products={opportunity.products} />
              </Card>

              <Card
                id="contact"
                title={t('detail.contactSection', '联系人')}
                variant="borderless"
              >
                <ContactInfo contact={opportunity.contact} />
              </Card>

              <Card
                id="logs"
                title={t('detail.logsSection', '跟进记录')}
                variant="borderless"
              >
                <LogTimeline logs={opportunity.logs} />
              </Card>
            </div>

            <aside className={styles.anchorCol}>
              <Anchor offsetTop={88} items={anchorItems} affix={false} />
            </aside>
          </div>
        ) : (
          <Card>
            <Empty description={t('detail.empty', '没有找到这个商机')} />
          </Card>
        )}
      </div>
    </PageContainer>
  );
};

export default OpportunityDetailAdvanced;
