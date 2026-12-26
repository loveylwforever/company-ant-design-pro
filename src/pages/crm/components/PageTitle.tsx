import type { ReactNode } from 'react';
import React from 'react';
import { useStyles } from '../style';
import type { OpportunityStatus } from '../types';
import StatusTag from './StatusTag';

/**
 * 页头标题：标题与标签同排，页面级状态统一走这里，不再飘到右侧操作区。
 * - 商机类页面传 status，用统一的商机状态标签；
 * - 其他业务传 tag，自己决定文案和颜色（如结果页的「已完成 / 未通过」）。
 */
const PageTitle: React.FC<{
  title: ReactNode;
  status?: OpportunityStatus;
  tag?: ReactNode;
}> = ({ title, status, tag }) => {
  const { styles } = useStyles();

  return (
    <span className={styles.titleRow}>
      {title}
      {status ? <StatusTag status={status} /> : tag}
    </span>
  );
};

export default PageTitle;
