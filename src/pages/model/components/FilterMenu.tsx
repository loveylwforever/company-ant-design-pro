import {
  AppstoreOutlined,
  CodeSandboxOutlined,
  FileProtectOutlined,
  GlobalOutlined,
  RightOutlined,
  SearchOutlined,
  TagsOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { Input, Tooltip } from 'antd';
import React from 'react';
import {
  FRAMEWORK_COUNTS,
  LANGUAGE_COUNTS,
  LANGUAGE_ICONS,
  LICENSE_COUNTS,
  ORG_COUNTS,
  TASK_COUNTS,
  TASK_ICONS,
} from '../constants';
import {
  FRAMEWORKS,
  LANGUAGE_LABELS,
  LANGUAGES,
  LICENSE_LABELS,
  LICENSES,
  MODELS,
  ORGS,
  TASK_LABELS,
  TASKS,
} from '../data';
import { useStyles } from '../style';
import type { ActiveFilter, FilterType, Locale, Translate } from '../types';

interface FilterMenuProps {
  query: string;
  active: ActiveFilter;
  openKeys: string[];
  locale: Locale;
  translate: Translate;
  onQueryChange: (query: string) => void;
  onActiveChange: (filter: ActiveFilter) => void;
  onOpenKeysChange: (keys: string[]) => void;
}

interface FilterSectionProps {
  sectionKey: string;
  title: string;
  icon: React.ReactNode;
  count: number;
  open: boolean;
  onToggle: (key: string) => void;
  children: React.ReactNode;
}

const FilterSection: React.FC<FilterSectionProps> = ({
  sectionKey,
  title,
  icon,
  count,
  open,
  onToggle,
  children,
}) => {
  const { styles } = useStyles();

  return (
    <section className={styles.filterSection}>
      <button
        type="button"
        className={styles.sectionToggle}
        aria-expanded={open}
        onClick={() => onToggle(sectionKey)}
      >
        <span className={styles.sectionToggleLeft}>
          {icon}
          <span>{title}</span>
        </span>
        <span className={styles.sectionToggleRight}>
          <span>{count}</span>
          <RightOutlined
            className={`${styles.sectionArrow} ${open ? styles.sectionArrowOpen : ''}`}
          />
        </span>
      </button>
      {open && children}
    </section>
  );
};

const FilterMenu: React.FC<FilterMenuProps> = ({
  query,
  active,
  openKeys,
  locale,
  translate,
  onQueryChange,
  onActiveChange,
  onOpenKeysChange,
}) => {
  const { styles } = useStyles();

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

  const isSectionOpen = (key: string) => openKeys.includes(key);

  return (
    <>
      <div className={styles.sidebarHeader}>
        <Input
          prefix={<SearchOutlined />}
          placeholder={translate('pages.model.search', '搜索模型')}
          allowClear
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />

        <button
          type="button"
          className={`${styles.sidebarAllBtn} ${active.type === 'home' ? styles.filterRowActive : ''}`}
          aria-pressed={active.type === 'home'}
          onClick={() => onActiveChange({ type: 'home', value: 'home' })}
        >
          <span className={styles.filterRowIcon}>
            <AppstoreOutlined />
          </span>
          <span className={styles.filterRowText}>
            {translate('pages.model.nav.all', '全部模型')}
          </span>
          <span className={styles.filterCount}>{MODELS.length}</span>
        </button>
      </div>

      <div className={styles.sidebarScroll}>
        <FilterSection
          sectionKey="task"
          title={translate('pages.model.nav.tasks', '任务')}
          icon={<TagsOutlined />}
          count={TASKS.length}
          open={isSectionOpen('task')}
          onToggle={toggleSection}
        >
          <div className={styles.filterList}>
            {TASKS.map((task) => {
              const isActive = active.type === 'task' && active.value === task;
              return (
                <button
                  key={task}
                  type="button"
                  className={`${styles.filterRow} ${isActive ? styles.filterRowActive : ''}`}
                  aria-pressed={isActive}
                  onClick={() => toggleFilter('task', task)}
                >
                  <span className={styles.filterRowIcon}>
                    {TASK_ICONS[TASK_LABELS[task].icon]}
                  </span>
                  <span className={styles.filterRowText}>
                    {TASK_LABELS[task][locale]}
                  </span>
                  <span className={styles.filterCount}>
                    {TASK_COUNTS[task] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </FilterSection>

        <FilterSection
          sectionKey="language"
          title={translate('pages.model.nav.languages', '语言')}
          icon={<GlobalOutlined />}
          count={LANGUAGES.length}
          open={isSectionOpen('language')}
          onToggle={toggleSection}
        >
          <div className={styles.chipGroup}>
            {LANGUAGES.map((language) => {
              const isActive =
                active.type === 'language' && active.value === language;
              return (
                <button
                  key={language}
                  type="button"
                  className={`${styles.filterChip} ${isActive ? styles.filterChipActive : ''}`}
                  aria-pressed={isActive}
                  onClick={() => toggleFilter('language', language)}
                >
                  {LANGUAGE_ICONS[LANGUAGE_LABELS[language].icon]}
                  <span>{LANGUAGE_LABELS[language][locale]}</span>
                  <span className={styles.filterCount}>
                    {LANGUAGE_COUNTS[language] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </FilterSection>

        <FilterSection
          sectionKey="org"
          title={translate('pages.model.nav.orgs', '组织')}
          icon={<TeamOutlined />}
          count={ORGS.length}
          open={isSectionOpen('org')}
          onToggle={toggleSection}
        >
          <div className={styles.orgGrid}>
            {ORGS.map((org) => {
              const isActive = active.type === 'org' && active.value === org.id;
              return (
                <Tooltip key={org.id} title={org.name} mouseEnterDelay={0.4}>
                  <button
                    type="button"
                    className={`${styles.orgCell} ${isActive ? styles.orgActive : ''}`}
                    aria-pressed={isActive}
                    onClick={() => toggleFilter('org', org.id)}
                  >
                    <span
                      className={styles.orgAvatar}
                      style={{
                        background: `linear-gradient(135deg, ${org.color}, ${org.color}cc)`,
                      }}
                    >
                      {org.shortName}
                    </span>
                    <span className={styles.orgName}>{org.name}</span>
                    <span className={styles.orgCount}>
                      {ORG_COUNTS[org.id] ?? 0}
                    </span>
                  </button>
                </Tooltip>
              );
            })}
          </div>
        </FilterSection>

        <FilterSection
          sectionKey="library"
          title={translate('pages.model.nav.libraries', '框架')}
          icon={<CodeSandboxOutlined />}
          count={FRAMEWORKS.length}
          open={isSectionOpen('library')}
          onToggle={toggleSection}
        >
          <div className={styles.chipGroup}>
            {FRAMEWORKS.map((framework) => {
              const isActive =
                active.type === 'library' && active.value === framework;
              return (
                <button
                  key={framework}
                  type="button"
                  className={`${styles.filterChip} ${isActive ? styles.filterChipActive : ''}`}
                  aria-pressed={isActive}
                  onClick={() => toggleFilter('library', framework)}
                >
                  <span>{framework}</span>
                  <span className={styles.filterCount}>
                    {FRAMEWORK_COUNTS[framework] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </FilterSection>

        <FilterSection
          sectionKey="license"
          title={translate('pages.model.nav.licenses', '协议')}
          icon={<FileProtectOutlined />}
          count={LICENSES.length}
          open={isSectionOpen('license')}
          onToggle={toggleSection}
        >
          <div className={styles.chipGroup}>
            {LICENSES.map((license) => {
              const isActive =
                active.type === 'license' && active.value === license;
              return (
                <button
                  key={license}
                  type="button"
                  className={`${styles.filterChip} ${isActive ? styles.filterChipActive : ''}`}
                  aria-pressed={isActive}
                  onClick={() => toggleFilter('license', license)}
                >
                  <span>{LICENSE_LABELS[license].label}</span>
                  <span className={styles.filterCount}>
                    {LICENSE_COUNTS[license] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </FilterSection>
      </div>
    </>
  );
};

export default FilterMenu;
