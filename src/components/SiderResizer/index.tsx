import { createStyles } from 'antd-style';
import React, { useCallback, useEffect, useRef, useState } from 'react';

const MIN_WIDTH = 208;
const MAX_WIDTH = 420;
const KEYBOARD_STEP = 16;

const clampWidth = (width: number) =>
  Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, Math.round(width)));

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
      opacity: 0.35,
      transform: 'translateY(-50%)',
      transition: 'opacity 0.12s',
    },
    '&:hover::after, &[data-dragging="true"]::after, &:focus-visible::after': {
      opacity: 1,
    },
    '&:focus-visible': {
      outline: `2px solid ${token.colorPrimary}`,
      outlineOffset: 0,
      borderRadius: 3,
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
  const [previewWidth, setPreviewWidth] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const draggingRef = useRef(false);

  const measureRect = useCallback(() => {
    const nextSider = document.querySelector('.ant-pro-sider');
    if (!nextSider) {
      setRect(null);
      return;
    }
    const bounds = nextSider.getBoundingClientRect();
    setRect({
      left: bounds.right,
      top: bounds.top,
      width: bounds.width,
      height: bounds.height,
    });
  }, []);

  useEffect(() => {
    let sider: Element | null = null;
    let observer: ResizeObserver | undefined;

    const update = () => {
      if (draggingRef.current) return;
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
      measureRect();
    };

    update();
    window.addEventListener('resize', update);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [disabled, measureRect]);

  if (disabled || !rect || rect.width <= 80) return null;

  const handlePointerDown = (event: React.PointerEvent<HTMLHRElement>) => {
    event.preventDefault();
    if (draggingRef.current) return;

    const handle = event.currentTarget;
    const sider = document.querySelector<HTMLElement>('.ant-pro-sider');
    const spacer = sider?.previousElementSibling as HTMLElement | null;
    const targets = [sider, spacer].filter(
      (element): element is HTMLElement => !!element,
    );
    const originals = targets.map((element) => ({
      element,
      transition: element.style.transition,
    }));
    const startX = event.clientX;
    const startWidth = rect.width;
    const previousCursor = document.body.style.cursor;
    const previousUserSelect = document.body.style.userSelect;
    let nextWidth = startWidth;
    let frame = 0;
    let stopped = false;

    const applyPreview = () => {
      frame = 0;
      for (const original of originals) {
        original.element.style.transition = 'none';
        original.element.style.width = `${nextWidth}px`;
        original.element.style.maxWidth = `${nextWidth}px`;
        original.element.style.minWidth = `${nextWidth}px`;
        original.element.style.flex = `0 0 ${nextWidth}px`;
      }
      setPreviewWidth(nextWidth);
    };

    const restoreTransitions = () => {
      for (const original of originals) {
        original.element.style.transition = original.transition;
      }
    };

    draggingRef.current = true;
    setDragging(true);
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
    handle.setPointerCapture?.(event.pointerId);

    const onPointerMove = (moveEvent: PointerEvent) => {
      nextWidth = clampWidth(startWidth + moveEvent.clientX - startX);
      if (!frame) frame = requestAnimationFrame(applyPreview);
    };

    const stopDragging = (upEvent: PointerEvent) => {
      if (stopped) return;
      stopped = true;
      if (upEvent.type === 'pointerup') {
        nextWidth = clampWidth(startWidth + upEvent.clientX - startX);
      }

      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', stopDragging);
      window.removeEventListener('pointercancel', stopDragging);
      try {
        handle.releasePointerCapture?.(upEvent.pointerId);
      } catch {
        // pointercancel 后指针已失效，释放捕获可能抛 NotFoundError，忽略即可
      }

      if (frame) {
        cancelAnimationFrame(frame);
        applyPreview();
      }
      document.body.style.cursor = previousCursor;
      document.body.style.userSelect = previousUserSelect;
      if (nextWidth !== startWidth) onWidthChange(nextWidth);

      restoreTransitions();
      measureRect();
      draggingRef.current = false;
      setPreviewWidth(null);
      setDragging(false);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', stopDragging);
    window.addEventListener('pointercancel', stopDragging);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLHRElement>) => {
    let next: number;
    switch (event.key) {
      case 'ArrowLeft':
        next = clampWidth(rect.width - KEYBOARD_STEP);
        break;
      case 'ArrowRight':
        next = clampWidth(rect.width + KEYBOARD_STEP);
        break;
      case 'Home':
        next = MIN_WIDTH;
        break;
      case 'End':
        next = MAX_WIDTH;
        break;
      default:
        return;
    }

    if (next === rect.width) return;
    event.preventDefault();
    onWidthChange(next);
  };

  return (
    <hr
      aria-label={label}
      aria-orientation="vertical"
      aria-valuemin={MIN_WIDTH}
      aria-valuemax={MAX_WIDTH}
      aria-valuenow={Math.round(rect.width)}
      tabIndex={0}
      data-dragging={dragging}
      className={styles.handle}
      style={{
        left: (previewWidth ?? rect.width) - 3,
        top: rect.top + 52,
        height: rect.height - 52,
        margin: 0,
        border: 0,
        background: 'transparent',
      }}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
    />
  );
};

export default SiderResizer;
