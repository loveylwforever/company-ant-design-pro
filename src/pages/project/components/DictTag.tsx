import { useIntl } from '@umijs/max';
import { Tag } from 'antd';
import React from 'react';
import type { EnumItem } from '../types';
import { dictLabel } from '../utils';

/** 字典标签：颜色、文案全部来自字典配置，页面不写死任何状态名 */
const DictTag: React.FC<{ item?: EnumItem; fallback?: string }> = ({
  item,
  fallback = '-',
}) => {
  const intl = useIntl();
  if (!item) return <span>{fallback}</span>;
  return (
    <Tag color={item.color} variant="filled">
      {dictLabel(item, intl.locale)}
    </Tag>
  );
};

export default DictTag;
