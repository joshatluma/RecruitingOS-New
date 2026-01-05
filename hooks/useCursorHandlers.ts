import { useCallback } from 'react';
import { useCursor } from '../contexts/CursorContext';

type CursorType = 'default' | 'pointer' | 'grab' | 'grabbing' | 'view' | 'apply' | 'explore' | 'hidden';

interface CursorHandlerOptions {
  type?: CursorType;
  text?: string;
  scale?: number;
}

export const useCursorHandlers = (options: CursorHandlerOptions = {}) => {
  const { setCursor, resetCursor } = useCursor();

  const onMouseEnter = useCallback(() => {
    setCursor({
      type: options.type || 'pointer',
      text: options.text,
      scale: options.scale,
    });
  }, [setCursor, options.type, options.text, options.scale]);

  const onMouseLeave = useCallback(() => {
    resetCursor();
  }, [resetCursor]);

  return {
    onMouseEnter,
    onMouseLeave,
  };
};

// Convenience hooks for common cursor types
export const useViewCursor = (text?: string) => useCursorHandlers({ type: 'view', text });
export const useApplyCursor = (text?: string) => useCursorHandlers({ type: 'apply', text });
export const useExploreCursor = (text?: string) => useCursorHandlers({ type: 'explore', text });
export const useGrabCursor = () => {
  const { setCursor, resetCursor } = useCursor();

  const onMouseEnter = useCallback(() => {
    setCursor({ type: 'grab' });
  }, [setCursor]);

  const onMouseLeave = useCallback(() => {
    resetCursor();
  }, [resetCursor]);

  const onMouseDown = useCallback(() => {
    setCursor({ type: 'grabbing' });
  }, [setCursor]);

  const onMouseUp = useCallback(() => {
    setCursor({ type: 'grab' });
  }, [setCursor]);

  return {
    onMouseEnter,
    onMouseLeave,
    onMouseDown,
    onMouseUp,
  };
};

export default useCursorHandlers;
