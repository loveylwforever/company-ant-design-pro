import { PageContainer } from '@ant-design/pro-components';
import { history, useRequest } from '@umijs/max';
import { Button, Card, Input, Select, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import React, { useState } from 'react';
import DictTag from '../components/DictTag';
import { useEnums } from '../hooks';
import { queryProducts } from '../service';
import { useStyles } from '../style';
import type { Product } from '../types';
import { useProjectT } from '../utils';

type ProductRow = Product & { projectCount: number };

/** 产品台账：产品是长期存在的对象，项目只是它的一段投入 */
const ProductList: React.FC = () => {
  const t = useProjectT();
  const { styles } = useStyles();
  const { itemOf, optionsOf } = useEnums();
  const [keyword, setKeyword] = useState('');
  const [statusKey, setStatusKey] = useState<string>();

  const { data, loading } = useRequest(
    () => queryProducts({ keyword, statusKey }),
    { refreshDeps: [keyword, statusKey], formatResult: (res) => res },
  );

  const columns: ColumnsType<ProductRow> = [
    {
      title: t('product.field.name', '产品'),
      dataIndex: 'name',
      render: (_value, record) => (
        <div className={styles.tableName}>
          <span>{record.name}</span>
          <span className={styles.muted}>{record.code}</span>
        </div>
      ),
    },
    {
      title: t('field.status', '状态'),
      dataIndex: 'statusKey',
      width: 100,
      render: (value: string) => (
        <DictTag item={itemOf('product.status', value)} />
      ),
    },
    {
      title: t('field.owner', '负责人'),
      dataIndex: 'owner',
      width: 100,
    },
    {
      title: t('product.field.version', '当前版本'),
      dataIndex: 'version',
      width: 100,
    },
    {
      title: t('product.field.projects', '关联项目'),
      dataIndex: 'projectCount',
      width: 100,
      align: 'right',
    },
    {
      title: t('field.updatedAt', '更新时间'),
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
          onClick={() =>
            history.push(`/project/products/detail?id=${record.id}`)
          }
        >
          {t('common.view', '查看')}
        </Button>
      ),
    },
  ];

  return (
    <PageContainer
      className={styles.pageShell}
      title={t('product.title', '产品')}
      content={t(
        'product.desc',
        '产品长期演进，项目围绕产品做阶段性交付；也可以先建产品，再挂需求与项目。',
      )}
    >
      <div className={styles.page}>
        <Card variant="borderless">
          <div className={styles.filters}>
            <Input.Search
              allowClear
              className={styles.filterItem}
              placeholder={t('product.searchPlaceholder', '搜索产品名称或编号')}
              onSearch={(value) => setKeyword(value.trim())}
            />
            <Select
              allowClear
              className={styles.filterItem}
              placeholder={t('field.status', '状态')}
              options={optionsOf('product.status')}
              value={statusKey}
              onChange={setStatusKey}
            />
          </div>
          <Table<ProductRow>
            rowKey="id"
            loading={loading}
            columns={columns}
            dataSource={(data as ProductRow[] | undefined) ?? []}
            pagination={{
              pageSize: 10,
              showTotal: (total) =>
                t('common.total', '共 {total} 条', { total }),
            }}
            onRow={(record) => ({
              onClick: () =>
                history.push(`/project/products/detail?id=${record.id}`),
              style: { cursor: 'pointer' },
            })}
          />
        </Card>
      </div>
    </PageContainer>
  );
};

export default ProductList;
