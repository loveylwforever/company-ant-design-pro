import { PageContainer } from '@ant-design/pro-components';
import { history, useIntl, useSearchParams } from '@umijs/max';
import type { DescriptionsProps } from 'antd';
import { Button, Card, Descriptions, Result, Tag } from 'antd';
import React from 'react';
import PageTitle from '../components/PageTitle';
import { useOpportunity } from '../hooks';
import { useStyles } from '../style';
import { formatMoney } from '../utils';

/** 成功页：提交类操作的标准落点，「查看商机」带着新编号跳详情 */
const ResultSuccess: React.FC = () => {
  const intl = useIntl();
  const { styles } = useStyles();
  const [params] = useSearchParams();
  const id = params.get('id') ?? 'OP-2026-0412';
  const { opportunity } = useOpportunity(id);

  const t = (key: string, text: string) =>
    intl.formatMessage({ id: `pages.crm.${key}`, defaultMessage: text });

  const items: DescriptionsProps['items'] = [
    { key: 'id', label: t('field.id', '商机编号'), children: id },
    {
      key: 'customer',
      label: t('field.customer', '客户名称'),
      children: opportunity?.customer ?? '-',
    },
    {
      key: 'owner',
      label: t('field.owner', '负责人'),
      children: opportunity?.owner ?? '-',
    },
    {
      key: 'amount',
      label: t('field.amount', '预计金额'),
      children: opportunity ? formatMoney(opportunity.amount) : '-',
    },
  ];

  return (
    <PageContainer
      className={styles.pageShell}
      title={
        <PageTitle
          title={t('result.pageTitle', '操作结果')}
          tag={
            <Tag color="success" variant="filled">
              {t('result.tagSuccess', '已完成')}
            </Tag>
          }
        />
      }
    >
      <div className={styles.page}>
        <Card variant="borderless" className={styles.resultCard}>
          <div className={styles.resultWrap}>
            <div className={styles.resultInner}>
              <Result
                status="success"
                title={t('result.successTitle', '商机已提交')}
                subTitle={t(
                  'result.successDesc',
                  '已进入销售主管审批，审批通过后可在商机详情继续补充跟进记录。',
                )}
                extra={[
                  <Button
                    key="detail"
                    type="primary"
                    onClick={() => history.push(`/crm/detail/basic?id=${id}`)}
                  >
                    {t('result.viewDetail', '查看商机')}
                  </Button>,
                  <Button
                    key="again"
                    onClick={() => history.push('/crm/form/basic')}
                  >
                    {t('result.again', '再建一个')}
                  </Button>,
                  <Button key="home" onClick={() => history.push('/welcome')}>
                    {t('result.home', '返回工作台')}
                  </Button>,
                ]}
              />
              <div className={styles.resultMeta}>
                <Descriptions
                  column={{ xs: 1, sm: 2 }}
                  size="small"
                  items={items}
                  styles={{ label: { width: 76 } }}
                />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </PageContainer>
  );
};

export default ResultSuccess;
