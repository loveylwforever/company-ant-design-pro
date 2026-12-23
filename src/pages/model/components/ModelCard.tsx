import {
  ClockCircleOutlined,
  DownloadOutlined,
  HeartFilled,
  HeartOutlined,
} from '@ant-design/icons';
import { Avatar, Button, Card, Tag, Tooltip, Typography, theme } from 'antd';
import React from 'react';
import { formatCount, LANGUAGE_ICONS } from '../constants';
import type { ModelItem } from '../data';
import { getOrg, LANGUAGE_LABELS, TASK_LABELS } from '../data';
import { useStyles } from '../style';
import type { Locale } from '../types';
import StatusBadge from './StatusBadge';

const { Paragraph, Text } = Typography;

interface ModelCardProps {
  model: ModelItem;
  liked: boolean;
  locale: Locale;
  onLike: (id: string) => void;
  onOpen: (model: ModelItem) => void;
}

const ModelCard: React.FC<ModelCardProps> = ({
  model,
  liked,
  locale,
  onLike,
  onOpen,
}) => {
  const { styles } = useStyles();
  const { token } = theme.useToken();
  const task = TASK_LABELS[model.task];
  const org = getOrg(model.orgId);

  return (
    <Card
      className={styles.card}
      classNames={{ body: styles.cardBody }}
      hoverable={false}
      role="button"
      tabIndex={0}
      aria-label={model.name}
      onClick={() => onOpen(model)}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onOpen(model);
        }
      }}
    >
      <div className={styles.cardHead}>
        <div
          className={styles.modelIcon}
          style={{
            background: `linear-gradient(135deg, ${model.color}, ${model.color}cc)`,
          }}
        >
          {model.icon}
        </div>
        <div className={styles.cardTitleWrap}>
          <Text
            className={styles.cardTitle}
            strong
            ellipsis={{ tooltip: model.name }}
          >
            {model.name}
          </Text>
          <div className={styles.cardOrg}>
            <Avatar
              size={16}
              style={{
                background: org?.color ?? token.colorPrimary,
                fontSize: 8,
                lineHeight: '16px',
                flexShrink: 0,
              }}
            >
              {org?.shortName ?? '?'}
            </Avatar>
            <span className={styles.cardOrgName}>
              {org?.name ?? model.orgId}
            </span>
          </div>
        </div>
        <StatusBadge status={model.status} locale={locale} />
      </div>

      <div className={styles.cardMain}>
        <Paragraph className={styles.cardDesc} ellipsis={{ rows: 2 }}>
          {model.description[locale]}
        </Paragraph>

        <div className={styles.tagRow}>
          <Tag color={task.color} className={styles.metaTag} variant="filled">
            {task[locale]}
          </Tag>
          <Tag className={styles.metaTag} variant="outlined">
            {model.params}
          </Tag>
          <Tag className={styles.metaTag} variant="outlined">
            {model.framework}
          </Tag>
          <Tag
            className={styles.metaTag}
            variant="outlined"
            icon={LANGUAGE_ICONS[LANGUAGE_LABELS[model.language].icon]}
          >
            {LANGUAGE_LABELS[model.language][locale]}
          </Tag>
          <Tooltip
            title={`${locale === 'zh' ? '许可证' : 'License'}: ${model.licenseLabel}`}
          >
            <Tag
              className={styles.metaTag}
              variant="outlined"
              style={{
                maxWidth: 92,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                marginInlineEnd: 0,
              }}
            >
              {model.licenseLabel}
            </Tag>
          </Tooltip>
        </div>
      </div>

      <div className={styles.cardFooter}>
        <div className={styles.metrics}>
          <Tooltip title={locale === 'zh' ? '下载量' : 'Downloads'}>
            <span className={styles.metric}>
              <DownloadOutlined />
              {formatCount(model.downloads)}
            </span>
          </Tooltip>
          <span className={styles.metric}>
            <ClockCircleOutlined />
            {model.updatedAt.slice(5)}
          </span>
        </div>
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
      </div>
    </Card>
  );
};

export default ModelCard;
