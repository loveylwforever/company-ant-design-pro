import { createStyles } from 'antd-style';
import React, { useEffect, useState } from 'react';

const MIN_WIDTH = 208;
const MAX_WIDTH = 420;

interface SiderResizerProps {
  label: string;
  onWidthChange: (width: number) => void;
  disabled?: boolean;
}

interface SiderRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

const useStyles = createStyles(({ token }) => ({
  handle: {
    position: 'fixed',
    zIndex: 100,
    width: 6,
    cursor: 'col-resize',
    touchAction: 'none',
    '&::after': {
      position: 'absolute',
      top: '50%',
      left: 2,
      width: 2,
      height: 36,
      content: '""',
      background: token.colorPrimary,
      borderRadius: 2,
      opacity: 0,
      transform: 'translateY(-50%)',
      transition: 'opacity 0.2s',
    },
    '&:hover::after, &[data-dragging="true"]::after': {
      opacity: 1,
    },
  },
}));

const SiderResizer: React.FC<SiderResizerProps> = ({
  label,
  onWidthChange,
  disabled = false,
}) => {
  const { styles } = useStyles();
  const [rect, setRect] = useState<SiderRect | null>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    let sider: Element | null = null;
    let observer: ResizeObserver | undefined;

    const update = () => {
      const nextSider = document.querySelector('.ant-pro-sider');
      if (!nextSider) {
        setRect(null);
        return;
      }
      if (sider !== nextSider) {
        observer?.disconnect();
        sider = nextSider;
        observer = new ResizeObserver(update);
        observer.observe(sider);
      }
      const bounds = sider.getBoundingClientRect();
      setRect({
        left: bounds.right,
        top: bounds.top,
        width: bounds.width,
        height: bounds.height,
      });
    };

    update();
    window.addEventListener('resize', update);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [disabled]);

  if (disabled || !rect || rect.width <= 80) return null;

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    const startX = event.clientX;
    const startWidth = rect.width;
    const previousCursor = document.body.style.cursor;
    const previousUserSelect = document.body.style.userSelect;

    setDragging(true);
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    const onPointerMove = (moveEvent: PointerEvent) => {
      const nextWidth = Math.min(
        MAX_WIDTH,
        Math.max(
          MIN_WIDTH,
          Math.round(startWidth + moveEvent.clientX - startX),
        ),
      );
      onWidthChange(nextWidth);
    };

    const stopDragging = () => {
      setDragging(false);
      document.body.style.cursor = previousCursor;
      document.body.style.userSelect = previousUserSelect;
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', stopDragging);
      window.removeEventListener('pointercancel', stopDragging);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', stopDragging);
    window.addEventListener('pointercancel', stopDragging);
  };

  return (
    <hr
      aria-label={label}
      aria-orientation="vertical"
      data-dragging={dragging}
      className={styles.handle}
      style={{
        left: rect.left - 3,
        top: rect.top + 52,
        height: rect.height - 52,
        margin: 0,
        border: 0,
        background: 'transparent',
      }}
      onPointerDown={handlePointerDown}
    />
  );
};

export default SiderResizer;
