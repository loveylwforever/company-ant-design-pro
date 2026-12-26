import { UploadOutlined } from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import type { UploadFile } from 'antd';
import {
  Col,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Row,
  Select,
  Upload,
} from 'antd';
import React from 'react';
import { useStyles } from '../style';
import type { OpportunityStage } from '../types';

const INDUSTRIES = [
  '智能制造',
  '医药制造',
  '连锁零售',
  '互联网服务',
  '金融',
].map((value) => ({ label: value, value }));

const SOURCES = ['官网咨询', '客户转介绍', '市场活动', '老客户续约'].map(
  (value) => ({ label: value, value }),
);

const STAGES: { label: string; value: OpportunityStage }[] = [
  { label: '初步沟通', value: 'initial' },
  { label: '方案报价', value: 'proposal' },
  { label: '商务谈判', value: 'negotiation' },
];

/** 商机模块内统一的文案读取方式 */
export const useCrmT = () => {
  const intl = useIntl();
  return (id: string, text: string, values?: Record<string, string | number>) =>
    intl.formatMessage({ id: `pages.crm.${id}`, defaultMessage: text }, values);
};

/** 表单分区：标题 + 一句说明 + 字段区 */
export const FormSection: React.FC<{
  title: string;
  desc: string;
  children: React.ReactNode;
}> = ({ title, desc, children }) => {
  const { styles } = useStyles();
  return (
    <section className={styles.section}>
      <div className={styles.sectionHead}>
        <span className={styles.sectionTitle}>{title}</span>
        <span className={styles.sectionDesc}>{desc}</span>
      </div>
      {children}
    </section>
  );
};

/** 客户信息字段：客户主体与对接人 */
export const CustomerFields: React.FC<{ withSource?: boolean }> = ({
  withSource,
}) => {
  const t = useCrmT();
  return (
    <Row gutter={24}>
      <Col xs={24} md={12}>
        <Form.Item
          name="customer"
          label={t('field.customer', '客户名称')}
          rules={[
            {
              required: true,
              message: t('form.customerRequired', '请填写客户名称'),
            },
          ]}
        >
          <Input
            maxLength={60}
            placeholder={t(
              'form.customerPlaceholder',
              '例如：上海云启智能科技有限公司',
            )}
          />
        </Form.Item>
      </Col>
      <Col xs={24} md={12}>
        <Form.Item
          name="industry"
          label={t('field.industry', '所属行业')}
          rules={[
            {
              required: true,
              message: t('form.industryRequired', '请选择所属行业'),
            },
          ]}
        >
          <Select
            options={INDUSTRIES}
            placeholder={t('form.industryPlaceholder', '请选择')}
          />
        </Form.Item>
      </Col>
      {withSource ? (
        <Col xs={24} md={12}>
          <Form.Item
            name="source"
            label={t('field.source', '客户来源')}
            rules={[
              {
                required: true,
                message: t('form.sourceRequired', '请选择客户来源'),
              },
            ]}
          >
            <Select
              options={SOURCES}
              placeholder={t('form.sourcePlaceholder', '请选择')}
            />
          </Form.Item>
        </Col>
      ) : null}
      <Col xs={24} md={12}>
        <Form.Item
          name="contactName"
          label={t('field.contactName', '联系人')}
          rules={[
            {
              required: true,
              message: t('form.contactRequired', '请填写联系人'),
            },
          ]}
        >
          <Input maxLength={20} />
        </Form.Item>
      </Col>
      <Col xs={24} md={12}>
        <Form.Item
          name="phone"
          label={t('field.phone', '联系电话')}
          rules={[
            {
              required: true,
              message: t('form.phoneRequired', '请填写联系电话'),
            },
            {
              pattern: /^1[3-9]\d{9}$/,
              message: t('form.phoneInvalid', '手机号格式不正确'),
            },
          ]}
        >
          <Input maxLength={11} placeholder="13800000000" />
        </Form.Item>
      </Col>
    </Row>
  );
};

/** 商机信息字段：金额、阶段与时间预期 */
export const OpportunityFields: React.FC<{
  withProbability?: boolean;
  withRemark?: boolean;
}> = ({ withProbability = true, withRemark }) => {
  const t = useCrmT();
  return (
    <Row gutter={24}>
      <Col xs={24} md={12}>
        <Form.Item
          name="name"
          label={t('field.name', '商机名称')}
          rules={[
            {
              required: true,
              message: t('form.nameRequired', '请填写商机名称'),
            },
          ]}
        >
          <Input
            maxLength={40}
            placeholder={t('form.namePlaceholder', '例如：数据中台年度采购')}
          />
        </Form.Item>
      </Col>
      <Col xs={24} md={12}>
        <Form.Item name="stage" label={t('field.stage', '商机阶段')}>
          <Select options={STAGES} />
        </Form.Item>
      </Col>
      <Col xs={24} md={12}>
        <Form.Item
          name="amount"
          label={t('field.amount', '预计金额')}
          rules={[
            {
              required: true,
              message: t('form.amountRequired', '请填写预计金额'),
            },
          ]}
        >
          <InputNumber
            min={0}
            step={10000}
            prefix="¥"
            placeholder="0"
            style={{ width: '100%' }}
          />
        </Form.Item>
      </Col>
      {withProbability ? (
        <Col xs={24} md={12}>
          <Form.Item name="probability" label={t('field.probability', '赢率')}>
            <InputNumber
              min={0}
              max={100}
              step={5}
              suffix="%"
              style={{ width: '100%' }}
            />
          </Form.Item>
        </Col>
      ) : null}
      <Col xs={24} md={12}>
        <Form.Item
          name="expectedCloseDate"
          label={t('field.expectedCloseDate', '预计成交日期')}
          rules={[
            {
              required: true,
              message: t('form.expectedRequired', '请选择预计成交日期'),
            },
          ]}
        >
          <DatePicker
            style={{ width: '100%' }}
            placeholder={t('form.datePlaceholder', '请选择日期')}
          />
        </Form.Item>
      </Col>
      {withRemark ? (
        <Col span={24}>
          <Form.Item
            name="remark"
            label={t('field.remark', '需求说明')}
            extra={t(
              'form.remarkHint',
              '写清采购范围、决策链和关键时间点，便于主管判断',
            )}
          >
            <Input.TextArea
              rows={3}
              maxLength={400}
              showCount
              placeholder={t(
                'form.remarkPlaceholder',
                '例如：客户计划 Q1 完成选型，本期包含平台与实施服务',
              )}
            />
          </Form.Item>
        </Col>
      ) : null}
    </Row>
  );
};

/** 补充信息字段：需求说明 + 方案附件 */
export const ExtraFields: React.FC = () => {
  const t = useCrmT();
  const { styles } = useStyles();
  return (
    <Row gutter={24}>
      <Col span={24}>
        <Form.Item
          name="remark"
          label={t('field.remark', '需求说明')}
          extra={t(
            'form.remarkHint',
            '写清采购范围、决策链和关键时间点，便于主管判断',
          )}
        >
          <Input.TextArea
            rows={3}
            maxLength={400}
            showCount
            placeholder={t(
              'form.remarkPlaceholder',
              '例如：客户计划 Q1 完成选型，本期包含平台与实施服务',
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item
          name="attachments"
          label={t('field.attachments', '方案 / 合同')}
          valuePropName="fileList"
          getValueFromEvent={(event: { fileList: UploadFile[] }) =>
            event.fileList
          }
          extra={t('form.attachmentHint', '仅作界面演示，文件不会真正上传')}
        >
          <Upload.Dragger
            className={styles.dragger}
            beforeUpload={() => false}
            maxCount={3}
          >
            <p className="ant-upload-text">
              <UploadOutlined />{' '}
              {t('form.uploadText', '点击或拖拽文件到此处上传')}
            </p>
            <p className="ant-upload-hint">
              {t(
                'form.uploadHint',
                '支持 PDF、Word、Excel，单个文件不超过 10MB',
              )}
            </p>
          </Upload.Dragger>
        </Form.Item>
      </Col>
    </Row>
  );
};
