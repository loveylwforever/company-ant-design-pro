import { useIntl } from '@umijs/max';
import type { DescriptionsProps, TableColumnsType } from 'antd';
import { Descriptions, Table } from 'antd';
import React from 'react';
import { useStyles } from '../style';
import type { CrmContact, CrmProduct, Opportunity } from '../types';
import { formatMoney, formatPercent, STAGE_TEXT } from '../utils';

/** 概览指标：详情页第一屏先给四个关键数字，标题区不用再堆字段 */
export const OpportunityMetrics: React.FC<{ opportunity: Opportunity }> = ({
  opportunity,
}) => {
  const intl = useIntl();
  const { styles } = useStyles();
  const t = (id: string, text: string) =>
    intl.formatMessage({ id: `pages.crm.${id}`, defaultMessage: text });

  return (
    <div className={styles.metrics}>
      <div>
        <div className={styles.metricLabel}>
          {t('field.amount', '预计金额')}
        </div>
        <div className={styles.metricValue}>
          {formatMoney(opportunity.amount)}
        </div>
        <div className={styles.metricMeta}>
          {t('detail.amountMeta', '含产品、实施与服务')}
        </div>
      </div>
      <div>
        <div className={styles.metricLabel}>
          {t('field.probability', '赢率')}
        </div>
        <div className={styles.metricValue}>
          {formatPercent(opportunity.probability)}
        </div>
        <div className={styles.metricMeta}>
          {t('detail.stageMeta', '当前阶段')} ·{' '}
          {t(`stage.${opportunity.stage}`, STAGE_TEXT[opportunity.stage])}
        </div>
      </div>
      <div>
        <div className={styles.metricLabel}>
          {t('field.expectedCloseDate', '预计成交')}
        </div>
        <div className={styles.metricValue}>
          {opportunity.expectedCloseDate}
        </div>
        <div className={styles.metricMeta}>
          {t('detail.closeMeta', '按当前阶段测算')}
        </div>
      </div>
      <div>
        <div className={styles.metricLabel}>{t('field.owner', '负责人')}</div>
        <div className={styles.metricValue}>{opportunity.owner}</div>
        <div className={styles.metricMeta}>{opportunity.team}</div>
      </div>
    </div>
  );
};

/** 客户与商机：一条商机的静态信息，基础 / 高级详情共用 */
export const CustomerInfo: React.FC<{ opportunity: Opportunity }> = ({
  opportunity,
}) => {
  const intl = useIntl();
  const t = (id: string, text: string) =>
    intl.formatMessage({ id: `pages.crm.${id}`, defaultMessage: text });

  const items: DescriptionsProps['items'] = [
    {
      key: 'customer',
      label: t('field.customer', '客户名称'),
      children: opportunity.customer,
    },
    {
      key: 'industry',
      label: t('field.industry', '所属行业'),
      children: opportunity.industry,
    },
    {
      key: 'source',
      label: t('field.source', '客户来源'),
      children: opportunity.source,
    },
    {
      key: 'stage',
      label: t('field.stage', '商机阶段'),
      children: t(`stage.${opportunity.stage}`, STAGE_TEXT[opportunity.stage]),
    },
    {
      key: 'owner',
      label: t('field.owner', '负责人'),
      children: opportunity.owner,
    },
    {
      key: 'team',
      label: t('field.team', '归属团队'),
      children: opportunity.team,
    },
    {
      key: 'createdAt',
      label: t('field.createdAt', '创建时间'),
      children: opportunity.createdAt,
    },
    {
      key: 'updatedAt',
      label: t('field.updatedAt', '更新时间'),
      children: opportunity.updatedAt,
    },
    {
      key: 'remark',
      label: t('field.remark', '需求说明'),
      span: 'filled',
      children: opportunity.remark,
    },
  ];

  return (
    <Descriptions
      column={{ xs: 1, md: 2 }}
      items={items}
      styles={{ label: { width: 88 } }}
    />
  );
};

/** 联系人：CRM 场景下和商机分开一块，避免和客户字段混在一起 */
export const ContactInfo: React.FC<{ contact: CrmContact }> = ({ contact }) => {
  const intl = useIntl();
  const t = (id: string, text: string) =>
    intl.formatMessage({ id: `pages.crm.${id}`, defaultMessage: text });

  const items: DescriptionsProps['items'] = [
    {
      key: 'name',
      label: t('field.contactName', '联系人'),
      children: contact.name,
    },
    {
      key: 'title',
      label: t('field.contactTitle', '职位'),
      children: contact.title,
    },
    {
      key: 'phone',
      label: t('field.phone', '联系电话'),
      children: contact.phone,
    },
    {
      key: 'email',
      label: t('field.email', '邮箱'),
      children: contact.email,
    },
    {
      key: 'address',
      label: t('field.address', '地址'),
      span: 'filled',
      children: contact.address,
    },
  ];

  return (
    <Descriptions
      column={{ xs: 1, md: 2 }}
      items={items}
      styles={{ label: { width: 88 } }}
    />
  );
};

/** 产品明细：金额列右对齐 + 底部合计，读数字时不用自己心算 */
export const ProductsTable: React.FC<{ products: CrmProduct[] }> = ({
  products,
}) => {
  const intl = useIntl();
  const { styles } = useStyles();
  const t = (id: string, text: string) =>
    intl.formatMessage({ id: `pages.crm.${id}`, defaultMessage: text });

  const total = products.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0,
  );

  const columns: TableColumnsType<CrmProduct> = [
    {
      title: t('field.productName', '产品 / 服务'),
      dataIndex: 'name',
      ellipsis: true,
    },
    {
      title: t('field.productSpec', '规格'),
      dataIndex: 'spec',
      width: 180,
      ellipsis: true,
    },
    {
      title: t('field.quantity', '数量'),
      dataIndex: 'quantity',
      width: 96,
      align: 'right',
    },
    {
      title: t('field.unitPrice', '单价'),
      dataIndex: 'unitPrice',
      width: 128,
      align: 'right',
      render: (value: number) => (
        <span className={styles.money}>{formatMoney(value)}</span>
      ),
    },
    {
      title: t('field.subtotal', '小计'),
      key: 'subtotal',
      width: 140,
      align: 'right',
      render: (_, record) => (
        <span className={styles.money}>
          {formatMoney(record.quantity * record.unitPrice)}
        </span>
      ),
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={products}
      pagination={false}
      size="middle"
      scroll={{ x: 640 }}
      summary={() => (
        <Table.Summary.Row>
          <Table.Summary.Cell index={0} colSpan={4}>
            {t('detail.productsTotal', '合计')}
          </Table.Summary.Cell>
          <Table.Summary.Cell index={1} align="right">
            <span className={styles.money}>{formatMoney(total)}</span>
          </Table.Summary.Cell>
        </Table.Summary.Row>
      )}
    />
  );
};
