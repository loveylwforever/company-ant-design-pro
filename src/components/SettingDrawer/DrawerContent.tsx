import { Switch } from 'antd';
import React from 'react';
import AppearanceSection from './AppearanceSection';
import LayoutSection from './LayoutSection';
import NavigationSection from './NavigationSection';
import { Section, SettingRow } from './primitives';
import type { DrawerSettings, Translate } from './style';
import { REGIONAL_ITEMS, useStyles } from './style';

interface DrawerContentProps {
  current: DrawerSettings;
  enableDarkTheme: boolean;
  t: Translate;
  onChange: (key: keyof DrawerSettings, value: unknown) => void;
}

const DrawerContent: React.FC<DrawerContentProps> = ({
  current,
  enableDarkTheme,
  t,
  onChange,
}) => {
  const { styles } = useStyles();

  return (
    <div className={styles.content}>
      <AppearanceSection
        current={current}
        enableDarkTheme={enableDarkTheme}
        t={t}
        onChange={onChange}
      />
      <NavigationSection current={current} t={t} onChange={onChange} />

      <LayoutSection current={current} t={t} onChange={onChange} />

      <Section
        title={t('app.setting.regionalsettings', '内容区域')}
        description={t(
          'app.setting.regionalsettings.desc',
          '控制页面中顶栏、页脚与菜单区域的显示。',
        )}
      >
        {REGIONAL_ITEMS.map((key) => {
          // 页脚在 ProLayout 里是 render 函数而不是布尔开关，单独用 footerVisible 表达，
          // 否则关掉之后再打开会因为 footerRender 被写成 undefined 而恢复不了。
          const isFooter = key === 'footer';
          const settingKey = (
            isFooter ? 'footerVisible' : `${key}Render`
          ) as keyof DrawerSettings;
          return (
            <SettingRow
              key={key}
              title={t(`app.setting.regionalsettings.${key}`, key)}
              control={
                <Switch
                  checked={current[settingKey] !== false}
                  onChange={(checked) =>
                    onChange(
                      settingKey,
                      isFooter ? checked : checked ? undefined : false,
                    )
                  }
                />
              }
            />
          );
        })}
      </Section>

      <Section
        title={t('app.setting.othersettings', '其他设置')}
        description={t(
          'app.setting.othersettings.desc',
          '辅助显示与可访问性偏好。',
        )}
      >
        <SettingRow
          title={t('app.setting.weakmode', '色弱模式')}
          desc={t(
            'app.setting.weakmode.desc',
            '增强对比度，方便色觉障碍用户使用。',
          )}
          control={
            <Switch
              checked={!!current.colorWeak}
              onChange={(checked) => onChange('colorWeak', checked)}
            />
          }
        />
      </Section>
    </div>
  );
};

export default DrawerContent;
