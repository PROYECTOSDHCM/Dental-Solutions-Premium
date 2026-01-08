
import React, { useEffect, useState } from 'react';

const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const checkTouch = () => {
      setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    checkTouch();

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      const computedCursor = window.getComputedStyle(target).cursor;
      setIsPointer(computedCursor === 'pointer' || target.tagName === 'A' || target.tagName === 'BUTTON');
    };

    if (!isTouchDevice) {
      window.addEventListener('mousemove', handleMouseMove);
    }
    
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isTouchDevice]);

  if (isTouchDevice) return null;

  return (
    <>
      <div
        className="fixed top-0 left-0 w-8 h-8 border border-[#2ac2eb]/40 rounded-full pointer-events-none z-[9999] transition-transform duration-300 ease-out flex items-center justify-center backdrop-blur-[1px]"
        style={{
          transform: `translate3d(${position.x - 16}px, ${position.y - 16}px, 0) scale(${isPointer ? 2 : 1})`,
        }}
      />
      <div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-[#2ac2eb] rounded-full pointer-events-none z-[10000] transition-transform duration-100 ease-out"
        style={{
          transform: `translate3d(${position.x - 3}px, ${position.y - 3}px, 0) scale(${isPointer ? 0.2 : 1})`,
        }}
      />
    </>
  );
};

export default CustomCursor;
