import { PlusOutlined, ProfileOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { history, useRequest } from '@umijs/max';
import { Button, Card, Input, Progress, Select, Space, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import React, { useState } from 'react';
import DictTag from './components/DictTag';
import { useEnums } from './hooks';
import { queryProjects } from './service';
import { useStyles } from './style';
import type { ProjectDetail } from './types';
import { formatMoney, useProjectT } from './utils';

type ProjectRow = ProjectDetail;

/** 项目台账：所有项目只看阶段、健康度和交付物完成度三件事 */
const ProjectList: React.FC = () => {
  const t = useProjectT();
  const { styles } = useStyles();
  const { itemOf, optionsOf } = useEnums();
  const [keyword, setKeyword] = useState('');
  const [typeKey, setTypeKey] = useState<string>();
  const [stageKey, setStageKey] = useState<string>();

  const { data, loading } = useRequest(
    () => queryProjects({ keyword, typeKey, stageKey }),
    { refreshDeps: [keyword, typeKey, stageKey], formatResult: (res) => res },
  );

  const columns: ColumnsType<ProjectRow> = [
    {
      title: t('project.field.name', '项目'),
      dataIndex: 'name',
      width: 240,
      render: (_value, record) => (
        <div className={styles.tableName}>
          <span>{record.name}</span>
          <span className={styles.muted}>
            {record.code} · {record.startDate.slice(0, 7)} ~{' '}
            {record.endDate.slice(0, 7)}
          </span>
        </div>
      ),
    },
    {
      title: t('project.field.type', '类型'),
      dataIndex: 'typeKey',
      width: 100,
      render: (value: string) => (
        <DictTag item={itemOf('project.type', value)} />
      ),
    },
    {
      title: t('project.field.stage', '阶段'),
      dataIndex: 'stageKey',
      width: 90,
      render: (value: string) => (
        <DictTag item={itemOf('project.stage', value)} />
      ),
    },
    {
      title: t('field.manager', '负责人'),
      dataIndex: 'manager',
      width: 90,
    },
    {
      title: t('project.field.budget', '预算'),
      dataIndex: 'budget',
      width: 120,
      align: 'right',
      render: (value: number) => (
        <span style={{ fontVariantNumeric: 'tabular-nums' }}>
          {formatMoney(value)}
        </span>
      ),
    },
    {
      title: t('project.field.deliverables', '交付物'),
      key: 'deliverables',
      width: 130,
      render: (_value, record) => {
        const { approved, required } = record.deliverableStat;
        return (
          <Space size={8}>
            <Progress
              percent={required ? Math.round((approved / required) * 100) : 0}
              size="small"
              showInfo={false}
              style={{ width: 64, marginBottom: 0 }}
            />
            <span className={styles.muted}>
              {approved}/{required}
            </span>
          </Space>
        );
      },
    },
    {
      title: t('project.field.health', '健康度'),
      dataIndex: 'healthKey',
      width: 90,
      render: (value: string) => (
        <DictTag item={itemOf('project.health', value)} />
      ),
    },
    {
      title: t('field.action', '操作'),
      key: 'action',
      width: 70,
      render: (_value, record) => (
        <Button
          type="link"
          className={styles.linkButton}
          onClick={(event) => {
            event.stopPropagation();
            history.push(`/project/detail?id=${record.id}`);
          }}
        >
          {t('common.view', '查看')}
        </Button>
      ),
    },
  ];

  return (
    <PageContainer
      className={styles.pageShell}
      title={t('project.title', '项目台账')}
      content={t(
        'project.desc',
        '项目是一次有起点和终点的投入，交付物是它能推进到下一阶段的凭证。',
      )}
      extra={
        <div className={styles.headerExtra}>
          <Button
            icon={<ProfileOutlined />}
            onClick={() => history.push('/project/deliverables')}
          >
            {t('deliverable.center', '交付物中心')}
          </Button>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => history.push('/project/initiate')}
          >
            {t('project.initiate', '立项申请')}
          </Button>
        </div>
      }
    >
      <div className={styles.page}>
        <Card variant="borderless">
          <div className={styles.filters}>
            <Input.Search
              allowClear
              className={styles.filterItem}
              placeholder={t(
                'project.searchPlaceholder',
                '搜索项目名称、编号或负责人',
              )}
              onSearch={(value) => setKeyword(value.trim())}
            />
            <Select
              allowClear
              className={styles.filterItem}
              placeholder={t('project.field.type', '项目类型')}
              options={optionsOf('project.type')}
              value={typeKey}
              onChange={setTypeKey}
            />
            <Select
              allowClear
              className={styles.filterItem}
              placeholder={t('project.field.stage', '项目阶段')}
              options={optionsOf('project.stage')}
              value={stageKey}
              onChange={setStageKey}
            />
          </div>
          <Table<ProjectRow>
            rowKey="id"
            loading={loading}
            columns={columns}
            dataSource={(data as ProjectRow[] | undefined) ?? []}
            scroll={{ x: 930 }}
            pagination={{
              pageSize: 10,
              showTotal: (total) =>
                t('common.total', '共 {total} 条', { total }),
            }}
            onRow={(record) => ({
              onClick: () => history.push(`/project/detail?id=${record.id}`),
              style: { cursor: 'pointer' },
            })}
          />
        </Card>
      </div>
    </PageContainer>
  );
};

export default ProjectList;
