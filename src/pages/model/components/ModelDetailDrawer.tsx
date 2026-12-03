import { Button, Card, Drawer, Space, Typography, theme } from 'antd';
import React from 'react';
import { formatCount } from '../constants';
import type { ModelItem } from '../data';
import { getOrg, LANGUAGE_LABELS, STATUS_LABELS, TASK_LABELS } from '../data';
import { useStyles } from '../style';
import type { Locale, Translate } from '../types';
import StatusBadge from './StatusBadge';

const { Paragraph, Text } = Typography;

interface ModelDetailDrawerProps {
  model: ModelItem | null;
  locale: Locale;
  translate: Translate;
  onClose: () => void;
}

const ModelDetailDrawer: React.FC<ModelDetailDrawerProps> = ({
  model,
  locale,
  translate,
  onClose,
}) => {
  const { styles } = useStyles();
  const { token } = theme.useToken();
  const task = model ? TASK_LABELS[model.task] : null;
  const status = model ? STATUS_LABELS[model.status] : null;
  const orgName = model ? (getOrg(model.orgId)?.name ?? model.orgId) : '';

  return (
    <Drawer
      open={Boolean(model)}
      onClose={onClose}
      size={480}
      title={
        model ? (
          <Space>
            <span
              className={styles.modelIcon}
              style={{
                background: `linear-gradient(135deg, ${model.color}, ${model.color}cc)`,
                width: 32,
                height: 32,
                fontSize: 12,
                borderRadius: 8,
              }}
            >
              {model.icon}
            </span>
            <span>{model.name}</span>
          </Space>
        ) : null
      }
    >
      {model && task && status && (
        <>
          <div className={styles.detailSection}>
            <span className={styles.detailLabel}>
              {translate('pages.model.detail.status', '模型状态')}
            </span>
            <div
              className={styles.statusDetail}
              style={{
                backgroundColor: status.bg,
                border: `1px solid ${status.border}`,
              }}
            >
              <StatusBadge
                status={model.status}
                locale={locale}
                tooltip={false}
              />
              <span className={styles.statusDetailText}>
                {locale === 'zh' ? status.zhDesc : status.enDesc}
              </span>
            </div>
          </div>

          <div className={styles.detailSection}>
            <span className={styles.detailLabel}>
              {translate('pages.model.detail.desc', '简介')}
            </span>
            <Paragraph className={styles.detailDesc}>
              {model.description}
            </Paragraph>
          </div>

          <div className={styles.detailSection}>
            <span className={styles.detailLabel}>
              {translate('pages.model.detail.info', '基本信息')}
            </span>
            <Card size="small" variant="outlined">
              <Paragraph>
                <Text type="secondary">
                  {translate('pages.model.detail.org', '组织')}：
                </Text>
                {orgName}
                <br />
                <Text type="secondary">
                  {translate('pages.model.detail.task', '任务类型')}：
                </Text>
                {task[locale]}
                <br />
                <Text type="secondary">
                  {translate('pages.model.detail.params', '参数规模')}：
                </Text>
                {model.params}
                <br />
                <Text type="secondary">
                  {translate('pages.model.detail.framework', '框架')}：
                </Text>
                {model.framework}
                <br />
                <Text type="secondary">
                  {translate('pages.model.detail.language', '语言')}：
                </Text>
                {LANGUAGE_LABELS[model.language][locale]}
                <br />
                <Text type="secondary">
                  {translate('pages.model.detail.license', '许可证')}：
                </Text>
                {model.licenseLabel}
                <br />
                <Text type="secondary">
                  {translate('pages.model.detail.updated', '更新时间')}：
                </Text>
                {model.updatedAt}
              </Paragraph>
            </Card>
          </div>

          <div className={styles.detailSection}>
            <span className={styles.detailLabel}>
              {translate('pages.model.detail.statistics', '使用情况')}
            </span>
            <Space size={32}>
              <div>
                <div
                  style={{
                    color: token.colorPrimary,
                    fontSize: 22,
                    fontWeight: 700,
                  }}
                >
                  {formatCount(model.downloads)}
                </div>
                <Text type="secondary">
                  {translate('pages.model.stat.downloads', '累计下载')}
                </Text>
              </div>
              <div>
                <div
                  style={{
                    color: token.colorError,
                    fontSize: 22,
                    fontWeight: 700,
                  }}
                >
                  {formatCount(model.likes)}
                </div>
                <Text type="secondary">
                  {translate('pages.model.sort.likes', '收藏')}
                </Text>
              </div>
            </Space>
          </div>

          <div className={styles.detailSection}>
            <Button type="primary" block>
              {translate('pages.model.detail.use', '使用此模型')}
            </Button>
          </div>
        </>
      )}
    </Drawer>
  );
};

export default ModelDetailDrawer;
