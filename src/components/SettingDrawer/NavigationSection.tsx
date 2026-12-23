import clsx from 'clsx';
import React from 'react';
import { OptionCard, Section } from './primitives';
import type { DrawerSettings, Translate } from './style';
import {
  NAV_MODE_HINTS,
  NAV_MODE_LABELS,
  NAV_MODES,
  SIDER_TYPES,
  useStyles,
} from './style';

interface NavigationSectionProps {
  current: DrawerSettings;
  t: Translate;
  onChange: (key: keyof DrawerSettings, value: unknown) => void;
}

const NavigationSection: React.FC<NavigationSectionProps> = ({
  current,
  t,
  onChange,
}) => {
  const { styles } = useStyles();
  const hasSiderMenu = current.layout === 'side' || current.layout === 'mix';

  return (
    <Section
      title={t('app.setting.navigationmode', '导航模式')}
      description={t(
        'app.setting.navigationmode.desc',
        '选择导航结构的呈现方式，切换后即时预览效果。',
      )}
    >
      <div className={styles.subBlock}>
        <div className={styles.cardGrid3}>
          {NAV_MODES.map((mode) => (
            <OptionCard
              key={mode}
              variant={mode}
              label={t(
                `app.setting.navigationmode.${mode}.label`,
                NAV_MODE_LABELS[mode],
              )}
              selected={current.layout === mode}
              onClick={() => onChange('layout', mode)}
              hint={t(
                `app.setting.navigationmode.${mode}.hint`,
                NAV_MODE_HINTS[mode],
              )}
            />
          ))}
        </div>
      </div>

      {hasSiderMenu ? (
        <div className={clsx(styles.subBlock, styles.subBlockDivider)}>
          <div className={styles.subHeader}>
            <span className={styles.subTitle}>
              {t('app.setting.sidermenutype', '侧边菜单类型')}
            </span>
            <span className={styles.subDesc}>
              {t(
                'app.setting.sidermenutype.desc',
                '选择侧边栏菜单的层级展示方式。',
              )}
            </span>
          </div>
          <div className={styles.cardGrid2}>
            {SIDER_TYPES.map((type) => (
              <OptionCard
                key={type}
                variant={type}
                label={t(`app.setting.sidermenutype-${type}`, type)}
                selected={(current.siderMenuType ?? 'sub') === type}
                onClick={() => onChange('siderMenuType', type)}
                hint={t(
                  `app.setting.sidermenutype-${type}.hint`,
                  type === 'sub' ? '完整展示多级菜单' : '按分组集中展示',
                )}
              />
            ))}
          </div>
        </div>
      ) : null}
    </Section>
  );
};

export default NavigationSection;
