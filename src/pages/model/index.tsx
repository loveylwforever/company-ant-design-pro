import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  SortAscendingOutlined,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { useIntl } from '@umijs/max';
import {
  Button,
  Col,
  Empty,
  Pagination,
  Row,
  Select,
  Space,
  Tag,
  Tooltip,
  theme,
} from 'antd';
import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import FilterMenu from './components/FilterMenu';
import ModelCard from './components/ModelCard';
import ModelDetailDrawer from './components/ModelDetailDrawer';
import type { ModelItem, ModelLanguage, ModelLicense, ModelTask } from './data';
import { getOrg, LANGUAGE_LABELS, LICENSE_LABELS, TASK_LABELS } from './data';
import { useStyles } from './style';
import type { Locale, SortMode, Translate } from './types';
import { useModelFilters } from './useModelFilters';

const ModelManagement: React.FC = () => {
  const intl = useIntl();
  const { styles } = useStyles();
  const { token } = theme.useToken();
  const locale: Locale = intl.locale.startsWith('zh') ? 'zh' : 'en';
  const translate: Translate = useCallback(
    (id, defaultMessage) => intl.formatMessage({ id, defaultMessage }),
    [intl],
  );

  const filters = useModelFilters();
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<ModelItem | null>(null);
  const [openKeys, setOpenKeys] = useState<string[]>(['task']);
  const contentRef = useRef<HTMLElement>(null);
  const paginationRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const syncPaginationPosition = () => {
      const rect = contentRef.current?.getBoundingClientRect();
      const footer = document.getElementById('app-footer');
      if (!rect || !paginationRef.current) return;

      paginationRef.current.style.setProperty(
        '--pagination-left',
        `${rect.left + rect.width / 2}px`,
      );

      if (footer) {
        const distanceFromFooter =
          window.innerHeight - footer.getBoundingClientRect().top + 12;
        const bottom = Math.min(
          Math.max(distanceFromFooter, 12),
          window.innerHeight - 96,
        );
        paginationRef.current.style.setProperty(
          '--pagination-bottom',
          `${bottom}px`,
        );
      }
    };

    const observer = new ResizeObserver(syncPaginationPosition);
    const footer = document.getElementById('app-footer');
    syncPaginationPosition();
    if (contentRef.current) observer.observe(contentRef.current);
    if (footer) observer.observe(footer);
    window.addEventListener('resize', syncPaginationPosition);
    window.addEventListener('scroll', syncPaginationPosition, {
      passive: true,
    });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', syncPaginationPosition);
      window.removeEventListener('scroll', syncPaginationPosition);
    };
  }, []);

  const activeLabel = (() => {
    switch (filters.active.type) {
      case 'home':
        return translate('pages.model.nav.home', '首页');
      case 'task':
        return (
          TASK_LABELS[filters.active.value as ModelTask]?.[locale] ??
          filters.active.value
        );
      case 'library':
        return filters.active.value;
      case 'language':
        return (
          LANGUAGE_LABELS[filters.active.value as ModelLanguage]?.[locale] ??
          filters.active.value
        );
      case 'license':
        return (
          LICENSE_LABELS[filters.active.value as ModelLicense]?.label ??
          filters.active.value
        );
      case 'org':
        return getOrg(filters.active.value)?.name ?? filters.active.value;
    }

    return filters.active.value;
  })();

  const toggleLike = (id: string) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <PageContainer title={false}>
      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <div className={styles.sidebarScroll}>
            <FilterMenu
              query={filters.query}
              active={filters.active}
              openKeys={openKeys}
              locale={locale}
              translate={translate}
              onQueryChange={filters.setQuery}
              onActiveChange={filters.setActive}
              onOpenKeysChange={setOpenKeys}
            />
          </div>
        </aside>

        <main ref={contentRef} className={styles.content}>
          <div className={styles.toolbar}>
            <div className={styles.toolbarLeft}>
              <span className={styles.resultText}>
                {intl.formatMessage(
                  {
                    id: 'pages.model.result',
                    defaultMessage: '共 {count} 个模型',
                  },
                  { count: filters.filtered.length },
                )}
              </span>
              {filters.active.type !== 'home' && (
                <Tag
                  color="blue"
                  className={styles.activeFilter}
                  variant="filled"
                >
                  {activeLabel}
                </Tag>
              )}
              {filters.query && (
                <Tag className={styles.activeFilter} variant="outlined">
                  “{filters.query}”
                </Tag>
              )}
              {(filters.active.type !== 'home' || filters.query) && (
                <Button type="link" size="small" onClick={filters.resetFilters}>
                  {translate('pages.model.reset', '清除')}
                </Button>
              )}
            </div>

            <Space size={8}>
              <SortAscendingOutlined
                style={{ color: token.colorTextTertiary }}
              />
              <span className={styles.resultText}>
                {translate('pages.model.sort.label', '排序')}
              </span>
              <Select<SortMode>
                value={filters.sort}
                onChange={filters.setSort}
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
                  filters.sortOrder === 'desc'
                    ? translate('pages.model.sort.desc', '降序')
                    : translate('pages.model.sort.asc', '升序')
                }
              >
                <Button
                  icon={
                    filters.sortOrder === 'desc' ? (
                      <ArrowDownOutlined />
                    ) : (
                      <ArrowUpOutlined />
                    )
                  }
                  onClick={() =>
                    filters.setSortOrder((prev) =>
                      prev === 'desc' ? 'asc' : 'desc',
                    )
                  }
                  aria-label={translate(
                    'pages.model.sort.toggle',
                    '切换排序方向',
                  )}
                />
              </Tooltip>
            </Space>
          </div>

          {filters.pageModels.length > 0 ? (
            <>
              <div>
                <Row gutter={[16, 16]}>
                  {filters.pageModels.map((model) => (
                    <Col key={model.id} xs={24} sm={12} lg={8} xxl={6}>
                      <ModelCard
                        model={model}
                        liked={likedIds.has(model.id)}
                        locale={locale}
                        onLike={toggleLike}
                        onOpen={setSelected}
                      />
                    </Col>
                  ))}
                </Row>
              </div>

              <div ref={paginationRef} className={styles.pagination}>
                <Pagination
                  current={filters.current}
                  pageSize={filters.pageSize}
                  total={filters.filtered.length}
                  showSizeChanger
                  pageSizeOptions={[12, 24, 48]}
                  showQuickJumper
                  showTotal={(total, range) =>
                    intl.formatMessage(
                      {
                        id: 'pages.model.pagination.total',
                        defaultMessage: '第 {from}-{to} 条，共 {total} 个模型',
                      },
                      { from: range[0], to: range[1], total },
                    )
                  }
                  onChange={(page, size) => {
                    filters.setCurrent(page);
                    filters.setPageSize(size);
                  }}
                />
              </div>
            </>
          ) : (
            <div className={styles.empty}>
              <Empty
                description={translate(
                  'pages.model.empty',
                  '没有匹配的模型，试试其他筛选条件',
                )}
              />
            </div>
          )}
        </main>
      </div>

      <ModelDetailDrawer
        model={selected}
        locale={locale}
        translate={translate}
        onClose={() => setSelected(null)}
      />
    </PageContainer>
  );
};

export default ModelManagement;
