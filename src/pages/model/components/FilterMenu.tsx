import {
  AppstoreOutlined,
  MenuFoldOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import type { InputRef } from 'antd';
import { Input, Tooltip } from 'antd';
import React, { useEffect, useRef } from 'react';
import { MODELS } from '../data';
import { useStyles } from '../style';
import type { ActiveFilter, FilterType, Locale, Translate } from '../types';
import FilterRail from './FilterRail';
import FilterSections from './FilterSections';

interface FilterMenuProps {
  query: string;
  active: ActiveFilter;
  openKeys: string[];
  locale: Locale;
  translate: Translate;
  collapsed: boolean;
  onCollapsedChange: (collapsed: boolean) => void;
  onQueryChange: (query: string) => void;
  onActiveChange: (filter: ActiveFilter) => void;
  onOpenKeysChange: (keys: string[]) => void;
}

type PendingFocus = { type: 'search' } | { type: 'section'; key: string };

const FilterMenu: React.FC<FilterMenuProps> = ({
  query,
  active,
  openKeys,
  locale,
  translate,
  collapsed,
  onCollapsedChange,
  onQueryChange,
  onActiveChange,
  onOpenKeysChange,
}) => {
  const { styles } = useStyles();
  const scrollRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<InputRef>(null);
  const railToggleRef = useRef<HTMLButtonElement>(null);
  const collapseBtnRef = useRef<HTMLButtonElement>(null);
  const pendingFocusRef = useRef<PendingFocus | null>(null);
  const previousCollapsedRef = useRef(collapsed);

  const collapseLabel = translate('pages.model.filter.collapse', '收起筛选');
  const searchLabel = translate('pages.model.search', '搜索模型');
  const allLabel = translate('pages.model.nav.all', '全部模型');

  // 折叠/展开切换时保持键盘焦点位置
  useEffect(() => {
    if (previousCollapsedRef.current === collapsed) return;
    previousCollapsedRef.current = collapsed;
    if (collapsed) {
      railToggleRef.current?.focus();
    } else if (!pendingFocusRef.current) {
      collapseBtnRef.current?.focus();
    }
  }, [collapsed]);

  useEffect(() => {
    if (collapsed || !pendingFocusRef.current) return;
    const pending = pendingFocusRef.current;
    pendingFocusRef.current = null;
    const timer = window.setTimeout(() => {
      if (pending.type === 'search') {
        scrollRef.current?.scrollTo({ top: 0 });
        searchRef.current?.focus();
        return;
      }
      const sectionEl = scrollRef.current?.querySelector<HTMLElement>(
        `[data-section="${pending.key}"]`,
      );
      if (!sectionEl) return;
      sectionEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      sectionEl
        .querySelector<HTMLElement>('button')
        ?.focus({ preventScroll: true });
    }, 250);
    return () => window.clearTimeout(timer);
  }, [collapsed]);

  const toggleSection = (key: string) => {
    onOpenKeysChange(
      openKeys.includes(key)
        ? openKeys.filter((item) => item !== key)
        : [...openKeys, key],
    );
  };

  const toggleFilter = (type: Exclude<FilterType, 'home'>, value: string) => {
    const isSame = active.type === type && active.value === value;
    onActiveChange(isSame ? { type: 'home', value: 'home' } : { type, value });
  };

  const openRailSection = (key: string) => {
    if (!openKeys.includes(key)) {
      onOpenKeysChange([...openKeys, key]);
    }
    pendingFocusRef.current = { type: 'section', key };
    onCollapsedChange(false);
  };

  const openRailSearch = () => {
    pendingFocusRef.current = { type: 'search' };
    onCollapsedChange(false);
  };

  return (
    <>
      <div className={styles.sidebarHeader} data-role="header">
        <div className={styles.sidebarHeaderTop}>
          <div className={styles.headerSearch}>
            <Input
              ref={searchRef}
              prefix={<SearchOutlined />}
              placeholder={searchLabel}
              allowClear
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
            />
          </div>
          <Tooltip title={collapseLabel}>
            <button
              ref={collapseBtnRef}
              type="button"
              className={styles.collapseBtn}
              aria-label={collapseLabel}
              aria-expanded={true}
              aria-controls="model-filter-panel"
              onClick={() => onCollapsedChange(true)}
            >
              <MenuFoldOutlined />
            </button>
          </Tooltip>
        </div>

        <button
          type="button"
          className={`${styles.sidebarAllBtn} ${active.type === 'home' ? styles.filterRowActive : ''}`}
          aria-pressed={active.type === 'home'}
          onClick={() => onActiveChange({ type: 'home', value: 'home' })}
        >
          <span className={styles.filterRowIcon}>
            <AppstoreOutlined />
          </span>
          <span className={styles.filterRowText}>{allLabel}</span>
          <span className={styles.filterCount}>{MODELS.length}</span>
        </button>
      </div>

      <div className={styles.sidebarScroll} data-role="scroll" ref={scrollRef}>
        <FilterSections
          active={active}
          openKeys={openKeys}
          locale={locale}
          translate={translate}
          onToggleSection={toggleSection}
          onToggleFilter={toggleFilter}
        />
      </div>

      <FilterRail
        active={active}
        translate={translate}
        expandButtonRef={railToggleRef}
        onExpand={() => onCollapsedChange(false)}
        onSearch={openRailSearch}
        onSelectAll={() => onActiveChange({ type: 'home', value: 'home' })}
        onOpenSection={openRailSection}
      />
    </>
  );
};

export default FilterMenu;
