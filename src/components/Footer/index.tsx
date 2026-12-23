import { createStyles } from 'antd-style';
import React from 'react';

const useStyles = createStyles(({ token }) => ({
  footer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 32,
    padding: '0 24px',
    color: token.colorTextDescription,
    fontSize: token.fontSizeSM,
    lineHeight: token.lineHeight,
    background: 'transparent',
  },
}));

const Footer: React.FC = () => {
  const { styles } = useStyles();
  const year = new Date().getFullYear();

  return (
    <div id="app-footer" className={styles.footer}>
      Ant Design Pro &copy; {year}
    </div>
  );
};

export default Footer;
