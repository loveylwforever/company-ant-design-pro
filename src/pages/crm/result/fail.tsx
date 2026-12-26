import { PageContainer } from '@ant-design/pro-components';
import { history, useIntl } from '@umijs/max';
import { Alert, Button, Card, Result, Tag } from 'antd';
import React from 'react';
import PageTitle from '../components/PageTitle';
import { useStyles } from '../style';

/** 失败页：给出原因、建议和重试入口，避免用户只看到一句「失败」 */
const ResultFail: React.FC = () => {
  const intl = useIntl();
  const { styles } = useStyles();

  const t = (key: string, text: string) =>
    intl.formatMessage({ id: `pages.crm.${key}`, defaultMessage: text });

  return (
    <PageContainer
      className={styles.pageShell}
      title={
        <PageTitle
          title={t('result.pageTitle', '操作结果')}
          tag={
            <Tag color="error" variant="filled">
              {t('result.tagFail', '未通过')}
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
                status="error"
                title={t('result.failTitle', '商机提交失败')}
                subTitle={t(
                  'result.failDesc',
                  '客户已被其他销售报备，请确认归属后重新提交。',
                )}
                extra={[
                  <Button
                    key="retry"
                    type="primary"
                    onClick={() => history.push('/crm/form/basic')}
                  >
                    {t('result.retry', '重新提交')}
                  </Button>,
                  <Button key="home" onClick={() => history.push('/welcome')}>
                    {t('result.home', '返回工作台')}
                  </Button>,
                ]}
              />
              <div className={styles.resultMeta}>
                <Alert
                  type="error"
                  showIcon
                  title={t('result.failReason', '失败原因')}
                  description={t(
                    'result.failReasonDetail',
                    '客户「上海云启智能科技有限公司」已被同事曲丽丽在 3 天前报备，按规则同一客户 30 天内只能由一个销售跟进。',
                  )}
                />
                <Alert
                  type="warning"
                  showIcon
                  title={t('result.failAdvice', '可以这样处理')}
                  description={t(
                    'result.failAdviceDetail',
                    '联系曲丽丽确认是否可以协作跟进；若客户主动指定由你负责，请让主管在客户归属页做转移后再提交。',
                  )}
                  style={{ marginTop: 12 }}
                />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </PageContainer>
  );
};

export default ResultFail;
