import { LoadingOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { history, useIntl } from '@umijs/max';
import { Button, Card, Progress, Result, Steps, Tag } from 'antd';
import React, { useEffect, useState } from 'react';
import PageTitle from '../components/PageTitle';
import { useStyles } from '../style';

/** 演示节奏：每 160ms 前进 4%，约 4 秒走完，够看清阶段切换又不至于等太久 */
const TICK = 160;
const STEP = 4;

/** 审批中：进度轮询 + 阶段提示，走完后切成审批通过 */
const ResultProcessing: React.FC = () => {
  const intl = useIntl();
  const { styles } = useStyles();
  const [percent, setPercent] = useState(0);
  const done = percent >= 100;

  useEffect(() => {
    if (done) return;
    const timer = window.setInterval(() => {
      setPercent((prev) => Math.min(prev + STEP, 100));
    }, TICK);
    return () => window.clearInterval(timer);
  }, [done]);

  const current = percent < 35 ? 0 : percent < 75 ? 1 : 2;

  const t = (key: string, text: string) =>
    intl.formatMessage({ id: `pages.crm.${key}`, defaultMessage: text });

  return (
    <PageContainer
      className={styles.pageShell}
      title={
        <PageTitle
          title={t('result.pageTitle', '操作结果')}
          tag={
            <Tag color={done ? 'success' : 'processing'} variant="filled">
              {done
                ? t('result.tagSuccess', '已完成')
                : t('result.tagProcessing', '审批中')}
            </Tag>
          }
        />
      }
    >
      <div className={styles.page}>
        <Card variant="borderless" className={styles.resultCard}>
          <div className={styles.resultWrap}>
            <div className={styles.resultInner}>
              {done ? (
                <Result
                  status="success"
                  title={t('result.doneTitle', '审批通过')}
                  subTitle={t(
                    'result.doneDesc',
                    '商机已生效，可以进入详情页补充跟进记录或推进阶段。',
                  )}
                  extra={[
                    <Button
                      key="detail"
                      type="primary"
                      onClick={() =>
                        history.push('/crm/detail/basic?id=OP-2026-0412')
                      }
                    >
                      {t('result.viewDetail', '查看商机')}
                    </Button>,
                    <Button key="replay" onClick={() => setPercent(0)}>
                      {t('result.replay', '重新演示')}
                    </Button>,
                  ]}
                />
              ) : (
                <>
                  <Result
                    icon={<LoadingOutlined spin style={{ fontSize: 56 }} />}
                    title={t('result.processingTitle', '审批中')}
                    subTitle={t(
                      'result.processingDesc',
                      '已提交给销售主管，正在审核客户归属与金额，请不要关闭页面。',
                    )}
                  />
                  <div className={styles.phasePanel}>
                    <Progress percent={percent} status="active" />
                    <Steps
                      type="dot"
                      size="small"
                      current={current}
                      style={{ width: '100%' }}
                      items={[
                        { title: t('result.phase1', '提交审批') },
                        { title: t('result.phase2', '主管审核') },
                        { title: t('result.phase3', '归档生效') },
                      ]}
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        </Card>
      </div>
    </PageContainer>
  );
};

export default ResultProcessing;
