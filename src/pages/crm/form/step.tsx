import { PageContainer } from '@ant-design/pro-components';
import { history, useIntl } from '@umijs/max';
import type { DescriptionsProps } from 'antd';
import { Alert, App, Button, Card, Descriptions, Form, Steps } from 'antd';
import type { Dayjs } from 'dayjs';
import React, { useState } from 'react';
import { submitStepForm } from '../service';
import { useStyles } from '../style';
import type { StepFormValues } from '../types';
import { formatMoney, STAGE_TEXT } from '../utils';
import { CustomerFields, OpportunityFields } from './fields';

type StepValues = Omit<StepFormValues, 'expectedCloseDate'> & {
  expectedCloseDate?: Dayjs;
};

/** 每一步只校验自己的字段，跳步时不会被后面的空字段卡住 */
const STEP_FIELDS: (keyof StepValues)[][] = [
  ['customer', 'industry', 'contactName', 'phone'],
  ['name', 'stage', 'amount', 'expectedCloseDate'],
];

const ConfirmPanel: React.FC<{ values?: StepValues }> = ({ values }) => {
  const intl = useIntl();
  const t = (id: string, text: string) =>
    intl.formatMessage({ id: `pages.crm.${id}`, defaultMessage: text });

  const items: DescriptionsProps['items'] = [
    {
      key: 'customer',
      label: t('field.customer', '客户名称'),
      children: values?.customer,
    },
    {
      key: 'industry',
      label: t('field.industry', '所属行业'),
      children: values?.industry,
    },
    {
      key: 'contactName',
      label: t('field.contactName', '联系人'),
      children: values?.contactName,
    },
    {
      key: 'phone',
      label: t('field.phone', '联系电话'),
      children: values?.phone,
    },
    {
      key: 'name',
      label: t('field.name', '商机名称'),
      children: values?.name,
    },
    {
      key: 'stage',
      label: t('field.stage', '商机阶段'),
      children: values?.stage
        ? t(`stage.${values.stage}`, STAGE_TEXT[values.stage])
        : '-',
    },
    {
      key: 'amount',
      label: t('field.amount', '预计金额'),
      children: values?.amount ? formatMoney(values.amount) : '-',
    },
    {
      key: 'expectedCloseDate',
      label: t('field.expectedCloseDate', '预计成交日期'),
      children: values?.expectedCloseDate?.format('YYYY-MM-DD') ?? '-',
    },
    {
      key: 'remark',
      label: t('field.remark', '需求说明'),
      span: 'filled',
      children: values?.remark || '-',
    },
  ];

  return (
    <Descriptions
      column={{ xs: 1, md: 2 }}
      items={items}
      styles={{ label: { width: 112 } }}
    />
  );
};

/** 分步表单：三步走，最后一步只读确认，提交后进入结果页 */
const OpportunityStepForm: React.FC = () => {
  const intl = useIntl();
  const { styles } = useStyles();
  const { message } = App.useApp();
  const [form] = Form.useForm<StepValues>();
  const [step, setStep] = useState(0);
  const [snapshot, setSnapshot] = useState<StepValues>();
  const [submitting, setSubmitting] = useState(false);

  const t = (
    id: string,
    text: string,
    values?: Record<string, string | number>,
  ) =>
    intl.formatMessage({ id: `pages.crm.${id}`, defaultMessage: text }, values);

  const onNext = async () => {
    await form.validateFields(STEP_FIELDS[step]);
    if (step === 1) setSnapshot(form.getFieldsValue(true));
    setStep(step + 1);
  };

  const onSubmit = async () => {
    const values = form.getFieldsValue(true);
    setSubmitting(true);
    try {
      const result = await submitStepForm({
        ...values,
        expectedCloseDate: values.expectedCloseDate?.format('YYYY-MM-DD') ?? '',
      });
      message.success(t('form.submitSuccess', '商机已提交'));
      history.push(`/crm/result/success?id=${result.data.id}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageContainer
      className={styles.pageShell}
      title={t('form.stepTitle', '分步新建商机')}
      content={t(
        'form.stepDesc',
        '客户信息、商机信息分两步填写，最后一步确认后提交审批，适合字段较多时使用。',
      )}
    >
      <div className={styles.page}>
        <Card variant="borderless">
          <div className={styles.stepLayout}>
            <aside className={styles.stepSide}>
              <Steps
                orientation="vertical"
                current={step}
                items={[
                  {
                    title: t('form.stepCustomer', '客户信息'),
                    content: t('form.stepCustomerDesc', '客户主体与对接人'),
                  },
                  {
                    title: t('form.stepOpportunity', '商机信息'),
                    content: t(
                      'form.stepOpportunityDesc',
                      '金额、阶段与时间预期',
                    ),
                  },
                  {
                    title: t('form.stepConfirm', '确认提交'),
                    content: t('form.stepConfirmDesc', '核对信息并提交审批'),
                  },
                ]}
              />
            </aside>

            <div className={styles.stepMain}>
              <Form<StepValues>
                form={form}
                layout="vertical"
                initialValues={{ stage: 'initial' }}
              >
                <div className={styles.formBody}>
                  <div style={{ display: step === 0 ? 'block' : 'none' }}>
                    <CustomerFields />
                  </div>

                  <div style={{ display: step === 1 ? 'block' : 'none' }}>
                    <OpportunityFields withProbability={false} withRemark />
                  </div>

                  {step === 2 ? (
                    <div className={styles.reviewCard}>
                      <ConfirmPanel values={snapshot} />
                    </div>
                  ) : null}

                  <Alert
                    type="info"
                    showIcon
                    className={styles.stepTip}
                    title={t(
                      [
                        'form.tipCustomer',
                        'form.tipOpportunity',
                        'form.tipConfirm',
                      ][step],
                      [
                        '报备规则：同一客户 30 天内仅可由一名销售报备，提交前请确认客户归属。',
                        '预计金额与赢率会用于销售预测，请按当前评估填写；成交日期会影响跟进提醒。',
                        '提交后进入主管审批，审批期间仍可在商机详情补充跟进记录。',
                      ][step],
                    )}
                  />
                </div>

                <div className={styles.formFooter}>
                  <span className={styles.footerHint}>
                    {t('form.stepProgress', '第 {current} / 3 步', {
                      current: step + 1,
                    })}
                  </span>
                  <div className={styles.footerActions}>
                    <Button
                      disabled={step === 0}
                      onClick={() => setStep(step - 1)}
                    >
                      {t('form.prev', '上一步')}
                    </Button>
                    {step < 2 ? (
                      <Button type="primary" onClick={onNext}>
                        {t('form.next', '下一步')}
                      </Button>
                    ) : (
                      <Button
                        type="primary"
                        loading={submitting}
                        onClick={onSubmit}
                      >
                        {t('form.submit', '提交')}
                      </Button>
                    )}
                  </div>
                </div>
              </Form>
            </div>
          </div>
        </Card>
      </div>
    </PageContainer>
  );
};

export default OpportunityStepForm;
