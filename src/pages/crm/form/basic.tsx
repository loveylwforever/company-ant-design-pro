import { PageContainer } from '@ant-design/pro-components';
import { history, useIntl } from '@umijs/max';
import type { UploadFile } from 'antd';
import { App, Button, Card, Form } from 'antd';
import type { Dayjs } from 'dayjs';
import React, { useState } from 'react';
import { useBeforeUnload } from '../hooks';
import { saveBasicDraft, submitBasicForm } from '../service';
import { useStyles } from '../style';
import type { BasicFormValues } from '../types';
import {
  CustomerFields,
  ExtraFields,
  FormSection,
  OpportunityFields,
} from './fields';

type FormValues = Omit<BasicFormValues, 'expectedCloseDate' | 'attachments'> & {
  expectedCloseDate?: Dayjs;
  attachments?: UploadFile[];
};

/** 单页表单：分区字段 + 卡片内操作条，提交后进入结果页 */
const OpportunityForm: React.FC = () => {
  const intl = useIntl();
  const { styles } = useStyles();
  const { message, modal } = App.useApp();
  const [form] = Form.useForm<FormValues>();
  const [dirty, setDirty] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [savingDraft, setSavingDraft] = useState(false);
  useBeforeUnload(dirty);

  const t = (id: string, text: string) =>
    intl.formatMessage({ id: `pages.crm.${id}`, defaultMessage: text });

  const leave = () => {
    if (!dirty) {
      history.push('/crm/detail/basic');
      return;
    }
    modal.confirm({
      title: t('form.leaveTitle', '放弃未保存的内容？'),
      content: t('form.leaveContent', '离开后本次填写的信息不会保留。'),
      okText: t('form.leaveOk', '放弃并离开'),
      cancelText: t('form.leaveCancel', '继续填写'),
      onOk: () => history.push('/crm/detail/basic'),
    });
  };

  const toPayload = (values: FormValues): BasicFormValues => ({
    ...values,
    expectedCloseDate: values.expectedCloseDate?.format('YYYY-MM-DD') ?? '',
    attachments: values.attachments?.map((file) => file.name) ?? [],
  });

  const onDraft = async () => {
    setSavingDraft(true);
    try {
      await saveBasicDraft(toPayload(form.getFieldsValue(true)));
      setDirty(false);
      message.success(t('form.draftSaved', '草稿已保存'));
    } finally {
      setSavingDraft(false);
    }
  };

  const onSubmit = async () => {
    const values = await form.validateFields();
    setSubmitting(true);
    try {
      const result = await submitBasicForm(toPayload(values));
      setDirty(false);
      message.success(t('form.submitSuccess', '商机已提交'));
      history.push(`/crm/result/success?id=${result.data.id}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageContainer
      className={styles.pageShell}
      title={t('form.title', '新建商机')}
      content={t(
        'form.desc',
        '填写客户与商机信息，提交后进入销售主管审批，审批通过即可继续跟进。',
      )}
    >
      <div className={styles.page}>
        <Card variant="borderless" styles={{ body: { padding: 0 } }}>
          <Form<FormValues>
            form={form}
            layout="vertical"
            initialValues={{ stage: 'initial', probability: 50 }}
            onValuesChange={() => setDirty(true)}
          >
            <div className={styles.formBody}>
              <FormSection
                title={t('form.sectionCustomer', '客户信息')}
                desc={t('form.sectionCustomerDesc', '客户主体与对接人')}
              >
                <CustomerFields withSource />
              </FormSection>

              <FormSection
                title={t('form.sectionOpportunity', '商机信息')}
                desc={t('form.sectionOpportunityDesc', '金额、阶段与时间预期')}
              >
                <OpportunityFields />
              </FormSection>

              <FormSection
                title={t('form.sectionExtra', '补充信息')}
                desc={t('form.sectionExtraDesc', '需求背景与相关材料')}
              >
                <ExtraFields />
              </FormSection>
            </div>

            <div className={styles.formFooter}>
              <span className={styles.footerHint}>
                {dirty
                  ? t('form.dirtyHint', '有未保存的修改')
                  : t(
                      'form.footerHint',
                      '提交后进入审批，审批期间仍可补充跟进记录',
                    )}
              </span>
              <div className={styles.footerActions}>
                <Button onClick={leave}>{t('form.cancel', '取消')}</Button>
                <Button loading={savingDraft} onClick={onDraft}>
                  {t('form.saveDraft', '存草稿')}
                </Button>
                <Button type="primary" loading={submitting} onClick={onSubmit}>
                  {t('form.submit', '提交')}
                </Button>
              </div>
            </div>
          </Form>
        </Card>
      </div>
    </PageContainer>
  );
};

export default OpportunityForm;
