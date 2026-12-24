import type { CreateStylesUtils } from 'antd-style';

/** 模型卡片内部：标题、描述、标签行、底部指标与收藏 */
export const cardsStyles = ({ token, css }: CreateStylesUtils) => ({
  card: css`
    height: 100%;
    overflow: hidden;
    cursor: pointer;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 12px;
    transition:
      transform 0.2s ease,
      box-shadow 0.2s ease,
      border-color 0.2s ease;

    &:hover {
      transform: translateY(-3px);
      border-color: ${token.colorPrimaryBorder};
      box-shadow: ${token.boxShadowSecondary};
    }

    &:focus-visible {
      outline: 2px solid ${token.colorPrimary};
      outline-offset: 2px;
    }
  `,

  cardBody: css`
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 0;
    padding: 12px 14px !important;

    @container (max-width: 235px) {
      padding: 10px 11px !important;
    }

    @container (max-height: 195px) {
      padding: 10px 12px !important;
    }

    @container (max-height: 150px) {
      padding: 8px 10px !important;
    }
  `,

  cardMain: css`
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    min-height: 0;
  `,

  cardHead: css`
    display: flex;
    flex-shrink: 0;
    align-items: flex-start;
    gap: 8px;
    margin-bottom: 6px;

    @container (max-width: 235px) {
      gap: 6px;
      margin-bottom: 4px;
    }

    @container (max-height: 195px) {
      margin-bottom: 4px;
    }

    @container (max-height: 150px) {
      margin-bottom: 2px;
    }
  `,

  modelIcon: css`
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    color: ${token.colorTextLightSolid};
    font-size: 12px;
    font-weight: 700;
    border-radius: 9px;

    @container (max-width: 235px) {
      width: 30px;
      height: 30px;
      font-size: 11px;
      border-radius: 8px;
    }
  `,

  cardTitleWrap: css`
    flex: 1;
    min-width: 0;
  `,

  cardTitleButton: css`
    display: block;
    width: 100%;
    padding: 0;
    text-align: left;
    background: transparent;
    border: 0;
    border-radius: 4px;
    cursor: pointer;

    &:hover .ant-typography {
      color: ${token.colorPrimary};
    }

    &:focus-visible {
      outline: 2px solid ${token.colorPrimary};
      outline-offset: 2px;
    }
  `,

  cardTitle: css`
    display: block;
    margin: 0 0 2px !important;
    overflow: hidden;
    font-size: 14px;
    font-weight: 650;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,

  cardOrg: css`
    display: flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    overflow: hidden;
    color: ${token.colorTextTertiary};
    font-size: 12px;
  `,

  cardOrgName: css`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,

  cardDesc: css`
    display: -webkit-box;
    flex-shrink: 0;
    overflow: hidden;
    min-height: 36px;
    margin: 0 0 8px;
    color: ${token.colorTextSecondary};
    font-size: 12px;
    line-height: 1.5;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;

    @container (max-height: 195px) {
      margin-bottom: 4px !important;
    }

    @container (max-height: 150px) {
      margin-bottom: 2px !important;
    }
  `,

  tagRow: css`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-top: auto;
    margin-bottom: 8px;

    @container (max-height: 195px) {
      flex-wrap: nowrap;
      margin-bottom: 4px;
      overflow: hidden;

      & > * {
        flex-shrink: 0;
      }
    }

    @container (max-height: 195px) and (max-width: 420px) {
      & > *:nth-child(n + 5) {
        display: none;
      }
    }

    @container (max-height: 195px) and (max-width: 360px) {
      & > *:nth-child(n + 4) {
        display: none;
      }
    }

    @container (max-height: 195px) and (max-width: 235px) {
      & > *:nth-child(n + 3) {
        display: none;
      }
    }

    @container (max-height: 150px) {
      display: none;
    }
  `,

  metaTag: css`
    margin: 0;
    font-size: 11px;
    border-radius: 6px;
  `,

  cardFooter: css`
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding-top: 8px;
    border-top: 1px solid ${token.colorBorderSecondary};

    @container (max-height: 195px) {
      padding-top: 6px;
    }

    @container (max-height: 150px) {
      padding-top: 2px;
    }
  `,

  metrics: css`
    display: flex;
    align-items: center;
    gap: 12px;
    color: ${token.colorTextTertiary};
    font-size: 11px;
  `,

  metric: css`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
  `,

  likeButton: css`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 6px;
    color: ${token.colorTextTertiary};
    font-size: 11px;
    background: transparent;
    border: 0;
    border-radius: 6px;
    cursor: pointer;
    transition: color 0.2s, background 0.2s;

    &:hover {
      color: ${token.colorError};
      background: ${token.colorErrorBg};
    }
  `,

  liked: css`
    color: ${token.colorError} !important;
  `,
});
