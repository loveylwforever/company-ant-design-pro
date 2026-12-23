import {
  AppstoreOutlined,
  CodeSandboxOutlined,
  FileProtectOutlined,
  GlobalOutlined,
  MenuUnfoldOutlined,
  SearchOutlined,
  TagsOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { Tooltip } from 'antd';
import React from 'react';
import { useStyles } from '../style';
import type { ActiveFilter, Translate } from '../types';

interface FilterRailProps {
  active: ActiveFilter;
  translate: Translate;
  expandButtonRef: React.RefObject<HTMLButtonElement | null>;
  onExpand: () => void;
  onSearch: () => void;
  onSelectAll: () => void;
  onOpenSection: (key: string) => void;
}

const FilterRail: React.FC<FilterRailProps> = ({
  active,
  translate,
  expandButtonRef,
  onExpand,
  onSearch,
  onSelectAll,
  onOpenSection,
}) => {
  const { styles } = useStyles();

  const expandLabel = translate('pages.model.filter.expand', '展开筛选');
  const searchLabel = translate('pages.model.search', '搜索模型');
  const allLabel = translate('pages.model.nav.all', '全部模型');

  const sections = [
    {
      key: 'task',
      title: translate('pages.model.nav.tasks', '任务'),
      icon: <TagsOutlined />,
    },
    {
      key: 'language',
      title: translate('pages.model.nav.languages', '语言'),
      icon: <GlobalOutlined />,
    },
    {
      key: 'org',
      title: translate('pages.model.nav.orgs', '组织'),
      icon: <TeamOutlined />,
    },
    {
      key: 'library',
      title: translate('pages.model.nav.libraries', '框架'),
      icon: <CodeSandboxOutlined />,
    },
    {
      key: 'license',
      title: translate('pages.model.nav.licenses', '协议'),
      icon: <FileProtectOutlined />,
    },
  ];

  return (
    <div className={styles.sidebarRail} data-role="rail">
      <Tooltip title={expandLabel} placement="right">
        <button
          ref={expandButtonRef}
          type="button"
          className={styles.railButton}
          aria-label={expandLabel}
          aria-expanded={false}
          aria-controls="model-filter-panel"
          onClick={onExpand}
        >
          <MenuUnfoldOutlined />
        </button>
      </Tooltip>

      <Tooltip title={searchLabel} placement="right">
        <button
          type="button"
          className={styles.railButton}
          aria-label={searchLabel}
          onClick={onSearch}
        >
          <SearchOutlined />
        </button>
      </Tooltip>

      <span className={styles.railDivider} />

      <Tooltip title={allLabel} placement="right">
        <button
          type="button"
          className={`${styles.railButton} ${active.type === 'home' ? styles.railButtonActive : ''}`}
          aria-label={allLabel}
          aria-pressed={active.type === 'home'}
          onClick={onSelectAll}
        >
          <AppstoreOutlined />
        </button>
      </Tooltip>

      <span className={styles.railDivider} />

      {sections.map((section) => {
        const isActive = active.type === section.key;
        return (
          <Tooltip key={section.key} title={section.title} placement="right">
            <button
              type="button"
              className={`${styles.railButton} ${isActive ? styles.railButtonActive : ''}`}
              aria-label={section.title}
              aria-pressed={isActive}
              onClick={() => onOpenSection(section.key)}
            >
              {section.icon}
            </button>
          </Tooltip>
        );
      })}
    </div>
  );
};

export default FilterRail;
