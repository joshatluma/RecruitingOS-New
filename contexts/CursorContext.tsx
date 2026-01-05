import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';

type CursorType = 'default' | 'pointer' | 'grab' | 'grabbing' | 'view' | 'apply' | 'explore' | 'hidden';

interface CursorState {
  type: CursorType;
  text?: string;
  scale?: number;
}

interface CursorContextValue {
  cursorState: CursorState;
  setCursor: (state: Partial<CursorState>) => void;
  resetCursor: () => void;
  mousePosition: { x: number; y: number };
}

const defaultState: CursorState = {
  type: 'default',
  text: undefined,
  scale: 1,
};

const CursorContext = createContext<CursorContextValue | null>(null);

export const useCursor = () => {
  const context = useContext(CursorContext);
  if (!context) {
    throw new Error('useCursor must be used within a CursorProvider');
  }
  return context;
};

interface CursorProviderProps {
  children: React.ReactNode;
}

export const CursorProvider: React.FC<CursorProviderProps> = ({ children }) => {
  const [cursorState, setCursorState] = useState<CursorState>(defaultState);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const frameRef = useRef<number>();

  const setCursor = useCallback((state: Partial<CursorState>) => {
    setCursorState(prev => ({ ...prev, ...state }));
  }, []);

  const resetCursor = useCallback(() => {
    setCursorState(defaultState);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
      frameRef.current = requestAnimationFrame(() => {
        setMousePosition({ x: e.clientX, y: e.clientY });
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <CursorContext.Provider value={{ cursorState, setCursor, resetCursor, mousePosition }}>
      {children}
    </CursorContext.Provider>
  );
};

export default CursorContext;
