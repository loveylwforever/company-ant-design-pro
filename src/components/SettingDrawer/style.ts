import { createStyles } from 'antd-style';

export type DrawerSettings = {
  navTheme?: 'realDark' | 'light';
  layout?: 'side' | 'top' | 'mix';
  contentWidth?: 'Fixed' | 'Fluid';
  fixedHeader?: boolean;
  fixSiderbar?: boolean;
  colorPrimary?: string;
  colorWeak?: boolean;
  splitMenus?: boolean;
  siderMenuType?: 'sub' | 'group';
  /** 页脚显隐：单独用布尔值表达，不要把 footerRender 设成 undefined（会盖掉 app.tsx 的默认渲染） */
  footerVisible?: boolean;
  [key: string]: unknown;
};

export type Translate = (id: string, defaultMessage: string) => string;

export type PreviewVariant =
  | 'light'
  | 'dark'
  | 'side'
  | 'top'
  | 'mix'
  | 'sub'
  | 'group';

export const COLOR_LIST = [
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

export const NAV_MODES = ['side', 'top', 'mix'] as const;
export const NAV_MODE_LABELS = {
  side: '侧边导航',
  top: '顶部导航',
  mix: '混合导航',
};
export const NAV_MODE_HINTS = {
  side: '适合多层级菜单',
  top: '内容空间更开阔',
  mix: '兼顾层级与空间',
};
export const SIDER_TYPES = ['sub', 'group'] as const;
export const REGIONAL_ITEMS = [
  'header',
  'footer',
  'menu',
  'menuHeader',
] as const;

export const useStyles = createStyles(({ token }) => {
  const hairline = `color-mix(in srgb, ${token.colorTextBase} 7%, transparent)`;
  const sectionSurface = `color-mix(in srgb, ${token.colorTextBase} 5.5%, ${token.colorBgLayout})`;
  const softSurface = `color-mix(in srgb, ${token.colorTextBase} 4%, ${token.colorBgContainer})`;
  const cardSurface = `color-mix(in srgb, ${token.colorTextBase} 2.5%, ${token.colorBgContainer})`;

  return {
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
      boxShadow: token.boxShadowSecondary,
      cursor: 'pointer',
      transition: 'background 0.2s, opacity 0.2s, transform 0.2s',
      '&:hover': {
        background: token.colorPrimaryActive,
        transform: 'translateX(-2px)',
      },
      '&:focus-visible': {
        outline: `2px solid ${token.colorPrimaryBorder}`,
        outlineOffset: 2,
      },
    },
    drawer: {
      '& button:focus:not(:focus-visible)': {
        outline: 'none',
      },
      '& button:focus-visible': {
        outline: `2px solid ${token.colorPrimaryBorder}`,
        outlineOffset: 2,
      },
      '& .ant-btn:focus, & .ant-btn:hover, & .ant-btn:active': {
        boxShadow: 'none',
      },
      '& .ant-btn-primary:focus-visible': {
        outline: `2px solid ${token.colorPrimaryBorder}`,
        outlineOffset: 2,
      },
      '& .ant-segmented-item-selected': {
        boxShadow: 'none',
      },
      '& .ant-drawer-content-wrapper': {
        maxWidth: '100vw',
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
        padding: '11px 14px 10px',
        borderBottom: `1px solid ${token.colorBorderSecondary}`,
      },
      '& .ant-drawer-body': {
        padding: '10px 10px 12px',
        background: token.colorBgLayout,
      },
      '& .ant-drawer-header-title': {
        paddingInlineStart: token.paddingXL,
      },
    },
    headerTitle: {
      color: token.colorTextHeading,
      fontSize: 16,
      fontWeight: 650,
      lineHeight: '22px',
    },
    headerSubtitle: {
      marginTop: 2,
      color: token.colorTextTertiary,
      fontSize: 11,
      lineHeight: '16px',
    },
    drawerFooter: {
      padding: '8px 10px 10px',
      background: token.colorBgLayout,
      borderTop: 'none',
    },
    footerInner: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      padding: '8px 10px',
      background: token.colorBgContainer,
      border: `1px solid ${hairline}`,
      borderRadius: 12,
      boxShadow: token.boxShadowTertiary,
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
      height: 34,
      borderRadius: 9,
      fontWeight: 600,
    },
    content: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
    },
    section: {
      padding: 12,
      background: sectionSurface,
      border: `1px solid ${hairline}`,
      borderRadius: 14,
    },
    sectionHeader: {
      marginBottom: 10,
      paddingInline: 2,
    },
    sectionTitle: {
      margin: 0,
      color: token.colorTextHeading,
      fontSize: 14.5,
      fontWeight: 650,
      lineHeight: '21px',
    },
    sectionDesc: {
      margin: '2px 0 0',
      color: token.colorTextSecondary,
      fontSize: 11.5,
      lineHeight: '17px',
    },
    panel: {
      overflow: 'hidden',
      background: token.colorBgContainer,
      border: `1px solid ${hairline}`,
      borderRadius: 11,
      boxShadow: token.boxShadowTertiary,
    },
    subBlock: {
      padding: 12,
    },
    subBlockDivider: {
      borderTop: `1px solid ${token.colorBorderSecondary}`,
    },
    subHeader: {
      marginBottom: 8,
    },
    subTitle: {
      display: 'block',
      color: token.colorTextHeading,
      fontSize: 12.5,
      fontWeight: 600,
      lineHeight: '18px',
    },
    subDesc: {
      display: 'block',
      marginTop: 2,
      color: token.colorTextTertiary,
      fontSize: 11,
      lineHeight: '16px',
    },
    cardGrid2: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      gap: 8,
    },
    cardGrid3: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
      gap: 8,
    },
    card: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      width: '100%',
      padding: 6,
      color: token.colorText,
      textAlign: 'left',
      background: cardSurface,
      border: `1px solid ${hairline}`,
      borderRadius: 11,
      cursor: 'pointer',
      transition:
        'border-color 0.2s, background 0.2s, box-shadow 0.2s, transform 0.2s',
      '&:hover': {
        borderColor: token.colorPrimaryBorder,
        background: `color-mix(in srgb, ${token.colorPrimary} 4%, ${token.colorBgContainer})`,
      },
      '&:focus-visible': {
        outline: `2px solid ${token.colorPrimaryBorder}`,
        outlineOffset: 2,
      },
    },
    cardSelected: {
      background: token.colorPrimaryBg,
      borderColor: token.colorPrimary,
      boxShadow: `0 0 0 1px ${token.colorPrimary}`,
      '&:hover': {
        borderColor: token.colorPrimary,
        background: token.colorPrimaryBg,
      },
    },
    cardLabel: {
      marginTop: 6,
      paddingInline: 2,
      color: token.colorTextHeading,
      fontSize: 12,
      fontWeight: 600,
      lineHeight: '17px',
    },
    cardHint: {
      display: 'block',
      marginTop: 1,
      paddingInline: 2,
      overflow: 'hidden',
      color: token.colorTextTertiary,
      fontSize: 10.5,
      lineHeight: '15px',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
    },
    cardCheck: {
      position: 'absolute',
      top: 12,
      right: 12,
      zIndex: 2,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 20,
      height: 20,
      color: '#fff',
      fontSize: 10,
      background: token.colorPrimary,
      border: '2px solid rgba(255, 255, 255, 0.88)',
      borderRadius: '50%',
      boxShadow: token.boxShadowSecondary,
    },
    thumb: {
      position: 'relative',
      height: 56,
      overflow: 'hidden',
      background: token.colorBgContainer,
      border: `1px solid ${hairline}`,
      borderRadius: 8,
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
      gap: 6,
      justifyItems: 'center',
      padding: '2px 0',
    },
    colorSwatch: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 28,
      height: 28,
      padding: 0,
      color: '#fff',
      fontSize: 12,
      border: 0,
      borderRadius: '50%',
      cursor: 'pointer',
      transition: 'transform 0.2s, outline-color 0.2s',
      '&:hover': {
        transform: 'scale(1.08)',
      },
      '& svg': {
        filter: 'drop-shadow(0 1px 1px rgba(0, 0, 0, 0.25))',
      },
    },
    colorCaption: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginTop: 10,
      paddingTop: 10,
      borderTop: `1px solid ${token.colorBorderSecondary}`,
    },
    colorLabel: {
      color: token.colorTextTertiary,
      fontSize: 11,
      lineHeight: '16px',
    },
    colorDot: {
      width: 9,
      height: 9,
      borderRadius: '50%',
      boxShadow: `0 0 0 2px ${softSurface}`,
    },
    colorName: {
      color: token.colorText,
      fontSize: 12,
      fontWeight: 600,
      lineHeight: '18px',
    },
    colorHex: {
      marginLeft: 'auto',
      padding: '2px 7px',
      color: token.colorTextSecondary,
      fontSize: 10,
      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
      lineHeight: '16px',
      textTransform: 'uppercase',
      background: softSurface,
      borderRadius: 6,
    },
    segmented: {
      '&.ant-segmented': {
        padding: 2,
        borderRadius: 9,
        background: `color-mix(in srgb, ${token.colorTextBase} 6%, ${token.colorBgContainer})`,
        '& .ant-segmented-item': {
          color: token.colorTextSecondary,
          fontSize: 11.5,
          borderRadius: 7,
          transition: 'color 0.2s',
        },
        '& .ant-segmented-item-label': {
          minHeight: 24,
          padding: '0 9px',
          fontWeight: 500,
          lineHeight: '24px',
        },
        '& .ant-segmented-item:hover:not(.ant-segmented-item-selected)': {
          color: token.colorText,
        },
        '& .ant-segmented-item-selected': {
          color: token.colorText,
          fontWeight: 600,
          background: token.colorBgContainer,
          boxShadow: `0 1px 2px color-mix(in srgb, ${token.colorTextBase} 16%, transparent)`,
          '& .ant-segmented-item-label': {
            fontWeight: 600,
          },
        },
        '& .ant-segmented-thumb': {
          borderRadius: 7,
          background: token.colorBgContainer,
          boxShadow: `0 1px 2px color-mix(in srgb, ${token.colorTextBase} 16%, transparent)`,
        },
      },
    },
    row: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      minHeight: 44,
      padding: '10px 12px',
      '& + &': {
        borderTop: `1px solid ${token.colorBorderSecondary}`,
      },
    },
    rowDisabled: {
      opacity: 0.45,
    },
    rowText: {
      flex: 1,
      minWidth: 0,
    },
    rowTitle: {
      color: token.colorText,
      fontSize: 12.5,
      fontWeight: 600,
      lineHeight: '18px',
    },
    rowDesc: {
      marginTop: 2,
      color: token.colorTextTertiary,
      fontSize: 11,
      lineHeight: '15px',
    },
    rowControl: {
      display: 'flex',
      flexShrink: 0,
      alignItems: 'center',
    },
  };
});
