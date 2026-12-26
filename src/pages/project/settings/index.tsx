import { PageContainer } from '@ant-design/pro-components';
import { Card, Tabs } from 'antd';
import React from 'react';
import { useStyles } from '../style';
import { useProjectT } from '../utils';
import DictionaryTab from './DictionaryTab';
import TemplateTab from './TemplateTab';

/** 设置：字典与交付物模板，整套系统“不写死”的入口 */
const ProjectSettings: React.FC = () => {
  const t = useProjectT();
  const { styles } = useStyles();

  return (
    <PageContainer
      className={styles.pageShell}
      title={t('settings.title', '设置')}
      content={t(
        'settings.desc',
        '字典决定状态名称与语义，模板决定每类对象应该交付什么；改完立即生效。',
      )}
    >
      <div className={styles.page}>
        <Card variant="borderless">
          <Tabs
            items={[
              {
                key: 'dict',
                label: t('settings.tab.dict', '字典管理'),
                children: <DictionaryTab />,
              },
              {
                key: 'template',
                label: t('settings.tab.template', '交付物模板'),
                children: <TemplateTab />,
              },
            ]}
          />
        </Card>
      </div>
    </PageContainer>
  );
};

export default ProjectSettings;
