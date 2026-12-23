import {
  ClockCircleOutlined,
  DownloadOutlined,
  HeartFilled,
  HeartOutlined,
} from '@ant-design/icons';
import type { TableColumnsType } from 'antd';
import { Avatar, Button, Table, Tag, theme } from 'antd';
import React from 'react';
import { formatCount, LANGUAGE_ICONS } from '../constants';
import type { ModelItem } from '../data';
import { getOrg, LANGUAGE_LABELS, TASK_LABELS } from '../data';
import { useStyles } from '../style';
import type { Locale, Translate } from '../types';
import StatusBadge from './StatusBadge';

interface ModelTableProps {
  models: ModelItem[];
  likedIds: Set<string>;
  locale: Locale;
  translate: Translate;
  onLike: (id: string) => void;
  onOpen: (model: ModelItem) => void;
}

const ModelTable: React.FC<ModelTableProps> = ({
  models,
  likedIds,
  locale,
  translate,
  onLike,
  onOpen,
}) => {
  const { styles } = useStyles();
  const { token } = theme.useToken();

  const columns: TableColumnsType<ModelItem> = [
    {
      title: translate('pages.model.table.model', '模型'),
      key: 'model',
      render: (_, model) => {
        const org = getOrg(model.orgId);
        return (
          <div className={styles.tableModelCell}>
            <span
              className={styles.tableModelIcon}
              style={{
                background: `linear-gradient(135deg, ${model.color}, ${model.color}cc)`,
              }}
            >
              {model.icon}
            </span>
            <div className={styles.tableModelText}>
              <button
                type="button"
                className={styles.tableModelName}
                title={model.name}
                onClick={(event) => {
                  event.stopPropagation();
                  onOpen(model);
                }}
              >
                {model.name}
              </button>
              <span className={styles.tableModelOrg}>
                <Avatar
                  size={14}
                  style={{
                    background: org?.color ?? token.colorPrimary,
                    fontSize: 7,
                    lineHeight: '14px',
                    flexShrink: 0,
                  }}
                >
                  {org?.shortName ?? '?'}
                </Avatar>
                <span className={styles.tableModelOrgName}>
                  {org?.name ?? model.orgId}
                </span>
              </span>
            </div>
          </div>
        );
      },
    },
    {
      title: translate('pages.model.table.task', '任务'),
      dataIndex: 'task',
      width: 98,
      render: (task: ModelItem['task']) => {
        const taskMeta = TASK_LABELS[task];
        return (
          <Tag
            color={taskMeta.color}
            variant="filled"
            className={styles.tableTag}
          >
            {taskMeta[locale]}
          </Tag>
        );
      },
    },
    {
      title: translate('pages.model.table.spec', '规格'),
      key: 'spec',
      width: 148,
      ellipsis: true,
      render: (_, model) => (
        <span
          className={styles.tableSpec}
          title={`${model.params} · ${model.framework}`}
        >
          {model.params} · {model.framework}
        </span>
      ),
    },
    {
      title: translate('pages.model.table.language', '语言'),
      dataIndex: 'language',
      width: 88,
      responsive: ['xl'],
      render: (language: ModelItem['language']) => (
        <span className={styles.tableInline}>
          {LANGUAGE_ICONS[LANGUAGE_LABELS[language].icon]}
          {LANGUAGE_LABELS[language][locale]}
        </span>
      ),
    },
    {
      title: translate('pages.model.table.license', '协议'),
      dataIndex: 'licenseLabel',
      width: 104,
      ellipsis: true,
      responsive: ['xxl'],
    },
    {
      title: translate('pages.model.table.status', '状态'),
      dataIndex: 'status',
      width: 98,
      render: (status: ModelItem['status']) => (
        <StatusBadge status={status} locale={locale} />
      ),
    },
    {
      title: translate('pages.model.table.downloads', '下载量'),
      dataIndex: 'downloads',
      width: 92,
      render: (downloads: number) => (
        <span className={styles.tableMetric}>
          <DownloadOutlined />
          {formatCount(downloads)}
        </span>
      ),
    },
    {
      title: translate('pages.model.table.likes', '收藏'),
      key: 'likes',
      width: 82,
      render: (_, model) => {
        const liked = likedIds.has(model.id);
        return (
          <Button
            type="text"
            size="small"
            className={`${styles.likeButton} ${liked ? styles.liked : ''}`}
            icon={liked ? <HeartFilled /> : <HeartOutlined />}
            onClick={(event) => {
              event.stopPropagation();
              onLike(model.id);
            }}
            aria-label={locale === 'zh' ? '收藏模型' : 'Like model'}
            aria-pressed={liked}
          >
            {formatCount(model.likes + (liked ? 1 : 0))}
          </Button>
        );
      },
    },
    {
      title: translate('pages.model.table.updated', '更新时间'),
      dataIndex: 'updatedAt',
      width: 112,
      responsive: ['xxl'],
      render: (updatedAt: string) => (
        <span className={styles.tableDate}>
          <ClockCircleOutlined />
          {updatedAt}
        </span>
      ),
    },
  ];

  return (
    <div className={styles.listWrap}>
      <Table<ModelItem>
        className={styles.modelTable}
        columns={columns}
        dataSource={models}
        rowKey="id"
        size="small"
        pagination={false}
        tableLayout="fixed"
        onRow={(model) => ({
          onClick: () => onOpen(model),
        })}
      />
    </div>
  );
};

export default ModelTable;
