import type { ReactNode } from 'react';
import React from 'react';
import { useStyles } from '../style';

/** 页头标题：标题与标签同排，状态不再飘到右侧操作区 */
const PageTitle: React.FC<{ title: ReactNode; tags?: ReactNode }> = ({
  title,
  tags,
}) => {
  const { styles } = useStyles();
  return (
    <span className={styles.titleRow}>
      {title}
      {tags}
    </span>
  );
};

export default PageTitle;
