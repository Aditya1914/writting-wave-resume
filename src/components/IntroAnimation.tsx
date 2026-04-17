import { useEffect, useState } from 'react';

const HEX_PATH = 'M50 2 L93 27 L93 73 L50 98 L7 73 L7 27 Z';
const A_PATH = 'M50 28 L30 72 M50 28 L70 72 M37 58 L63 58';

interface HexLogoProps {
  size?: number;
  className?: string;
  showOnlineDot?: boolean;
}

export const HexLogo = ({ size = 24, className = '', showOnlineDot = false }: HexLogoProps) => (
  <span className={`relative inline-flex ${className}`}>
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="A monogram"
    >
      <path
        d={HEX_PATH}
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d={A_PATH}
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    {showOnlineDot && (
      <span className="absolute -bottom-0.5 -right-0.5 flex items-center justify-center">
        <span className="w-2 h-2 bg-green-500 rounded-full border border-background" />
        <span className="absolute w-2 h-2 bg-green-400 rounded-full animate-ping opacity-60" />
      </span>
    )}
  </span>
);

interface IntroAnimationProps {
  onComplete: () => void;
}

export const IntroAnimation = ({ onComplete }: IntroAnimationProps) => {
  const [phase, setPhase] = useState<'idle' | 'hexDraw' | 'letterIn' | 'hold' | 'exit' | 'done'>('idle');

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const startDraw = requestAnimationFrame(() => {
      requestAnimationFrame(() => setPhase('hexDraw'));
    });

    const letterTimer = setTimeout(() => setPhase('letterIn'), 750);
    const holdTimer = setTimeout(() => setPhase('hold'), 1300);
    const exitTimer = setTimeout(() => setPhase('exit'), 1700);
    const doneTimer = setTimeout(() => {
      setPhase('done');
      document.body.style.overflow = '';
      onComplete();
    }, 2200);

    return () => {
      cancelAnimationFrame(startDraw);
      clearTimeout(letterTimer);
      clearTimeout(holdTimer);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  const hexDrawn = phase !== 'idle';
  const letterVisible = phase === 'letterIn' || phase === 'hold' || phase === 'exit';
  const isExiting = phase === 'exit';

  return (
    <div
      className="fixed inset-0 z-[100] bg-background flex items-center justify-center"
      style={{
        animation: isExiting ? 'intro-slide-up 500ms cubic-bezier(0.65, 0, 0.35, 1) forwards' : undefined,
      }}
    >
      <div
        style={{
          animation: isExiting ? 'intro-fade-letter 350ms ease-out forwards' : undefined,
        }}
      >
        <svg
          width={90}
          height={90}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d={HEX_PATH}
            stroke="currentColor"
            strokeWidth="3"
            strokeLinejoin="round"
            fill="none"
            pathLength="1"
            style={{
              strokeDasharray: 1,
              strokeDashoffset: hexDrawn ? 0 : 1,
              transition: 'stroke-dashoffset 700ms cubic-bezier(0.65, 0, 0.35, 1)',
            }}
          />
          <path
            d={A_PATH}
            stroke="currentColor"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              opacity: letterVisible ? 1 : 0,
              transition: 'opacity 500ms ease-in',
            }}
          />
        </svg>
      </div>
    </div>
  );
};
