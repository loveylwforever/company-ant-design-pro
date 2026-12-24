import {
  CloseOutlined,
  CopyOutlined,
  NotificationOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import type { ProSettings } from '@ant-design/pro-components';
import { useIntl } from '@umijs/max';
import { Button, Drawer, message } from 'antd';
import { useEffect, useMemo, useRef, useState } from 'react';
import defaultSettings from '../../../config/defaultSettings';
import DrawerContent from './DrawerContent';
import type { DrawerSettings, Translate } from './style';
import { useStyles } from './style';

interface SettingDrawerProps {
  collapse?: boolean;
  onCollapseChange?: (open: boolean) => void;
  settings?: Partial<ProSettings>;
  onSettingChange?: (settings: Partial<ProSettings>) => void;
  enableDarkTheme?: boolean;
}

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

  useEffect(() => {
    settingsRef.current = current;
  }, [current]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    // 只对布局根节点做反色，抽屉、弹窗、Toast 都不跟着变，避免整页一起失真
    const layout = document.querySelector<HTMLElement>('.ant-pro-layout');
    if (!layout) return;

    if (current.colorWeak) {
      if (layout.dataset.proSettingDrawer === undefined) {
        layout.dataset.proSettingDrawer = layout.style.filter;
      }
      layout.style.filter = 'invert(80%)';
    } else if (layout.dataset.proSettingDrawer !== undefined) {
      layout.style.filter = layout.dataset.proSettingDrawer;
      delete layout.dataset.proSettingDrawer;
    }

    return () => {
      if (layout.dataset.proSettingDrawer !== undefined) {
        layout.style.filter = layout.dataset.proSettingDrawer;
        delete layout.dataset.proSettingDrawer;
      }
    };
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
      '.ant-pro-layout *, .ant-pro-layout *::before, .ant-pro-layout *::after { transition: none !important; }';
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
        size={400}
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
        <DrawerContent
          current={current}
          enableDarkTheme={enableDarkTheme}
          t={t}
          onChange={changeSetting}
        />
      </Drawer>
    </>
  );
};

export default SettingDrawer;
