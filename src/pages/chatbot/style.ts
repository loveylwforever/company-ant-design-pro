// src/pages/chatbot/style.ts
import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  /**
   * 让页面吃满布局给的内容区（内容区已扣掉顶栏与页脚，换导航模式或关掉页脚都会自动跟上），
   * 不再用 100vh - 固定值算高度，避免不同模式下多出一截空白。
   */
  pageShell: css`
    display: flex;
    flex-direction: column;
    flex: 1 1 0;
    min-height: 0;

    & .ant-pro-grid-content,
    & .ant-pro-grid-content-children {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-height: 0;
    }
  `,

  layout: css`
    display: flex;
    flex: 1;
    overflow: hidden;
  `,

  sidebar: css`
    width: 260px;
    background: ${token.colorBgContainer};
    border-right: 1px solid ${token.colorBorderSecondary};
    display: flex;
    flex-direction: column;
    overflow: hidden;
  `,

  main: css`
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    min-width: 0;
    background: ${token.colorBgContainer};
  `,

  messages: css`
    flex: 1;
    overflow-y: auto;
    padding: ${token.paddingMD}px;
    display: flex;
    flex-direction: column;
    align-items: center;

    > * {
      width: 100%;
    }
  `,

  footer: css`
    padding: ${token.paddingMD}px;
    border-top: 1px solid ${token.colorBorderSecondary};
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  `,

  serviceHint: css`
    max-width: 940px;
    width: 100%;
    color: ${token.colorTextTertiary};
    font-size: 12px;
    line-height: 1.5;
    text-align: center;
  `,

  footerCenter: css`
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: ${token.paddingLG}px;
    gap: 20px;
    margin-top: -10%;
  `,

  welcomeTitle: css`
    font-size: 32px;
    font-weight: 600;
    color: ${token.colorText};
    text-align: center;
  `,

  cursor: css`
    animation: chatbot-blink 0.8s step-end infinite;

    @keyframes chatbot-blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }
  `,
}));
