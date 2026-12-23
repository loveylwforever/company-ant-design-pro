import { Tooltip, theme } from 'antd';
import React from 'react';
import { STATUS_ICONS } from '../constants';
import type { ModelStatus } from '../data';
import { STATUS_LABELS } from '../data';
import { useStyles } from '../style';
import type { Locale } from '../types';

type DesignToken = ReturnType<typeof theme.useToken>['token'];

export const getStatusColors = (status: ModelStatus, token: DesignToken) => {
  switch (status) {
    case 'online':
      return {
        color: token.colorSuccessText,
        bg: token.colorSuccessBg,
        border: token.colorSuccessBorder,
      };
    case 'training':
      return {
        color: token.colorInfoText,
        bg: token.colorInfoBg,
        border: token.colorInfoBorder,
      };
    case 'maintenance':
      return {
        color: token.colorWarningText,
        bg: token.colorWarningBg,
        border: token.colorWarningBorder,
      };
    case 'offline':
      return {
        color: token.colorTextTertiary,
        bg: token.colorFillTertiary,
        border: token.colorBorderSecondary,
      };
  }
};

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
  const colors = getStatusColors(status, token);
  const badge = (
    <span
      className={styles.statusBadge}
      style={{
        color: colors.color,
        backgroundColor: colors.bg,
        borderColor: colors.border,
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
