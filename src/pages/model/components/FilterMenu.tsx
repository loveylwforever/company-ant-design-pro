import {
  AppstoreOutlined,
  FileTextOutlined,
  GlobalOutlined,
  HomeOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Input, Menu } from 'antd';
import React, { useMemo } from 'react';
import {
  FRAMEWORK_COUNTS,
  isFilterType,
  isValidFilterValue,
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
import type { ActiveFilter, Locale, Translate } from '../types';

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
  const selectedKey =
    active.type === 'home' ? 'home' : `${active.type}:${active.value}`;

  const menuItems: MenuProps['items'] = useMemo(
    () => [
      {
        key: 'home',
        icon: <HomeOutlined />,
        label: translate('pages.model.nav.home', '首页'),
      },
      {
        key: 'task',
        icon: <AppstoreOutlined />,
        label: translate('pages.model.nav.tasks', '任务'),
        children: TASKS.map((task) => ({
          key: `task:${task}`,
          label: (
            <span className={styles.menuItemLabel}>
              <span className={styles.menuItemIcon}>
                {TASK_ICONS[TASK_LABELS[task].icon]}
              </span>
              <span className={styles.menuItemText}>
                {TASK_LABELS[task][locale]}
              </span>
              <span className={styles.orgCount}>{TASK_COUNTS[task] ?? 0}</span>
            </span>
          ),
        })),
      },
      {
        key: 'library',
        icon: <FileTextOutlined />,
        label: translate('pages.model.nav.libraries', '框架'),
        children: FRAMEWORKS.map((framework) => ({
          key: `library:${framework}`,
          label: (
            <span className={styles.menuItemLabel}>
              <span className={styles.menuItemIcon} />
              <span className={styles.menuItemText}>{framework}</span>
              <span className={styles.orgCount}>
                {FRAMEWORK_COUNTS[framework] ?? 0}
              </span>
            </span>
          ),
        })),
      },
      {
        key: 'language',
        icon: <GlobalOutlined />,
        label: translate('pages.model.nav.languages', '语言'),
        children: LANGUAGES.map((language) => ({
          key: `language:${language}`,
          label: (
            <span className={styles.menuItemLabel}>
              <span className={styles.menuItemIcon}>
                {LANGUAGE_ICONS[LANGUAGE_LABELS[language].icon]}
              </span>
              <span className={styles.menuItemText}>
                {LANGUAGE_LABELS[language][locale]}
              </span>
              <span className={styles.orgCount}>
                {LANGUAGE_COUNTS[language] ?? 0}
              </span>
            </span>
          ),
        })),
      },
      {
        key: 'license',
        icon: <FileTextOutlined />,
        label: translate('pages.model.nav.licenses', '协议'),
        children: LICENSES.map((license) => ({
          key: `license:${license}`,
          label: (
            <span className={styles.menuItemLabel}>
              <span className={styles.menuItemIcon} />
              <span className={styles.menuItemText}>
                {LICENSE_LABELS[license].label}
              </span>
              <span className={styles.orgCount}>
                {LICENSE_COUNTS[license] ?? 0}
              </span>
            </span>
          ),
        })),
      },
    ],
    [
      locale,
      styles.menuItemIcon,
      styles.menuItemLabel,
      styles.menuItemText,
      styles.orgCount,
      translate,
    ],
  );

  const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
    if (key === 'home') {
      onActiveChange({ type: 'home', value: 'home' });
      return;
    }

    const [type, value] = key.split(':');
    if (!isFilterType(type) || !isValidFilterValue(type, value)) return;

    onActiveChange({ type, value });
  };

  return (
    <>
      <Input
        className={styles.sidebarSearch}
        prefix={<SearchOutlined />}
        placeholder={translate('pages.model.search', '搜索模型')}
        allowClear
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
      />

      <Menu
        className={styles.menu}
        mode="inline"
        inlineIndent={16}
        selectedKeys={[selectedKey]}
        openKeys={openKeys}
        onOpenChange={onOpenKeysChange}
        onClick={handleMenuClick}
        items={menuItems}
      />

      <div className={styles.sidebarSection}>
        <div className={styles.sidebarTitle}>
          <span>{translate('pages.model.nav.orgs', '组织')}</span>
          <span>{ORGS.length}</span>
        </div>
        <div className={styles.orgList}>
          {ORGS.map((org) => {
            const isActive = active.type === 'org' && active.value === org.id;
            return (
              <button
                key={org.id}
                type="button"
                className={`${styles.orgItem} ${isActive ? styles.orgActive : ''}`}
                onClick={() =>
                  onActiveChange(
                    isActive
                      ? { type: 'home', value: 'home' }
                      : { type: 'org', value: org.id },
                  )
                }
              >
                <span
                  className={styles.orgAvatar}
                  style={{
                    background: `linear-gradient(135deg, ${org.color}, ${org.color}cc)`,
                  }}
                >
                  {org.shortName}
                </span>
                <span className={styles.orgInfo}>
                  <span className={styles.orgName}>{org.name}</span>
                  <span className={styles.orgCount}>
                    {ORG_COUNTS[org.id] ?? 0}{' '}
                    {translate('pages.model.unit.models', '个模型')}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default FilterMenu;
