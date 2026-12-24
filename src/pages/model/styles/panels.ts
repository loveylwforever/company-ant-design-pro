import type { CreateStylesUtils } from 'antd-style';

/** 分页条、空态、状态徽标与详情抽屉 */
export const panelsStyles = ({ token, css }: CreateStylesUtils) => ({
  detailSection: css`
    margin-top: 24px;
  `,

  detailLabel: css`
    display: block;
    margin-bottom: 8px;
    color: ${token.colorTextTertiary};
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  `,

  detailDesc: css`
    color: ${token.colorTextSecondary};
    font-size: 14px;
    line-height: 1.8;
  `,

  paginationWrap: css`
    grid-row: 3;
    display: flex;
    justify-content: center;
    padding-top: 8px;
  `,

  paginationBar: css`
    max-width: 100%;
    padding: 6px 12px;
    background: color-mix(in srgb, ${token.colorBgContainer} 88%, transparent);
    -webkit-backdrop-filter: blur(12px);
    backdrop-filter: blur(12px);
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 12px;
    box-shadow: ${token.boxShadowSecondary};

    & .ant-pagination {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      row-gap: 6px;
    }

    @media (max-width: 768px) {
      width: 100%;
      padding: 6px 10px;
    }
  `,

  empty: css`
    grid-row: 2 / span 2;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 64px 0;
  `,

  statusBadge: css`
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    gap: 5px;
    padding: 3px 9px;
    font-size: 11px;
    font-weight: 600;
    line-height: 16px;
    white-space: nowrap;
    border: 1px solid transparent;
    border-radius: 999px;

    @media (max-width: 576px) {
      gap: 3px;
      padding: 2px 7px;
      font-size: 10px;
    }

    @container (max-width: 210px) {
      gap: 3px;
      padding: 2px 7px;
      font-size: 10px;
    }
  `,

  statusSpinning: css`
    display: inline-flex;
    animation: status-spin 1.2s linear infinite;
    @keyframes status-spin {
      to {
        transform: rotate(360deg);
      }
    }
  `,

  statusDetail: css`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    border-radius: 10px;
  `,

  statusDetailText: css`
    color: ${token.colorTextSecondary};
    font-size: 12px;
  `,
});
