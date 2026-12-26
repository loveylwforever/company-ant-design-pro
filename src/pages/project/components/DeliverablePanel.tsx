import { PlusOutlined } from '@ant-design/icons';
import { App, Button, Card, Space, Table, Tag, Tooltip } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import React, { useMemo, useState } from 'react';
import { useDeliverables, useEnums, useTemplates } from '../hooks';
import { generateDeliverables } from '../service';
import { useStyles } from '../style';
import type { BizType, Deliverable } from '../types';
import { isDoneStatus, useProjectT } from '../utils';
import DeliverableDrawer from './DeliverableDrawer';
import DictTag from './DictTag';

/** 交付物区块：项目/产品详情共用，必备项完成度 + 缺失生成 + 抽屉评审 */
const DeliverablePanel: React.FC<{
  bizType: BizType;
  bizId: string;
  projectId?: string;
  productId?: string;
  title?: string;
}> = ({ bizType, bizId, projectId, productId, title }) => {
  const t = useProjectT();
  const { styles } = useStyles();
  const { message } = App.useApp();
  const { itemOf } = useEnums();
  const { templates } = useTemplates();
  const { deliverables, loading, refresh } = useDeliverables({
    bizType,
    bizId,
  });
  const [selected, setSelected] = useState<Deliverable>();
  const [generating, setGenerating] = useState(false);

  /** 必备项按模板算，不按已有交付物算：没生成也要计入分母 */
  const required = useMemo(
    () => templates.filter((it) => it.bizType === bizType && it.required),
    [templates, bizType],
  );

  const approved = required.filter((template) =>
    deliverables.some(
      (it) =>
        it.templateId === template.id &&
        isDoneStatus(itemOf('deliverable.status', it.statusKey), it.statusKey),
    ),
  ).length;

  const missing = required.length - approved;

  const generate = async () => {
    setGenerating(true);
    try {
      const result = await generateDeliverables({
        bizType,
        bizId,
        projectId,
        productId,
      });
      if (result.created > 0) {
        message.success(
          t('deliverable.generated', '已生成 {count} 项缺失交付物', {
            count: result.created,
          }),
        );
      } else {
        message.info(t('deliverable.nothingToGenerate', '必备交付物已齐备'));
      }
      refresh();
    } catch (error) {
      message.error((error as Error).message);
    } finally {
      setGenerating(false);
    }
  };

  const columns: ColumnsType<Deliverable> = [
    {
      title: t('deliverable.field.name', '交付物'),
      dataIndex: 'name',
      render: (_value, record) => {
        const isRequired = required.some((it) => it.id === record.templateId);
        return (
          <Space size={4}>
            <Button
              type="link"
              className={styles.tableLink}
              onClick={() => setSelected(record)}
            >
              {record.name}
            </Button>
            {isRequired ? (
              <Tag color="gold" variant="filled">
                {t('deliverable.required', '必备')}
              </Tag>
            ) : null}
          </Space>
        );
      },
    },
    {
      title: t('deliverable.field.category', '类型'),
      dataIndex: 'categoryKey',
      width: 110,
      render: (value: string) => (
        <DictTag item={itemOf('deliverable.category', value)} />
      ),
    },
    {
      title: t('deliverable.field.status', '状态'),
      dataIndex: 'statusKey',
      width: 110,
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
      title: t('deliverable.field.dueDate', '截止日期'),
      dataIndex: 'dueDate',
      width: 120,
      render: (value?: string) => value ?? '-',
    },
    {
      title: t('deliverable.field.updatedAt', '更新时间'),
      dataIndex: 'updatedAt',
      width: 160,
    },
  ];

  return (
    <Card
      variant="borderless"
      title={title ?? t('deliverable.title', '交付物')}
      extra={
        <Space size={12} wrap>
          <Tooltip
            title={t(
              'deliverable.statsHint',
              '必备交付物以「已通过评审」计入完成度',
            )}
          >
            <span className={styles.deliverableStats}>
              {t('deliverable.stats', '必备 {approved} / {required}', {
                approved,
                required: required.length,
              })}
              {missing > 0 ? (
                <Tag color="orange" variant="filled">
                  {t('deliverable.missing', '缺 {count} 项', {
                    count: missing,
                  })}
                </Tag>
              ) : (
                <Tag color="green" variant="filled">
                  {t('deliverable.allReady', '已齐备')}
                </Tag>
              )}
            </span>
          </Tooltip>
          <Button
            icon={<PlusOutlined />}
            loading={generating}
            onClick={generate}
          >
            {t('deliverable.generate', '生成缺失交付物')}
          </Button>
        </Space>
      }
    >
      <Table<Deliverable>
        rowKey="id"
        size="middle"
        loading={loading}
        columns={columns}
        dataSource={deliverables}
        pagination={false}
        scroll={{ x: 860 }}
        locale={{
          emptyText: t('deliverable.empty', '还没有交付物，先按模板生成缺失项'),
        }}
      />
      <DeliverableDrawer
        open={Boolean(selected)}
        deliverable={selected}
        onClose={() => setSelected(undefined)}
        onChanged={refresh}
      />
    </Card>
  );
};

export default DeliverablePanel;
