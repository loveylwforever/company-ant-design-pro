import { PageContainer } from '@ant-design/pro-components';
import { useIntl, useRequest } from '@umijs/max';
import { Button, Empty, Pagination, Spin } from 'antd';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import FilterMenu from './components/FilterMenu';
import ModelCard from './components/ModelCard';
import ModelDetailDrawer from './components/ModelDetailDrawer';
import ModelTable from './components/ModelTable';
import ModelToolbar from './components/ModelToolbar';
import { EMPTY_FILTER_COUNTS } from './constants';
import type { ModelItem } from './data';
import { queryModels } from './service';
import { useStyles } from './style';
import type { Locale, Translate } from './types';
import { useFitCols } from './useFitCols';
import { useModelFilters } from './useModelFilters';
import type { GridLayout, ModelViewMode } from './useModelView';
import { useModelView } from './useModelView';

const FILTER_COLLAPSED_KEY = 'model-filter-collapsed';

const ModelManagement: React.FC = () => {
  const intl = useIntl();
  const { styles } = useStyles();
  const locale: Locale = intl.locale.startsWith('zh') ? 'zh' : 'en';
  const translate: Translate = useCallback(
    (id, defaultMessage, values) =>
      intl.formatMessage({ id, defaultMessage }, values),
    [intl],
  );

  const {
    view,
    setView,
    grid,
    setGrid,
    resetGrid,
    listPageSize,
    setListPageSize,
  } = useModelView();
  // 卡片区实际可用宽度决定真正能排多少列，窄屏时自动降列
  const contentRef = useRef<HTMLElement>(null);
  const fitCols = useFitCols(contentRef);
  const gridCols = Math.min(grid.cols, fitCols);
  const gridPageSize = useMemo(
    () => (view === 'card' ? gridCols * grid.rows : listPageSize),
    [view, gridCols, grid.rows, listPageSize],
  );

  // 模型目录来自 mock 接口（mock/model.ts），一次取回后在本地做筛选与分页
  const {
    data: modelResult,
    loading,
    error,
    refresh,
  } = useRequest(queryModels, { formatResult: (res) => res });
  const models = useMemo(() => modelResult?.data ?? [], [modelResult]);

  const filters = useModelFilters(models, gridPageSize);
  const { setPageSize: setFilterPageSize, setCurrent: setFilterCurrent } =
    filters;

  useEffect(() => {
    setFilterPageSize(gridPageSize);
  }, [gridPageSize, setFilterPageSize]);

  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<ModelItem | null>(null);
  const [openKeys, setOpenKeys] = useState<string[]>([
    'task',
    'language',
    'library',
    'license',
  ]);
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(FILTER_COLLAPSED_KEY) === '1';
    } catch {
      return false;
    }
  });

  const handleCollapsedChange = useCallback((next: boolean) => {
    setCollapsed(next);
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(FILTER_COLLAPSED_KEY, next ? '1' : '0');
    } catch {
      // 隐私模式等场景下存储不可用时忽略
    }
  }, []);

  const handleGridChange = useCallback(
    (next: GridLayout) => {
      setGrid(next);
      setFilterCurrent(1);
    },
    [setGrid, setFilterCurrent],
  );

  const handleGridReset = useCallback(() => {
    resetGrid();
    setFilterCurrent(1);
  }, [resetGrid, setFilterCurrent]);

  const handleViewChange = useCallback(
    (next: ModelViewMode) => {
      setView(next);
      setFilterCurrent(1);
    },
    [setView, setFilterCurrent],
  );

  const toggleLike = (id: string) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <PageContainer title={false} className={styles.pageContainer}>
      <div
        className={styles.layout}
        data-collapsed={collapsed ? 'true' : 'false'}
      >
        <aside
          id="model-filter-panel"
          className={styles.sidebar}
          data-collapsed={collapsed ? 'true' : 'false'}
        >
          <FilterMenu
            total={models.length}
            counts={filters.counts ?? EMPTY_FILTER_COUNTS}
            query={filters.query}
            active={filters.active}
            openKeys={openKeys}
            locale={locale}
            translate={translate}
            collapsed={collapsed}
            onCollapsedChange={handleCollapsedChange}
            onQueryChange={filters.setQuery}
            onActiveChange={filters.setActive}
            onOpenKeysChange={setOpenKeys}
          />
        </aside>

        <main className={styles.content} ref={contentRef}>
          <ModelToolbar
            total={filters.filtered.length}
            active={filters.active}
            query={filters.query}
            sort={filters.sort}
            sortOrder={filters.sortOrder}
            view={view}
            grid={grid}
            fitCols={fitCols}
            locale={locale}
            translate={translate}
            onSortChange={filters.setSort}
            onToggleSortOrder={() =>
              filters.setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))
            }
            onResetFilters={filters.resetFilters}
            onGridChange={handleGridChange}
            onGridReset={handleGridReset}
            onViewChange={handleViewChange}
          />

          {loading ? (
            <div className={styles.empty}>
              <Spin />
            </div>
          ) : filters.pageModels.length > 0 ? (
            <>
              {view === 'card' ? (
                <div
                  className={styles.cardGrid}
                  style={
                    {
                      '--grid-cols': gridCols,
                      '--grid-rows': grid.rows,
                    } as React.CSSProperties
                  }
                >
                  {filters.pageModels.map((model) => (
                    <div key={model.id} className={styles.cardCell}>
                      <ModelCard
                        model={model}
                        liked={likedIds.has(model.id)}
                        locale={locale}
                        onLike={toggleLike}
                        onOpen={setSelected}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <ModelTable
                  models={filters.pageModels}
                  likedIds={likedIds}
                  locale={locale}
                  translate={translate}
                  onLike={toggleLike}
                  onOpen={setSelected}
                />
              )}

              <div className={styles.paginationWrap}>
                <div className={styles.paginationBar}>
                  <Pagination
                    current={filters.current}
                    pageSize={filters.pageSize}
                    total={filters.filtered.length}
                    responsive
                    showSizeChanger={view === 'list'}
                    pageSizeOptions={[12, 24, 48]}
                    showQuickJumper
                    showTotal={(total, range) =>
                      intl.formatMessage(
                        {
                          id: 'pages.model.pagination.total',
                          defaultMessage:
                            '第 {from}-{to} 条，共 {total} 个模型',
                        },
                        { from: range[0], to: range[1], total },
                      )
                    }
                    onChange={(page, size) => {
                      const changed =
                        page !== filters.current || size !== filters.pageSize;
                      if (view === 'list' && size !== listPageSize) {
                        setListPageSize(size);
                      }
                      filters.setCurrent(page);
                      filters.setPageSize(size);
                      if (changed && window.scrollY > 0) {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                  />
                </div>
              </div>
            </>
          ) : (
            <div className={styles.empty}>
              <Empty
                description={
                  error
                    ? translate(
                        'pages.model.loadFailed',
                        '模型目录加载失败，请确认 mock 或后端接口可用',
                      )
                    : translate(
                        'pages.model.empty',
                        '没有匹配的模型，试试其他筛选条件',
                      )
                }
              >
                {error && (
                  <Button type="primary" onClick={refresh}>
                    {translate('pages.model.reload', '重新加载')}
                  </Button>
                )}
              </Empty>
            </div>
          )}
        </main>
      </div>

      <ModelDetailDrawer
        model={selected}
        liked={selected ? likedIds.has(selected.id) : false}
        locale={locale}
        translate={translate}
        onClose={() => setSelected(null)}
      />
    </PageContainer>
  );
};

export default ModelManagement;
