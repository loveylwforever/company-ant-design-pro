import { Tooltip, theme } from 'antd';
import React from 'react';
import { STATUS_ICONS } from '../constants';
import type { ModelStatus } from '../data';
import { STATUS_LABELS } from '../data';
import { useStyles } from '../style';
import type { Locale } from '../types';

interface StatusBadgeProps {
  status: ModelStatus;
  locale: Locale;
  tooltip?: boolean;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  locale,
  tooltip = true,
}) => {
  const { styles } = useStyles();
  const { token } = theme.useToken();
  const config = STATUS_LABELS[status];
  const badge = (
    <span
      className={styles.statusBadge}
      style={{
        color:
          config.tagColor === 'default'
            ? token.colorTextTertiary
            : config.tagColor,
        backgroundColor: config.bg,
        borderColor: config.border,
      }}
    >
      <span
        className={status === 'training' ? styles.statusSpinning : undefined}
      >
        {STATUS_ICONS[status]}
      </span>
      {config[locale]}
    </span>
  );

  if (!tooltip) return badge;

  return (
    <Tooltip title={locale === 'zh' ? config.zhDesc : config.enDesc}>
      {badge}
    </Tooltip>
  );
};

export default StatusBadge;
