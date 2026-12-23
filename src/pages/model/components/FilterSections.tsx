import {
  CodeSandboxOutlined,
  FileProtectOutlined,
  GlobalOutlined,
  TagsOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { Tooltip } from 'antd';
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
  ORGS,
  TASK_LABELS,
  TASKS,
} from '../data';
import { useStyles } from '../style';
import type { ActiveFilter, FilterType, Locale, Translate } from '../types';
import FilterSection from './FilterSection';

interface FilterSectionsProps {
  active: ActiveFilter;
  openKeys: string[];
  locale: Locale;
  translate: Translate;
  onToggleSection: (key: string) => void;
  onToggleFilter: (type: Exclude<FilterType, 'home'>, value: string) => void;
}

const FilterSections: React.FC<FilterSectionsProps> = ({
  active,
  openKeys,
  locale,
  translate,
  onToggleSection,
  onToggleFilter,
}) => {
  const { styles } = useStyles();
  const isSectionOpen = (key: string) => openKeys.includes(key);

  return (
    <>
      <FilterSection
        sectionKey="task"
        title={translate('pages.model.nav.tasks', '任务')}
        icon={<TagsOutlined />}
        count={TASKS.length}
        open={isSectionOpen('task')}
        highlight={active.type === 'task'}
        onToggle={onToggleSection}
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
                onClick={() => onToggleFilter('task', task)}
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
        highlight={active.type === 'language'}
        onToggle={onToggleSection}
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
                onClick={() => onToggleFilter('language', language)}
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
        highlight={active.type === 'org'}
        onToggle={onToggleSection}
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
                  onClick={() => onToggleFilter('org', org.id)}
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
        highlight={active.type === 'library'}
        onToggle={onToggleSection}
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
                onClick={() => onToggleFilter('library', framework)}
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
        highlight={active.type === 'license'}
        onToggle={onToggleSection}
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
                onClick={() => onToggleFilter('license', license)}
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
    </>
  );
};

export default FilterSections;
