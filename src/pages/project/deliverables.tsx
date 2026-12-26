import { PageContainer } from '@ant-design/pro-components';

import { useIntl } from '@umijs/max';
import { Button, Card, Input, Select, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import React, { useState } from 'react';
import DeliverableDrawer from './components/DeliverableDrawer';
import DictTag from './components/DictTag';
import { useDeliverables, useEnums } from './hooks';
import { useStyles } from './style';
import type { BizType, Deliverable } from './types';
import { bizTypeLabel, useProjectT } from './utils';

/** 交付物中心：跨项目、跨产品的统一台账，评审动作都收在抽屉里 */
const DeliverableCenter: React.FC = () => {
  const t = useProjectT();
  const intl = useIntl();
  const { styles } = useStyles();
  const { itemOf, optionsOf } = useEnums();
  const [keyword, setKeyword] = useState('');
  const [bizType, setBizType] = useState<BizType>();
  const [statusKey, setStatusKey] = useState<string>();
  const [selected, setSelected] = useState<Deliverable>();
  const bizOptions = (['project', 'product'] as BizType[]).map((value) => ({
    value,
    label: bizTypeLabel(value, intl.locale),
  }));

  const { deliverables, loading, refresh } = useDeliverables({
    keyword,
    bizType,
    statusKey,
  });

  const columns: ColumnsType<Deliverable> = [
    {
      title: t('deliverable.field.name', '交付物'),
      dataIndex: 'name',
      render: (_value, record) => (
        <div className={styles.tableName}>
          <span>{record.name}</span>
          <span className={styles.muted}>{record.code}</span>
        </div>
      ),
    },
    {
      title: t('deliverable.field.biz', '所属对象'),
      key: 'biz',
      width: 230,
      render: (_value, record) => (
        <div className={styles.tableName}>
          <span>
            {record.bizType === 'product'
              ? t('deliverable.biz.product', '产品')
              : t('deliverable.biz.project', '项目')}
            {' · '}
            {record.bizName ?? record.bizId}
          </span>
          {record.bizType === 'product' &&
          record.projectName &&
          record.projectName !== record.bizName ? (
            <span className={styles.muted}>{record.projectName}</span>
          ) : null}
        </div>
      ),
    },
    {
      title: t('deliverable.field.category', '类型'),
      dataIndex: 'categoryKey',
      width: 100,
      render: (value: string) => (
        <DictTag item={itemOf('deliverable.category', value)} />
      ),
    },
    {
      title: t('deliverable.field.status', '状态'),
      dataIndex: 'statusKey',
      width: 100,
      render: (value: string) => (
        <DictTag item={itemOf('deliverable.status', value)} />
      ),
    },
    {
      title: t('deliverable.field.version', '版本'),
      dataIndex: 'version',
      width: 90,
    },
    {
      title: t('deliverable.field.owner', '负责人'),
      dataIndex: 'owner',
      width: 100,
    },
    {
      title: t('deliverable.field.updatedAt', '更新时间'),
      dataIndex: 'updatedAt',
      width: 160,
    },
    {
      title: t('field.action', '操作'),
      key: 'action',
      width: 80,
      render: (_value, record) => (
        <Button
          type="link"
          className={styles.linkButton}
          onClick={() => setSelected(record)}
        >
          {t('common.view', '查看')}
        </Button>
      ),
    },
  ];

  return (
    <PageContainer
      className={styles.pageShell}
      title={t('deliverable.centerTitle', '交付物中心')}
      content={t(
        'deliverable.centerDesc',
        '项目、产品、需求、任务的交付物都在这里汇总；状态以评审结果为准。',
      )}
    >
      <div className={styles.page}>
        <Card variant="borderless">
          <div className={styles.filters}>
            <Input.Search
              allowClear
              className={styles.filterItem}
              placeholder={t(
                'deliverable.searchPlaceholder',
                '搜索交付物名称或编号',
              )}
              onSearch={(value) => setKeyword(value.trim())}
            />
            <Select
              allowClear
              className={styles.filterItem}
              placeholder={t('deliverable.field.biz', '所属对象')}
              options={bizOptions}
              value={bizType}
              onChange={setBizType}
            />
            <Select
              allowClear
              className={styles.filterItem}
              placeholder={t('deliverable.field.status', '状态')}
              options={optionsOf('deliverable.status')}
              value={statusKey}
              onChange={setStatusKey}
            />
          </div>
          <Table<Deliverable>
            rowKey="id"
            loading={loading}
            columns={columns}
            dataSource={deliverables}
            scroll={{ x: 1000 }}
            pagination={{
              pageSize: 10,
              showTotal: (total) =>
                t('common.total', '共 {total} 条', { total }),
            }}
          />
        </Card>
      </div>
      <DeliverableDrawer
        open={Boolean(selected)}
        deliverable={selected}
        onClose={() => setSelected(undefined)}
        onChanged={refresh}
      />
    </PageContainer>
  );
};

export default DeliverableCenter;
