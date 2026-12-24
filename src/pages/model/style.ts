import { createStyles } from 'antd-style';
import { cardsStyles } from './styles/cards';
import { contentStyles } from './styles/content';
import { filtersStyles } from './styles/filters';
import { panelsStyles } from './styles/panels';
import { shellStyles } from './styles/shell';

/**
 * 模型页样式入口：按职责拆到 styles/ 下的几个文件，这里只做合并，
 * 组件侧的 `const { styles } = useStyles()` 用法保持不变。
 */
export const useStyles = createStyles((utils) => ({
  ...shellStyles(utils),
  ...filtersStyles(utils),
  ...contentStyles(utils),
  ...cardsStyles(utils),
  ...panelsStyles(utils),
}));
