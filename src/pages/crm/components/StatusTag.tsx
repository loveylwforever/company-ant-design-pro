import { useIntl } from '@umijs/max';
import { Tag } from 'antd';
import React from 'react';
import type { OpportunityStatus } from '../types';
import { STATUS_COLOR, STATUS_TEXT } from '../utils';

/** 商机状态标签：颜色和文案集中一处，详情、结果页共用 */
const StatusTag: React.FC<{ status: OpportunityStatus }> = ({ status }) => {
  const intl = useIntl();
  return (
    <Tag color={STATUS_COLOR[status]} variant="filled">
      {intl.formatMessage({
        id: `pages.crm.status.${status}`,
        defaultMessage: STATUS_TEXT[status],
      })}
    </Tag>
  );
};

export default StatusTag;
