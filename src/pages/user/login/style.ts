import { createStyles } from 'antd-style';

export type LoginLayout = 'left' | 'center' | 'right';

export const useStyles = createStyles(({ token }) => {
  return {
    action: {
      marginLeft: '8px',
      color: 'rgba(0, 0, 0, 0.2)',
      fontSize: '24px',
      verticalAlign: 'middle',
      cursor: 'pointer',
      transition: 'color 0.3s',
      '&:hover': {
        color: token.colorPrimaryActive,
      },
    },
    toolbar: {
      position: 'fixed',
      top: 16,
      right: 16,
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      gap: 8,
    },
    toolButton: {
      width: 42,
      height: 42,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: token.borderRadius,
      color: token.colorTextSecondary,
      '&:hover': {
        backgroundColor: token.colorBgTextHover,
      },
    },
    lang: {
      width: 42,
      height: 42,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: token.borderRadius,
      '&:hover': {
        backgroundColor: token.colorBgTextHover,
      },
    },
    container: {
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      '@supports (height: 100dvh)': {
        height: '100dvh',
      },
      overflow: 'hidden',
      overscrollBehavior: 'none',
      background: `linear-gradient(135deg, ${token.colorBgLayout} 0%, ${token.colorBgContainer} 100%)`,
      '& .ant-pro-form-login-container': {
        overflow: 'hidden',
        overscrollBehavior: 'none',
      },
    },
    main: {
      flex: 1,
      minHeight: 0,
      display: 'flex',
      overflow: 'hidden',
      overscrollBehavior: 'none',
    },
    panel: {
      display: 'flex',
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      overscrollBehavior: 'none',
      background: token.colorBgContainer,
    },
    panelCenter: {
      background: 'transparent',
    },
    panelLeft: {
      flexDirection: 'row-reverse',
    },
    panelRight: {
      flexDirection: 'row',
    },
    brand: {
      position: 'relative',
      flex: 1,
      minWidth: 0,
      overflow: 'hidden',
      color: '#fff',
      backgroundImage: `radial-gradient(circle at 18% 22%, rgba(255, 255, 255, 0.2), transparent 34%), linear-gradient(135deg, ${token.colorPrimary} 0%, #2f54eb 100%)`,
      '@media (max-width: 900px)': {
        display: 'none',
      },
    },
    brandInner: {
      position: 'relative',
      zIndex: 1,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      height: '100%',
      padding: '32px 48px',
    },
    brandHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontSize: 16,
      fontWeight: 600,
    },
    brandLogo: {
      width: 32,
      height: 32,
    },
    brandBody: {
      maxWidth: 420,
    },
    brandTag: {
      display: 'inline-block',
      padding: '4px 10px',
      color: 'rgba(255, 255, 255, 0.86)',
      fontSize: 11,
      letterSpacing: 2,
      background: 'rgba(255, 255, 255, 0.16)',
      borderRadius: 999,
    },
    brandTitle: {
      margin: '18px 0 12px',
      fontSize: 32,
      fontWeight: 700,
      lineHeight: 1.3,
    },
    brandDesc: {
      margin: 0,
      color: 'rgba(255, 255, 255, 0.78)',
      fontSize: 14,
      lineHeight: 1.8,
    },
    brandFeatures: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 20,
      marginTop: 28,
    },
    brandFeature: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: 12,
    },
    brandFeatureDot: {
      width: 6,
      height: 6,
      background: token.colorPrimary,
      borderRadius: '50%',
    },
    brandFooter: {
      color: 'rgba(255, 255, 255, 0.55)',
      fontSize: 12,
    },
    formArea: {
      display: 'flex',
      flexShrink: 0,
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
      width: '50%',
      padding: '24px 48px',
      overflow: 'hidden',
      overscrollBehavior: 'none',
      background: token.colorBgContainer,
      '@media (max-width: 900px)': {
        width: '100%',
        padding: '24px 16px',
      },
      '@media (max-height: 700px)': {
        padding: '16px 48px',
      },
    },
    formAreaSide: {
      width: '46%',
    },
    formAreaCenter: {
      width: '100%',
      maxWidth: 'none',
      padding: 0,
      background: 'transparent',
      '@media (max-height: 700px)': {
        padding: 0,
      },
    },
    formContent: {
      width: '100%',
      maxWidth: 400,
    },
  };
});
