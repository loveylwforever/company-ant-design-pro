import { createStyles } from 'antd-style';

/** 个人中心样式：头像区、设置行、设备列表 */
export const useStyles = createStyles(({ token, css }) => ({
  profileHead: css`
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    align-items: center;
    padding-bottom: 20px;
    margin-bottom: 20px;
    border-bottom: 1px solid ${token.colorBorderSecondary};
  `,

  avatarBlock: css`
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: center;
    width: 104px;
  `,

  profileTitle: css`
    font-size: 15px;
    font-weight: 600;
  `,

  profileMeta: css`
    color: ${token.colorTextSecondary};
    font-size: 12.5px;
    line-height: 1.7;
  `,

  section: css`
    & + & {
      margin-top: 24px;
      padding-top: 24px;
      border-top: 1px solid ${token.colorBorderSecondary};
    }
  `,

  sectionTitle: css`
    margin-bottom: 12px;
    font-size: 14px;
    font-weight: 600;
  `,

  settingRow: css`
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
    justify-content: space-between;
    padding: 12px 0;

    & + & {
      border-top: 1px dashed ${token.colorBorderSecondary};
    }
  `,

  settingText: css`
    min-width: 0;
    flex: 1;
  `,

  settingDesc: css`
    margin-top: 2px;
    color: ${token.colorTextSecondary};
    font-size: 12.5px;
    line-height: 1.7;
  `,

  deviceName: css`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  `,

  footerActions: css`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 20px;
  `,
}));
