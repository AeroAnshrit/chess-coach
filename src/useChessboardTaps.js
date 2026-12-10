import { useRef } from 'react';

export function useChessboardTaps(selectSquare) {
  const touchStart = useRef(null);
  const tapHandled = useRef(null);

  return {
    onSquareClick({ square }) {
      // The board can emit both a touch-based click and a synthetic mouse click.
      if (tapHandled.current?.square === square && performance.now() - tapHandled.current.time < 700) return;
      selectSquare(square);
    },
    touchHandlers: {
      onPointerDownCapture(event) {
        if (event.pointerType === 'mouse') tapHandled.current = null;
      },
      onTouchStartCapture(event) {
        const square = event.target.closest('[data-square]');
        const touch = event.touches[0];
        touchStart.current = event.touches.length === 1 && square
          ? { square, id: touch.identifier, x: touch.clientX, y: touch.clientY }
          : null;
      },
      onTouchCancelCapture() {
        touchStart.current = null;
      },
      onTouchEndCapture(event) {
        const start = touchStart.current;
        touchStart.current = null;
        const touch = event.changedTouches[0];
        if (!start || !touch || start.id !== touch.identifier ||
          Math.hypot(touch.clientX - start.x, touch.clientY - start.y) > 8) return;
        const end = document.elementFromPoint(touch.clientX, touch.clientY)?.closest('[data-square]');
        if (end !== start.square) return;
        const square = start.square.dataset.square;
        tapHandled.current = { square, time: performance.now() };
        selectSquare(square);
      },
    },
  };
}
