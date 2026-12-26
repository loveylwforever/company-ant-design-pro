import { PageContainer } from '@ant-design/pro-components';
import { history, useSearchParams } from '@umijs/max';
import {
  Button,
  Card,
  Descriptions,
  Empty,
  Result,
  Skeleton,
  Table,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import React from 'react';
import DeliverablePanel from '../components/DeliverablePanel';
import DictTag from '../components/DictTag';
import PageTitle from '../components/PageTitle';
import { useEnums, useProduct } from '../hooks';
import { useStyles } from '../style';
import type { Project } from '../types';
import { formatDateRange, useProjectT } from '../utils';

/** 产品详情：产品信息 + 关联项目 + 产品级交付物 */
const ProductDetailPage: React.FC = () => {
  const t = useProjectT();
  const { styles } = useStyles();
  const [params] = useSearchParams();
  const id = params.get('id') ?? undefined;
  const { product, loading, error } = useProduct(id);
  const { itemOf } = useEnums();

  if (!id) {
    return (
      <PageContainer
        className={styles.pageShell}
        title={t('product.detailTitle', '产品详情')}
      >
        <Card variant="borderless">
          <Result
            status="404"
            title={t('product.missingId', '缺少产品编号')}
            extra={
              <Button
                type="primary"
                onClick={() => history.push('/project/products')}
              >
                {t('product.backToProducts', '返回产品台账')}
              </Button>
            }
          />
        </Card>
      </PageContainer>
    );
  }

  const projectColumns: ColumnsType<Project> = [
    {
      title: t('product.project.name', '项目'),
      dataIndex: 'name',
      render: (_value, record) => (
        <div className={styles.tableName}>
          <Button
            type="link"
            className={styles.linkButton}
            onClick={(event) => {
              event.stopPropagation();
              history.push(`/project/detail?id=${record.id}`);
            }}
          >
            {record.name}
          </Button>
          <span className={styles.muted}>{record.code}</span>
        </div>
      ),
    },
    {
      title: t('project.field.stage', '阶段'),
      dataIndex: 'stageKey',
      width: 100,
      render: (value: string) => (
        <DictTag item={itemOf('project.stage', value)} />
      ),
    },
    {
      title: t('field.manager', '负责人'),
      dataIndex: 'manager',
      width: 100,
    },
    {
      title: t('project.field.period', '周期'),
      key: 'period',
      width: 210,
      render: (_value, record) =>
        formatDateRange(record.startDate, record.endDate),
    },
  ];

  return (
    <PageContainer
      className={styles.pageShell}
      title={
        <PageTitle
          title={product?.name ?? t('product.detailTitle', '产品详情')}
          tags={
            product ? (
              <DictTag item={itemOf('product.status', product.statusKey)} />
            ) : undefined
          }
        />
      }
      subTitle={product?.code}
    >
      <div className={styles.page}>
        {!product ? (
          <Card variant="borderless">
            {loading ? (
              <Skeleton active paragraph={{ rows: 8 }} />
            ) : (
              <Result
                status="404"
                title={t('product.notFound', '产品不存在或已删除')}
                subTitle={error?.message}
                extra={
                  <Button
                    type="primary"
                    onClick={() => history.push('/project/products')}
                  >
                    {t('product.backToProducts', '返回产品台账')}
                  </Button>
                }
              />
            )}
          </Card>
        ) : (
          <>
            <Card variant="borderless" styles={{ body: { padding: 0 } }}>
              <div className={styles.metrics}>
                <div>
                  <div className={styles.metricLabel}>
                    {t('product.field.version', '当前版本')}
                  </div>
                  <div className={styles.metricValue}>{product.version}</div>
                  <div className={styles.metricMeta}>
                    {t('product.versionMeta', '最近一次发布版本')}
                  </div>
                </div>
                <div>
                  <div className={styles.metricLabel}>
                    {t('product.field.projects', '关联项目')}
                  </div>
                  <div className={styles.metricValue}>
                    {product.projects.length}
                  </div>
                  <div className={styles.metricMeta}>
                    {t('product.projectsMeta', '围绕产品交付的项目数')}
                  </div>
                </div>
                <div>
                  <div className={styles.metricLabel}>
                    {t('product.metricDeliverables', '交付物完成度')}
                  </div>
                  <div className={styles.metricValue}>
                    {product.deliverableStat.approved} /{' '}
                    {product.deliverableStat.required}
                  </div>
                  <div className={styles.metricMeta}>
                    {t('product.deliverablesMeta', '必备交付物已通过评审')}
                  </div>
                </div>
                <div>
                  <div className={styles.metricLabel}>
                    {t('field.owner', '负责人')}
                  </div>
                  <div className={styles.metricValue}>{product.owner}</div>
                  <div className={styles.metricMeta}>
                    {t('product.ownerMeta', '产品负责人')}
                  </div>
                </div>
              </div>
            </Card>

            <Card variant="borderless" title={t('product.info', '产品信息')}>
              <Descriptions
                column={{ xs: 1, md: 2 }}
                items={[
                  {
                    key: 'code',
                    label: t('product.field.code', '产品编号'),
                    children: product.code,
                  },
                  {
                    key: 'owner',
                    label: t('field.owner', '负责人'),
                    children: product.owner,
                  },
                  {
                    key: 'version',
                    label: t('product.field.version', '当前版本'),
                    children: product.version,
                  },
                  {
                    key: 'updatedAt',
                    label: t('field.updatedAt', '更新时间'),
                    children: product.updatedAt,
                  },
                  {
                    key: 'createdAt',
                    label: t('field.createdAt', '创建时间'),
                    children: product.createdAt,
                  },
                  {
                    key: 'status',
                    label: t('field.status', '状态'),
                    children: (
                      <DictTag
                        item={itemOf('product.status', product.statusKey)}
                      />
                    ),
                  },
                  {
                    key: 'description',
                    label: t('product.field.description', '产品简介'),
                    span: 'filled',
                    children: product.description || '-',
                  },
                ]}
              />
            </Card>

            <Card
              variant="borderless"
              title={t('product.projects', '关联项目')}
              extra={
                <Button
                  type="link"
                  className={styles.linkButton}
                  onClick={() => history.push('/project/list')}
                >
                  {t('product.viewAllProjects', '查看全部项目')}
                </Button>
              }
            >
              <Table<Project>
                rowKey="id"
                size="middle"
                columns={projectColumns}
                dataSource={product.projects}
                pagination={false}
                locale={{
                  emptyText: (
                    <Empty
                      image={Empty.PRESENTED_IMAGE_SIMPLE}
                      description={t(
                        'product.noProject',
                        '还没有关联项目，可以到项目台账立项',
                      )}
                    />
                  ),
                }}
              />
            </Card>

            <DeliverablePanel
              bizType="product"
              bizId={product.id}
              productId={product.id}
              title={t('product.deliverables', '产品级交付物')}
            />
          </>
        )}
      </div>
    </PageContainer>
  );
};

export default ProductDetailPage;
