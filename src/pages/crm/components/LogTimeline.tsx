import { Timeline } from 'antd';
import React from 'react';
import { useStyles } from '../style';
import type { CrmLog } from '../types';

/** 跟进记录时间线：基础详情取最近几条，完整视图展示全部 */
const LogTimeline: React.FC<{ logs: CrmLog[]; limit?: number }> = ({
  logs,
  limit,
}) => {
  const { styles } = useStyles();
  const list = limit ? logs.slice(0, limit) : logs;
  return (
    <Timeline
      items={list.map((log) => ({
        key: log.id,
        content: (
          <div>
            <div>
              <span>{log.operator}</span>
              <span className={styles.logMeta}>{log.action}</span>
              <span className={styles.logMeta}>{log.time}</span>
            </div>
            {log.note ? <div className={styles.logNote}>{log.note}</div> : null}
          </div>
        ),
      }))}
    />
  );
};

export default LogTimeline;
