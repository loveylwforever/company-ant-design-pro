import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  SortAscendingOutlined,
} from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import { Button, Select, Space, Tag, Tooltip, theme } from 'antd';
import React from 'react';
import type { ModelLanguage, ModelLicense, ModelTask } from '../data';
import { getOrg, LANGUAGE_LABELS, LICENSE_LABELS, TASK_LABELS } from '../data';
import { useStyles } from '../style';
import type {
  ActiveFilter,
  Locale,
  SortMode,
  SortOrder,
  Translate,
} from '../types';
import type { GridLayout, ModelViewMode } from '../useModelView';
import ViewControls from './ViewControls';

interface ModelToolbarProps {
  total: number;
  active: ActiveFilter;
  query: string;
  sort: SortMode;
  sortOrder: SortOrder;
  view: ModelViewMode;
  grid: GridLayout;
  fitCols: number;
  locale: Locale;
  translate: Translate;
  onSortChange: (sort: SortMode) => void;
  onToggleSortOrder: () => void;
  onResetFilters: () => void;
  onGridChange: (grid: GridLayout) => void;
  onGridReset: () => void;
  onViewChange: (view: ModelViewMode) => void;
}

const resolveActiveLabel = (active: ActiveFilter, locale: Locale): string => {
  switch (active.type) {
    case 'home':
      return '';
    case 'task':
      return TASK_LABELS[active.value as ModelTask]?.[locale] ?? active.value;
    case 'library':
      return active.value;
    case 'language':
      return (
        LANGUAGE_LABELS[active.value as ModelLanguage]?.[locale] ?? active.value
      );
    case 'license':
      return (
        LICENSE_LABELS[active.value as ModelLicense]?.label ?? active.value
      );
    case 'org':
      return getOrg(active.value)?.name ?? active.value;
  }
};

const ModelToolbar: React.FC<ModelToolbarProps> = ({
  total,
  active,
  query,
  sort,
  sortOrder,
  view,
  grid,
  fitCols,
  locale,
  translate,
  onSortChange,
  onToggleSortOrder,
  onResetFilters,
  onGridChange,
  onGridReset,
  onViewChange,
}) => {
  const intl = useIntl();
  const { styles } = useStyles();
  const { token } = theme.useToken();
  const activeLabel = resolveActiveLabel(active, locale);
  const hasActiveFilter = active.type !== 'home' || Boolean(query);

  return (
    <div className={styles.toolbar}>
      <div className={styles.toolbarLeft}>
        <span className={styles.resultText}>
          {intl.formatMessage(
            {
              id: 'pages.model.result',
              defaultMessage: '共 {count} 个模型',
            },
            { count: total },
          )}
        </span>
        {active.type !== 'home' && (
          <Tag color="blue" className={styles.activeFilter} variant="filled">
            {activeLabel}
          </Tag>
        )}
        {query && (
          <Tag className={styles.activeFilter} variant="outlined">
            “{query}”
          </Tag>
        )}
        {hasActiveFilter && (
          <Button type="link" size="small" onClick={onResetFilters}>
            {translate('pages.model.reset', '清除')}
          </Button>
        )}
      </div>

      <Space size={8}>
        <SortAscendingOutlined style={{ color: token.colorTextTertiary }} />
        <span className={styles.resultText}>
          {translate('pages.model.sort.label', '排序')}
        </span>
        <Select<SortMode>
          value={sort}
          onChange={onSortChange}
          style={{ width: 132 }}
          options={[
            {
              label: translate('pages.model.sort.downloads', '下载量'),
              value: 'downloads',
            },
            {
              label: translate('pages.model.sort.likes', '收藏数'),
              value: 'likes',
            },
            {
              label: translate('pages.model.sort.updated', '更新时间'),
              value: 'updated',
            },
            {
              label: translate('pages.model.sort.name', '名称'),
              value: 'name',
            },
          ]}
        />
        <Tooltip
          title={
            sortOrder === 'desc'
              ? translate('pages.model.sort.desc', '降序')
              : translate('pages.model.sort.asc', '升序')
          }
        >
          <Button
            icon={
              sortOrder === 'desc' ? <ArrowDownOutlined /> : <ArrowUpOutlined />
            }
            onClick={onToggleSortOrder}
            aria-label={translate('pages.model.sort.toggle', '切换排序方向')}
          />
        </Tooltip>
        <ViewControls
          view={view}
          grid={grid}
          fitCols={fitCols}
          translate={translate}
          onGridChange={onGridChange}
          onGridReset={onGridReset}
          onViewChange={onViewChange}
        />
      </Space>
    </div>
  );
};

export default ModelToolbar;
