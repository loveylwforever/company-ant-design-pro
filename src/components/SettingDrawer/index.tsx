import {
  CheckOutlined,
  CloseOutlined,
  CopyOutlined,
  NotificationOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import type { ProSettings } from '@ant-design/pro-components';
import { useIntl } from '@umijs/max';
import { Button, Drawer, message, Segmented, Switch, Tooltip } from 'antd';
import { createStyles } from 'antd-style';
import clsx from 'clsx';
import type { ReactNode } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import defaultSettings from '../../../config/defaultSettings';

type DrawerSettings = {
  navTheme?: 'realDark' | 'light';
  layout?: 'side' | 'top' | 'mix';
  contentWidth?: 'Fixed' | 'Fluid';
  fixedHeader?: boolean;
  fixSiderbar?: boolean;
  colorPrimary?: string;
  colorWeak?: boolean;
  splitMenus?: boolean;
  siderMenuType?: 'sub' | 'group';
  [key: string]: unknown;
};

type Translate = (id: string, defaultMessage: string) => string;

type PreviewVariant =
  | 'light'
  | 'dark'
  | 'side'
  | 'top'
  | 'mix'
  | 'sub'
  | 'group';

interface SettingDrawerProps {
  collapse?: boolean;
  onCollapseChange?: (open: boolean) => void;
  settings?: Partial<ProSettings>;
  onSettingChange?: (settings: Partial<ProSettings>) => void;
  enableDarkTheme?: boolean;
}

const COLOR_LIST = [
  { key: 'techBlue', color: '#1677ff' },
  { key: 'daybreak', color: '#1890ff' },
  { key: 'dust', color: '#f5222d' },
  { key: 'volcano', color: '#fa541c' },
  { key: 'sunset', color: '#faad14' },
  { key: 'cyan', color: '#13c2c2' },
  { key: 'green', color: '#52c41a' },
  { key: 'geekblue', color: '#2f54eb' },
  { key: 'purple', color: '#722ed1' },
] as const;

const NAV_MODES = ['side', 'top', 'mix'] as const;
const NAV_MODE_LABELS = {
  side: '侧边导航',
  top: '顶部导航',
  mix: '混合导航',
};
const NAV_MODE_HINTS = {
  side: '适合多层级菜单',
  top: '内容空间更开阔',
  mix: '兼顾层级与空间',
};
const SIDER_TYPES = ['sub', 'group'] as const;
const REGIONAL_ITEMS = ['header', 'footer', 'menu', 'menuHeader'] as const;

const useStyles = createStyles(({ token }) => ({
  handle: {
    position: 'fixed',
    top: 240,
    right: 0,
    zIndex: 998,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 44,
    height: 44,
    padding: 0,
    color: '#fff',
    fontSize: 18,
    background: token.colorPrimary,
    border: 0,
    borderRadius: `${token.borderRadiusLG}px 0 0 ${token.borderRadiusLG}px`,
    boxShadow: '0 8px 24px rgba(15, 23, 42, 0.18)',
    cursor: 'pointer',
    transition: 'background 0.2s, opacity 0.2s, transform 0.2s',
    '&:hover': {
      background: token.colorPrimaryActive,
      transform: 'translateX(-2px)',
    },
  },
  drawer: {
    '& button:focus, & button:focus-visible': {
      outline: 'none',
      boxShadow: 'none',
    },
    '& .ant-btn, & .ant-btn:hover, & .ant-btn:active, & .ant-btn:focus, & .ant-btn:focus-visible':
      {
        outline: 'none',
        boxShadow: 'none',
      },
    '& .ant-segmented-item-selected, & .ant-segmented-item:focus-visible': {
      boxShadow: 'none',
    },
    '& .ant-drawer-close': {
      position: 'absolute',
      insetBlockStart: '50%',
      insetInlineStart: token.paddingXS,
      margin: 0,
      color: token.colorTextSecondary,
      fontSize: 16,
      transform: 'translateY(-50%)',
      '&:hover': {
        color: token.colorText,
        background: token.colorFillTertiary,
      },
    },
    '& .ant-drawer-header': {
      position: 'relative',
      padding: '10px 12px 8px',
      borderBottom: `1px solid ${token.colorBorderSecondary}`,
    },
    '& .ant-drawer-body': {
      padding: token.paddingXS,
      background: token.colorBgLayout,
    },
    '& .ant-drawer-header-title': {
      paddingInlineStart: token.paddingXL,
    },
  },
  headerTitle: {
    color: token.colorTextHeading,
    fontSize: 15,
    fontWeight: 600,
    lineHeight: '22px',
  },
  headerSubtitle: {
    marginTop: 2,
    color: token.colorTextTertiary,
    fontSize: 11,
    lineHeight: '16px',
  },
  drawerFooter: {
    padding: '10px 12px 12px',
    background: token.colorBgContainer,
    borderTop: `1px solid ${token.colorBorderSecondary}`,
  },
  footerInner: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  footerHint: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 6,
    color: token.colorTextTertiary,
    fontSize: 11,
    lineHeight: '16px',
  },
  footerIcon: {
    marginTop: 2,
    color: token.colorWarning,
  },
  copyButton: {
    height: 38,
    borderRadius: 9,
    fontWeight: 600,
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: token.paddingXS,
    padding: token.paddingSM,
  },
  section: {
    '& + &': {
      paddingTop: 8,
      borderTop: `1px solid ${token.colorBorderSecondary}`,
    },
  },
  sectionHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  sectionIndex: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 22,
    height: 20,
    padding: '0 5px',
    color: token.colorPrimary,
    fontSize: 10,
    fontWeight: 700,
    background: token.colorPrimaryBg,
    borderRadius: 5,
  },
  sectionTitle: {
    margin: 0,
    color: token.colorTextHeading,
    fontSize: 13,
    fontWeight: 600,
    lineHeight: '20px',
  },
  cardGrid2: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: 6,
  },
  cardGrid3: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: 4,
  },
  card: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    width: '100%',
    padding: '2px 2px 4px',
    color: token.colorText,
    textAlign: 'center',
    background: token.colorBgContainer,
    border: `1px solid ${token.colorBorderSecondary}`,
    borderRadius: 9,
    cursor: 'pointer',
    transition: 'border-color 0.2s, background 0.2s',
    '&:hover': {
      borderColor: token.colorPrimaryBorder,
    },
  },
  cardLeft: {
    textAlign: 'left',
  },
  cardSelected: {
    background: token.colorPrimaryBg,
    borderColor: token.colorPrimary,
  },
  cardLabel: {
    color: token.colorTextHeading,
    fontSize: 11,
    fontWeight: 600,
    lineHeight: '16px',
  },
  cardHint: {
    color: token.colorTextTertiary,
    fontSize: 10,
    lineHeight: '14px',
  },
  cardCheck: {
    position: 'absolute',
    top: -6,
    right: -6,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 18,
    height: 18,
    color: '#fff',
    fontSize: 10,
    background: token.colorPrimary,
    borderRadius: '50%',
  },
  thumb: {
    position: 'relative',
    height: 56,
    overflow: 'hidden',
    background: token.colorBgContainer,
    border: `1px solid ${token.colorBorderSecondary}`,
    borderRadius: 7,
    '& > span': {
      position: 'absolute',
      display: 'block',
      boxSizing: 'border-box',
    },
    '& > span:first-child': {
      top: 0,
      bottom: 0,
      left: 0,
      width: '28%',
      background: '#001529',
    },
    '& > span:first-child > i': {
      display: 'block',
      width: '70%',
      height: 3,
      margin: '7px auto',
      background: 'rgba(255, 255, 255, 0.5)',
      borderRadius: 2,
    },
    '& > span:nth-child(2)': {
      top: 0,
      right: 0,
      left: '28%',
      height: '28%',
      background: '#f0f2f5',
      borderBottom: `1px solid ${token.colorBorderSecondary}`,
    },
    '& > span:nth-child(3)': {
      top: '28%',
      right: 0,
      bottom: 0,
      left: '28%',
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      padding: 6,
      background: '#fff',
    },
    '& > span:nth-child(3) > i': {
      display: 'block',
      width: '100%',
      height: 4,
      background: '#e5e7eb',
      borderRadius: 2,
    },
    '& > span:nth-child(3) > i:nth-child(2)': {
      width: '72%',
    },
    '& > span:nth-child(3) > i:nth-child(3)': {
      width: '48%',
    },
  },
  previewThemeLight: {
    '& > span:first-child, & > span:nth-child(2)': {
      background: '#fff',
    },
    '& > span:first-child': {
      borderRight: `1px solid ${token.colorBorderSecondary}`,
    },
    '& > span:first-child > i': {
      background: '#d9d9d9',
    },
  },
  previewThemeDark: {
    '& > span:first-child': {
      background: '#111827',
    },
    '& > span:nth-child(2)': {
      background: '#1f2937',
      borderBottomColor: '#374151',
    },
    '& > span:nth-child(3)': {
      background: '#e5e7eb',
    },
    '& > span:nth-child(3) > i': {
      background: '#cbd5e1',
    },
  },
  previewLayoutSide: {},
  previewLayoutTop: {
    '& > span:first-child': {
      display: 'none',
    },
    '& > span:nth-child(2)': {
      left: 0,
      background: '#001529',
      borderBottomColor: '#001529',
    },
    '& > span:nth-child(3)': {
      left: 0,
    },
  },
  previewLayoutMix: {
    '& > span:first-child': {
      top: '28%',
    },
    '& > span:nth-child(2)': {
      left: 0,
      background: '#001529',
      borderBottomColor: '#001529',
    },
  },
  previewMenuSub: {
    '& > span:first-child > i:nth-child(2)': {
      width: '55%',
      marginLeft: 12,
    },
    '& > span:first-child > i:nth-child(3)': {
      width: '45%',
      marginLeft: 12,
    },
  },
  previewMenuGroup: {
    '& > span:first-child > i:first-child': {
      width: '85%',
      background: 'rgba(255, 255, 255, 0.85)',
    },
    '& > span:first-child > i:nth-child(2)': {
      width: '55%',
      marginLeft: 12,
    },
    '& > span:first-child > i:nth-child(3)': {
      width: '45%',
      marginLeft: 12,
    },
  },
  colorsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(9, minmax(0, 1fr))',
    gap: 4,
    justifyItems: 'center',
  },
  colorSwatch: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
    padding: 0,
    color: '#fff',
    fontSize: 12,
    border: '2px solid transparent',
    borderRadius: 8,
    cursor: 'pointer',
  },
  colorCaption: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
    paddingTop: 8,
    borderTop: `1px dashed ${token.colorBorderSecondary}`,
  },
  colorDot: {
    width: 10,
    height: 10,
    borderRadius: '50%',
  },
  colorName: {
    color: token.colorTextSecondary,
    fontSize: 11,
    fontWeight: 600,
  },
  colorHex: {
    marginLeft: 'auto',
    color: token.colorTextTertiary,
    fontSize: 10,
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
    textTransform: 'uppercase',
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    padding: '5px 0',
    '& + &': {
      borderTop: `1px solid ${token.colorBorderSecondary}`,
    },
  },
  rowDisabled: {
    opacity: 0.45,
  },
  rowTitle: {
    color: token.colorText,
    fontSize: 12,
    lineHeight: '18px',
  },
}));

const SettingDrawer: React.FC<SettingDrawerProps> = ({
  collapse,
  onCollapseChange,
  settings,
  onSettingChange,
  enableDarkTheme = true,
}) => {
  const { styles } = useStyles();
  const intl = useIntl();
  const [messageApi, contextHolder] = message.useMessage();
  const [innerOpen, setInnerOpen] = useState(false);
  const settingsRef = useRef<DrawerSettings | null>(null);
  const themeStyleRef = useRef<HTMLStyleElement | null>(null);
  const themeTimerRef = useRef<number | null>(null);
  const open = collapse ?? innerOpen;

  const t: Translate = (id, defaultMessage) =>
    intl.formatMessage({ id, defaultMessage });

  const current = useMemo<DrawerSettings>(
    () => ({ ...defaultSettings, ...settings }),
    [settings],
  );
  settingsRef.current = current;

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const body = document.body;
    if (current.colorWeak) {
      if (body.dataset.proSettingDrawer === undefined) {
        body.dataset.proSettingDrawer = body.style.filter;
      }
      body.style.filter = 'invert(80%)';
    } else if (body.dataset.proSettingDrawer !== undefined) {
      body.style.filter = body.dataset.proSettingDrawer;
      delete body.dataset.proSettingDrawer;
    }
  }, [current.colorWeak]);

  const setOpen = (next: boolean) => {
    if (collapse === undefined) setInnerOpen(next);
    onCollapseChange?.(next);
  };

  const cleanupThemeStyle = () => {
    if (themeTimerRef.current !== null) {
      window.clearTimeout(themeTimerRef.current);
      themeTimerRef.current = null;
    }
    themeStyleRef.current?.remove();
    themeStyleRef.current = null;
  };

  useEffect(() => () => cleanupThemeStyle(), []);

  const commitSettings = (next: DrawerSettings, animateTheme = false) => {
    if (!animateTheme) {
      onSettingChange?.(next as Partial<ProSettings>);
      return;
    }

    cleanupThemeStyle();
    const style = document.createElement('style');
    style.textContent =
      '*, *::before, *::after { transition: none !important; }';
    document.head.appendChild(style);
    themeStyleRef.current = style;

    onSettingChange?.(next as Partial<ProSettings>);

    themeTimerRef.current = window.setTimeout(() => {
      cleanupThemeStyle();
    }, 500);
  };

  const changeSetting = (key: keyof DrawerSettings, value: unknown) => {
    const source = settingsRef.current ?? current;
    const next: DrawerSettings = { ...source, [key]: value };

    if (key === 'layout') {
      next.contentWidth = value === 'top' ? 'Fixed' : 'Fluid';
      if (value !== 'mix') next.splitMenus = false;
      if (value === 'mix') next.navTheme = 'light';
    }

    delete next.menu;
    delete next.title;
    delete next.iconfontUrl;
    delete next.logo;
    delete next.pwa;

    settingsRef.current = next;
    commitSettings(next, key === 'navTheme');
  };

  const copySettings = async () => {
    const payload = { ...current } as Record<string, unknown>;
    for (const key of [
      'colorWeak',
      'menu',
      'title',
      'logo',
      'iconfontUrl',
      'pwa',
    ]) {
      delete payload[key];
    }

    try {
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
      messageApi.success(
        t(
          'app.setting.copyinfo',
          '拷贝成功，请到 config/defaultSettings.js 中替换默认配置',
        ),
      );
    } catch {
      // 浏览器不允许剪贴板时保持静默，和原抽屉行为一致
    }
  };

  const previewVariants: Record<PreviewVariant, string> = {
    light: styles.previewThemeLight,
    dark: styles.previewThemeDark,
    side: styles.previewLayoutSide,
    top: styles.previewLayoutTop,
    mix: styles.previewLayoutMix,
    sub: styles.previewMenuSub,
    group: styles.previewMenuGroup,
  };

  const renderSection = (index: string, title: string, children: ReactNode) => (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <span className={styles.sectionIndex}>{index}</span>
        <h3 className={styles.sectionTitle}>{title}</h3>
      </div>
      {children}
    </section>
  );

  const renderOptionCard = (
    variant: PreviewVariant,
    label: string,
    selected: boolean,
    onClick: () => void,
    hint?: string,
    align: 'center' | 'left' = 'center',
  ) => (
    <button
      type="button"
      className={clsx(
        styles.card,
        selected && styles.cardSelected,
        align === 'left' && styles.cardLeft,
      )}
      aria-pressed={selected}
      onClick={onClick}
    >
      <div className={clsx(styles.thumb, previewVariants[variant])} aria-hidden>
        <span>
          <i />
          <i />
          <i />
        </span>
        <span />
        <span>
          <i />
          <i />
          <i />
        </span>
      </div>
      <span className={styles.cardLabel}>{label}</span>
      {hint ? <span className={styles.cardHint}>{hint}</span> : null}
      {selected ? (
        <span className={styles.cardCheck}>
          <CheckOutlined />
        </span>
      ) : null}
    </button>
  );

  const renderRow = (
    title: string,
    control: ReactNode,
    disabled = false,
    disabledHint = '',
  ) => (
    <Tooltip title={disabled ? disabledHint : ''} placement="left">
      <div className={clsx(styles.row, disabled && styles.rowDisabled)}>
        <span className={styles.rowTitle}>{title}</span>
        {control}
      </div>
    </Tooltip>
  );

  const currentColor =
    COLOR_LIST.find(
      (item) =>
        item.color.toLowerCase() === current.colorPrimary?.toLowerCase(),
    ) ?? COLOR_LIST[0];

  const regionalDisabledHint = t(
    'app.setting.production.hint',
    '配置栏只在开发环境用于预览，生产环境不会展现，请拷贝后手动修改配置文件',
  );

  return (
    <>
      {contextHolder}
      <button
        type="button"
        aria-label={t('app.setting.pagestyle', '整体风格设置')}
        className={styles.handle}
        style={{
          opacity: open ? 0 : 1,
          pointerEvents: open ? 'none' : 'auto',
        }}
        onClick={() => setOpen(!open)}
      >
        {open ? <CloseOutlined /> : <SettingOutlined />}
      </button>

      <Drawer
        className={styles.drawer}
        classNames={{
          footer: styles.drawerFooter,
        }}
        open={open}
        size={380}
        placement="right"
        zIndex={999}
        onClose={() => setOpen(false)}
        title={
          <div>
            <div className={styles.headerTitle}>
              {t('app.setting.pagestyle', '整体风格设置')}
            </div>
            <div className={styles.headerSubtitle}>
              {t('app.setting.drawer.subtitle', '实时预览并复制主题配置')}
            </div>
          </div>
        }
        footer={
          <div className={styles.footerInner}>
            <div className={styles.footerHint}>
              <NotificationOutlined className={styles.footerIcon} />
              <span>
                {t(
                  'app.setting.production.hint',
                  '配置栏只在开发环境用于预览，生产环境不会展现，请拷贝后手动修改配置文件',
                )}
              </span>
            </div>
            <Button
              block
              variant="solid"
              icon={<CopyOutlined />}
              className={styles.copyButton}
              onClick={copySettings}
            >
              {t('app.setting.copy', '拷贝设置')}
            </Button>
          </div>
        }
      >
        <div className={styles.content}>
          {renderSection(
            '01',
            t('app.setting.pagestyle', '整体风格设置'),
            <div className={styles.cardGrid2}>
              {renderOptionCard(
                'light',
                t('app.setting.pagestyle.light', '亮色菜单风格'),
                current.navTheme === 'light',
                () => changeSetting('navTheme', 'light'),
              )}
              {enableDarkTheme
                ? renderOptionCard(
                    'dark',
                    t('app.setting.pagestyle.realdark', '暗色菜单风格'),
                    current.navTheme === 'realDark',
                    () => changeSetting('navTheme', 'realDark'),
                  )
                : null}
            </div>,
          )}

          {renderSection(
            '02',
            t('app.setting.themecolor', '主题色'),
            <>
              <div className={styles.colorsGrid}>
                {COLOR_LIST.map((item) => {
                  const isSelected = currentColor.color === item.color;
                  return (
                    <Tooltip
                      key={item.key}
                      title={t(`app.setting.themecolor.${item.key}`, item.key)}
                    >
                      <button
                        type="button"
                        className={styles.colorSwatch}
                        style={{
                          backgroundColor: item.color,
                          borderColor: isSelected ? item.color : undefined,
                        }}
                        aria-label={t(
                          `app.setting.themecolor.${item.key}`,
                          item.key,
                        )}
                        aria-pressed={isSelected}
                        onClick={() =>
                          changeSetting('colorPrimary', item.color)
                        }
                      >
                        {isSelected ? <CheckOutlined /> : null}
                      </button>
                    </Tooltip>
                  );
                })}
              </div>
              <div className={styles.colorCaption}>
                <span
                  className={styles.colorDot}
                  style={{ backgroundColor: currentColor.color }}
                />
                <span className={styles.colorName}>
                  {t(
                    `app.setting.themecolor.${currentColor.key}`,
                    currentColor.key,
                  )}
                </span>
                <span className={styles.colorHex}>{currentColor.color}</span>
              </div>
            </>,
          )}

          {renderSection(
            '03',
            t('app.setting.navigationmode', '导航模式'),
            <div className={styles.cardGrid3}>
              {NAV_MODES.map((mode) =>
                renderOptionCard(
                  mode,
                  t(
                    `app.setting.navigationmode.${mode}.label`,
                    NAV_MODE_LABELS[mode],
                  ),
                  current.layout === mode,
                  () => changeSetting('layout', mode),
                  t(
                    `app.setting.navigationmode.${mode}.hint`,
                    NAV_MODE_HINTS[mode],
                  ),
                  'left',
                ),
              )}
            </div>,
          )}

          {(current.layout === 'side' || current.layout === 'mix') &&
            renderSection(
              '04',
              t('app.setting.sidermenutype', '侧边菜单类型'),
              <div className={styles.cardGrid2}>
                {SIDER_TYPES.map((type) =>
                  renderOptionCard(
                    type,
                    t(`app.setting.sidermenutype-${type}`, type),
                    current.siderMenuType === type,
                    () => changeSetting('siderMenuType', type),
                    undefined,
                    'left',
                  ),
                )}
              </div>,
            )}

          {renderSection(
            current.layout === 'side' || current.layout === 'mix' ? '05' : '04',
            t('app.setting.layoutsettings', '布局设置'),
            <>
              {renderRow(
                t('app.setting.content-width', '内容区域宽度'),
                <Segmented
                  size="small"
                  block
                  value={current.contentWidth ?? 'Fluid'}
                  options={[
                    {
                      label: t('app.setting.content-width.fixed', '定宽'),
                      value: 'Fixed',
                      disabled: current.layout === 'side',
                    },
                    {
                      label: t('app.setting.content-width.fluid', '流式'),
                      value: 'Fluid',
                    },
                  ]}
                  onChange={(value) =>
                    changeSetting('contentWidth', value as 'Fixed' | 'Fluid')
                  }
                />,
              )}
              {renderRow(
                t('app.setting.fixedheader', '固定 Header'),
                <Switch
                  size="small"
                  checked={!!current.fixedHeader}
                  onChange={(checked) => changeSetting('fixedHeader', checked)}
                />,
              )}
              {renderRow(
                t('app.setting.fixedsidebar', '固定侧边菜单'),
                <Switch
                  size="small"
                  checked={!!current.fixSiderbar}
                  onChange={(checked) => changeSetting('fixSiderbar', checked)}
                />,
                current.layout === 'top',
                t('app.setting.fixedsidebar.hint', '侧边菜单布局时可配置'),
              )}
              {renderRow(
                t('app.setting.splitMenus', '自动分割菜单'),
                <Switch
                  size="small"
                  checked={!!current.splitMenus}
                  onChange={(checked) => changeSetting('splitMenus', checked)}
                />,
                current.layout !== 'mix',
                regionalDisabledHint,
              )}
            </>,
          )}

          {renderSection(
            current.layout === 'side' || current.layout === 'mix' ? '06' : '05',
            t('app.setting.regionalsettings', '内容区域'),
            REGIONAL_ITEMS.map((key) => {
              const renderKey = `${key}Render` as keyof DrawerSettings;
              return renderRow(
                t(`app.setting.regionalsettings.${key}`, key),
                <Switch
                  size="small"
                  checked={current[renderKey] !== false}
                  onChange={(checked) =>
                    changeSetting(renderKey, checked ? undefined : false)
                  }
                />,
              );
            }),
          )}

          {renderSection(
            current.layout === 'side' || current.layout === 'mix' ? '07' : '06',
            t('app.setting.othersettings', '其他设置'),
            renderRow(
              t('app.setting.weakmode', '色弱模式'),
              <Switch
                size="small"
                checked={!!current.colorWeak}
                onChange={(checked) => changeSetting('colorWeak', checked)}
              />,
            ),
          )}
        </div>
      </Drawer>
    </>
  );
};

export default SettingDrawer;
