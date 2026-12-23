import { CheckOutlined } from '@ant-design/icons';
import { Tooltip } from 'antd';
import clsx from 'clsx';
import type { ReactNode } from 'react';
import React from 'react';
import type { PreviewVariant } from './style';
import { useStyles } from './style';

interface SectionProps {
  title: string;
  description: string;
  children: ReactNode;
}

export const Section: React.FC<SectionProps> = ({
  title,
  description,
  children,
}) => {
  const { styles } = useStyles();
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h3 className={styles.sectionTitle}>{title}</h3>
        <p className={styles.sectionDesc}>{description}</p>
      </div>
      <div className={styles.panel}>{children}</div>
    </section>
  );
};

interface OptionCardProps {
  variant: PreviewVariant;
  label: string;
  selected: boolean;
  onClick: () => void;
  hint?: string;
}

export const OptionCard: React.FC<OptionCardProps> = ({
  variant,
  label,
  selected,
  onClick,
  hint,
}) => {
  const { styles } = useStyles();
  const previewVariants: Record<PreviewVariant, string> = {
    light: styles.previewThemeLight,
    dark: styles.previewThemeDark,
    side: styles.previewLayoutSide,
    top: styles.previewLayoutTop,
    mix: styles.previewLayoutMix,
    sub: styles.previewMenuSub,
    group: styles.previewMenuGroup,
  };

  return (
    <button
      type="button"
      className={clsx(styles.card, selected && styles.cardSelected)}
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
      {hint ? (
        <span className={styles.cardHint} title={hint}>
          {hint}
        </span>
      ) : null}
      {selected ? (
        <span className={styles.cardCheck}>
          <CheckOutlined />
        </span>
      ) : null}
    </button>
  );
};

interface SettingRowProps {
  title: string;
  control: ReactNode;
  desc?: string;
  disabled?: boolean;
  disabledHint?: string;
}

export const SettingRow: React.FC<SettingRowProps> = ({
  title,
  control,
  desc,
  disabled = false,
  disabledHint = '',
}) => {
  const { styles } = useStyles();
  return (
    <Tooltip title={disabled ? disabledHint : ''} placement="left">
      <div className={clsx(styles.row, disabled && styles.rowDisabled)}>
        <div className={styles.rowText}>
          <div className={styles.rowTitle}>{title}</div>
          {desc ? <div className={styles.rowDesc}>{desc}</div> : null}
        </div>
        <div className={styles.rowControl}>{control}</div>
      </div>
    </Tooltip>
  );
};
