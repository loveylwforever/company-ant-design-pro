import { Segmented, Switch } from 'antd';
import React from 'react';
import { Section, SettingRow } from './primitives';
import type { DrawerSettings, Translate } from './style';
import { useStyles } from './style';

interface LayoutSectionProps {
  current: DrawerSettings;
  t: Translate;
  onChange: (key: keyof DrawerSettings, value: unknown) => void;
}

const LayoutSection: React.FC<LayoutSectionProps> = ({
  current,
  t,
  onChange,
}) => {
  const { styles } = useStyles();
  const productionHint = t(
    'app.setting.production.hint',
    '配置栏只在开发环境用于预览，生产环境不会展现，请拷贝后手动修改配置文件',
  );

  return (
    <Section
      title={t('app.setting.layoutsettings', '布局设置')}
      description={t(
        'app.setting.layoutsettings.desc',
        '调整内容宽度、顶栏与侧边栏的固定行为。',
      )}
    >
      <SettingRow
        title={t('app.setting.content-width', '内容区域宽度')}
        desc={t(
          'app.setting.content-width.desc',
          '定宽居中展示，流式铺满可用空间。',
        )}
        control={
          <Segmented
            className={styles.segmented}
            size="small"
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
              onChange('contentWidth', value as 'Fixed' | 'Fluid')
            }
          />
        }
      />
      <SettingRow
        title={t('app.setting.fixedheader', '固定 Header')}
        desc={t('app.setting.fixedheader.desc', '页面滚动时顶栏保持吸顶显示。')}
        control={
          <Switch
            checked={!!current.fixedHeader}
            onChange={(checked) => onChange('fixedHeader', checked)}
          />
        }
      />
      <SettingRow
        title={t('app.setting.fixedsidebar', '固定侧边菜单')}
        desc={t(
          'app.setting.fixedsidebar.desc',
          '页面滚动时侧边菜单保持固定。',
        )}
        disabled={current.layout === 'top'}
        disabledHint={t(
          'app.setting.fixedsidebar.hint',
          '侧边菜单布局时可配置',
        )}
        control={
          <Switch
            checked={!!current.fixSiderbar}
            onChange={(checked) => onChange('fixSiderbar', checked)}
          />
        }
      />
      <SettingRow
        title={t('app.setting.splitMenus', '自动分割菜单')}
        desc={t(
          'app.setting.splitMenus.desc',
          '混合布局下将一级菜单拆分到顶栏。',
        )}
        disabled={current.layout !== 'mix'}
        disabledHint={productionHint}
        control={
          <Switch
            checked={!!current.splitMenus}
            onChange={(checked) => onChange('splitMenus', checked)}
          />
        }
      />
    </Section>
  );
};

export default LayoutSection;
