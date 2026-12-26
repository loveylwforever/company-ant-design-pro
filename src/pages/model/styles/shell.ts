import type { CreateStylesUtils } from 'antd-style';

/** 页面骨架与筛选侧栏外壳（PageContainer、网格布局、侧栏容器） */
export const shellStyles = ({ token, css, isDarkMode }: CreateStylesUtils) => ({
  pageContainer: css`
    display: flex;
    flex-direction: column;
    /* 高度不做视口换算，直接吃满布局给的内容区：
       内容区已经扣掉顶栏与页脚，侧边导航没有顶栏、页脚被关掉时也会自动跟上，
       不会像写死 100dvh - 56 - 32 那样在底部留出空白 */
    flex: 1 1 0;
    min-height: 0;

    /* 隐藏 PageContainer 在 title={false} 时仍占位的空 PageHeader（顶栏下方 32px 空白） */
    & > .ant-page-header-no-children {
      display: none;
    }

    & .ant-pro-grid-content,
    & .ant-pro-grid-content-children {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 0;
    }

    /* 窄屏卡片会堆叠成多行，撑满一屏反而把内容压在分页器下面，
       这里改回自然高度，让页面整体滚动、页脚跟在内容后面 */
    @media (max-width: 992px) {
      flex: 0 0 auto;

      & .ant-pro-grid-content,
      & .ant-pro-grid-content-children {
        flex: 0 0 auto;
      }
    }

    &.ant-pro-page-container .ant-pro-page-container-children-container {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 0;
      padding-inline: 16px;
      padding-block: 8px;

      @media (max-width: 768px) {
        padding-inline: 12px;
      }
    }

    &.ant-pro-page-container
      .ant-pro-page-container-children-container.ant-pro-page-container-children-container-no-header {
      padding-block-start: 8px;
    }

    @media (max-width: 992px) {
      height: auto;
    }
  `,

  layout: css`
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: 252px minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr) auto;
    column-gap: 12px;
    transition: grid-template-columns 0.24s cubic-bezier(0.2, 0, 0, 1);

    &[data-collapsed='true'] {
      grid-template-columns: 52px minmax(0, 1fr);
    }

    @media (max-width: 992px) {
      display: flex;
      flex-direction: column;
      gap: 12px;
      transition: none;

      &[data-collapsed='true'] {
        grid-template-columns: none;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  `,

  sidebar: css`
    /* 跨工具栏 + 卡片区两行：底部与卡片区域底边对齐，不随分页/页脚区域延伸 */
    grid-column: 1;
    grid-row: 1 / span 2;
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow: hidden;
    /* 明色：布局底色上只叠 1% 的填充，几乎与页面同色，靠边线与白卡片区分层次；
       暗色保持纯黑托底不变（黑叠黑等于黑），卡片 #141414 依旧在其之上 */
    background: ${
      isDarkMode
        ? token.colorBgLayout
        : `linear-gradient(rgba(0, 0, 0, 0.01), rgba(0, 0, 0, 0.01)), ${token.colorBgLayout}`
    };
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 14px;

    &[data-collapsed='true'] {
      & > [data-role='header'],
      & > [data-role='scroll'] {
        display: none;
      }

      & > [data-role='rail'] {
        display: flex;
      }
    }

    @media (max-width: 992px) {
      grid-column: auto;
      grid-row: auto;
      width: 100%;
      max-height: 420px;

      &[data-collapsed='true'] {
        & > [data-role='header'] {
          display: flex;
        }

        & > [data-role='scroll'] {
          display: block;
        }

        & > [data-role='rail'] {
          display: none;
        }
      }
    }
  `,

  sidebarHeader: css`
    display: flex;
    flex-direction: column;
    gap: 8px;
    /* 头部下方只留一个与组间距同量级的空隙，不再额外画分隔线 */
    padding: 12px 12px 6px;
  `,

  sidebarHeaderTop: css`
    display: flex;
    align-items: center;
    gap: 6px;
  `,

  headerSearch: css`
    flex: 1;
    min-width: 0;

    & .ant-input-affix-wrapper {
      width: 100%;
      background: ${token.colorBgContainer};
      border-color: ${token.colorBorderSecondary};
      border-radius: 9px;
    }
  `,

  collapseBtn: css`
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    color: ${token.colorTextTertiary};
    font-size: 14px;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 9px;
    cursor: pointer;
    transition: background 0.16s, color 0.16s, border-color 0.16s;

    &:hover {
      color: ${token.colorText};
      background: ${token.colorFillTertiary};
      border-color: ${token.colorBorder};
    }

    &:focus-visible {
      outline: 2px solid ${token.colorPrimary};
      outline-offset: 1px;
    }

    @media (max-width: 992px) {
      display: none;
    }
  `,

  sidebarRail: css`
    display: none;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 10px 0;
    overflow-x: hidden;
    overflow-y: auto;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  `,

  railButton: css`
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    color: ${token.colorTextSecondary};
    font-size: 15px;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 9px;
    cursor: pointer;
    transition: background 0.16s, border-color 0.16s, color 0.16s;

    &:hover {
      color: ${token.colorText};
      background: ${token.colorFillQuaternary};
      border-color: ${token.colorPrimaryBorder};
    }

    &:focus-visible {
      outline: 2px solid ${token.colorPrimary};
      outline-offset: 1px;
    }
  `,

  railButtonActive: css`
    color: ${token.colorPrimary} !important;
    background: ${token.colorPrimaryBg} !important;
    border-color: ${token.colorPrimaryBorder} !important;
  `,

  railDivider: css`
    flex-shrink: 0;
    width: 22px;
    height: 1px;
    margin: 4px 0;
    background: ${token.colorBorderSecondary};
  `,

  sidebarScroll: css`
    flex: 1;
    display: flex;
    flex-direction: column;
    /* 默认向上吸附：内容不足一屏时堆在顶部，组间保持 12px 固定间距 */
    justify-content: flex-start;
    min-height: 0;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 6px 12px 12px;

    scrollbar-width: thin;
    scrollbar-color: ${token.colorBorder} transparent;

    &::-webkit-scrollbar {
      width: 6px;
    }
    &::-webkit-scrollbar-track {
      margin-block: 10px;
      background: transparent;
    }
    &::-webkit-scrollbar-thumb {
      background: ${token.colorBorder};
      border-radius: 999px;
    }
    &::-webkit-scrollbar-thumb:hover {
      background: ${token.colorTextQuaternary};
    }
  `,

  sidebarScrollSpread: css`
    /* 内容与容器高度接近时，把余量均摊到组间距，避免底部出现大块留白 */
    justify-content: space-between;
  `,
});
