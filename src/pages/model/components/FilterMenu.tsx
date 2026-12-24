import {
  AppstoreOutlined,
  MenuFoldOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import type { InputRef } from 'antd';
import { Input, Tooltip } from 'antd';
import clsx from 'clsx';
import React, { useEffect, useRef, useState } from 'react';
import type { FilterCounts } from '../constants';
import { useStyles } from '../style';
import type { ActiveFilter, FilterType, Locale, Translate } from '../types';
import FilterRail from './FilterRail';
import FilterSections from './FilterSections';

interface FilterMenuProps {
  total: number;
  counts: FilterCounts;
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

/* 组卡片之间的固定间距（与 style.ts 中 filterSection 的 margin-top 保持一致） */
const SECTION_GAP = 12;
/* 余量均摊到每个间隙的上限：超过则说明分组收起较多，改为整体向上吸附 */
const MAX_SPREAD_EXTRA = 34;

const FilterMenu: React.FC<FilterMenuProps> = ({
  total,
  counts,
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
  // 内容接近满屏时才把余量摊进组间距，收起较多分组时整体吸附到顶部
  const [spread, setSpread] = useState(true);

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
    const el = scrollRef.current;
    if (!el || collapsed) return;

    const measure = () => {
      const sections = Array.from(
        el.querySelectorAll<HTMLElement>(':scope > section'),
      );
      if (sections.length < 2) {
        setSpread(false);
        return;
      }
      const contentHeight =
        sections.reduce(
          (sum, section) => sum + section.getBoundingClientRect().height,
          0,
        ) +
        SECTION_GAP * (sections.length - 1);
      const perGap = (el.clientHeight - contentHeight) / (sections.length - 1);
      setSpread(perGap > 2 && perGap <= MAX_SPREAD_EXTRA);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    for (const section of el.querySelectorAll<HTMLElement>(
      ':scope > section',
    )) {
      observer.observe(section);
    }
    return () => observer.disconnect();
  }, [collapsed, openKeys]);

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
          className={clsx(
            styles.sidebarAllBtn,
            active.type === 'home' && styles.filterRowActive,
          )}
          aria-pressed={active.type === 'home'}
          onClick={() => onActiveChange({ type: 'home', value: 'home' })}
        >
          <span
            className={clsx(
              styles.sectionIcon,
              active.type === 'home' && styles.sectionIconActive,
            )}
            aria-hidden
          >
            <AppstoreOutlined />
          </span>
          <span className={styles.filterRowText}>{allLabel}</span>
          <span className={styles.sectionCount}>{total}</span>
        </button>
      </div>

      <div
        className={clsx(
          styles.sidebarScroll,
          spread && styles.sidebarScrollSpread,
        )}
        data-role="scroll"
        data-spread={spread ? 'true' : 'false'}
        ref={scrollRef}
      >
        <FilterSections
          counts={counts}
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
