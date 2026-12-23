import { CheckOutlined } from '@ant-design/icons';
import { Tooltip } from 'antd';
import clsx from 'clsx';
import React from 'react';
import { OptionCard, Section } from './primitives';
import type { DrawerSettings, Translate } from './style';
import { COLOR_LIST, useStyles } from './style';

interface AppearanceSectionProps {
  current: DrawerSettings;
  enableDarkTheme: boolean;
  t: Translate;
  onChange: (key: keyof DrawerSettings, value: unknown) => void;
}

const AppearanceSection: React.FC<AppearanceSectionProps> = ({
  current,
  enableDarkTheme,
  t,
  onChange,
}) => {
  const { styles } = useStyles();
  const currentColor =
    COLOR_LIST.find(
      (item) =>
        item.color.toLowerCase() === current.colorPrimary?.toLowerCase(),
    ) ?? COLOR_LIST[0];

  return (
    <Section
      title={t('app.setting.section.appearance', '外观')}
      description={t(
        'app.setting.section.appearance.desc',
        '选择菜单明暗风格与整体主题色，修改后即时预览。',
      )}
    >
      <div className={styles.subBlock}>
        <div className={styles.subHeader}>
          <span className={styles.subTitle}>
            {t('app.setting.menuTheme', '菜单明暗')}
          </span>
          <span className={styles.subDesc}>
            {t(
              'app.setting.menuTheme.desc',
              '选择亮色或暗色菜单风格，即时查看界面效果。',
            )}
          </span>
        </div>
        <div className={styles.cardGrid2}>
          <OptionCard
            variant="light"
            label={t('app.setting.pagestyle.light', '亮色菜单风格')}
            selected={current.navTheme === 'light'}
            onClick={() => onChange('navTheme', 'light')}
            hint={t('app.setting.pagestyle.light.hint', '明亮清爽的浅色界面')}
          />
          {enableDarkTheme ? (
            <OptionCard
              variant="dark"
              label={t('app.setting.pagestyle.realdark', '暗色菜单风格')}
              selected={current.navTheme === 'realDark'}
              onClick={() => onChange('navTheme', 'realDark')}
              hint={t(
                'app.setting.pagestyle.realdark.hint',
                '沉稳护眼的深色界面',
              )}
            />
          ) : null}
        </div>
      </div>

      <div className={clsx(styles.subBlock, styles.subBlockDivider)}>
        <div className={styles.subHeader}>
          <span className={styles.subTitle}>
            {t('app.setting.themecolor', '主题色')}
          </span>
          <span className={styles.subDesc}>
            {t(
              'app.setting.themecolor.desc',
              '主题色会同步应用到按钮、链接与选中状态。',
            )}
          </span>
        </div>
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
                    outline: isSelected ? `2px solid ${item.color}` : 'none',
                    outlineOffset: 2,
                  }}
                  aria-label={t(`app.setting.themecolor.${item.key}`, item.key)}
                  aria-pressed={isSelected}
                  onClick={() => onChange('colorPrimary', item.color)}
                >
                  {isSelected ? <CheckOutlined /> : null}
                </button>
              </Tooltip>
            );
          })}
        </div>
        <div className={styles.colorCaption}>
          <span className={styles.colorLabel}>
            {t('app.setting.themecolor.current', '当前主题色')}
          </span>
          <span
            className={styles.colorDot}
            style={{ backgroundColor: currentColor.color }}
          />
          <span className={styles.colorName}>
            {t(`app.setting.themecolor.${currentColor.key}`, currentColor.key)}
          </span>
          <span className={styles.colorHex}>{currentColor.color}</span>
        </div>
      </div>
    </Section>
  );
};

export default AppearanceSection;
