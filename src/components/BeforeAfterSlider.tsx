import {useCallback, useRef, useState} from 'react';
import {MoveHorizontal} from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  beforeAlt: string;
  beforeLabel: string;
  afterImage: string;
  afterAlt: string;
  afterLabel: string;
  initialPosition?: number;
}

export function BeforeAfterSlider({
  beforeImage,
  beforeAlt,
  beforeLabel,
  afterImage,
  afterAlt,
  afterLabel,
  initialPosition = 50,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<number>(initialPosition);
  const [isDragging, setIsDragging] = useState(false);

  const clampPosition = (value: number) => Math.min(100, Math.max(0, value));

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(clampPosition(Math.round(pct * 10) / 10));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setIsDragging(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 3;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((prev) => clampPosition(prev - step));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((prev) => clampPosition(prev + step));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(100);
    }
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[#DDD9D0] bg-[#1D1F24] select-none touch-none cursor-ew-resize group"
      >
        {/* Base Layer: After (Completed) */}
        <img
          src={afterImage}
          alt={afterAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Clipped Layer: Before (Site Prep / Original Structure) */}
        <div
          aria-hidden="true"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
            WebkitClipPath: `inset(0 ${100 - position}% 0 0)`,
            willChange: 'clip-path',
          }}
          className="absolute inset-0 pointer-events-none"
        >
          <img
            src={beforeImage}
            alt={beforeAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Measured subtle labels at corners */}
        <div
          style={{opacity: position > 14 ? 1 : 0}}
          className="pointer-events-none absolute top-3 left-3 bg-[#141518]/85 text-white text-xs font-medium px-2.5 py-1 rounded-[3px] border border-white/15 transition-opacity duration-150"
        >
          {beforeLabel}
        </div>

        <div
          style={{opacity: position < 86 ? 1 : 0}}
          className="pointer-events-none absolute top-3 right-3 bg-[#141518]/85 text-white text-xs font-medium px-2.5 py-1 rounded-[3px] border border-white/15 transition-opacity duration-150"
        >
          {afterLabel}
        </div>

        {/* Vertical divider line & accessible slider handle */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Before and after comparison slider"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          onKeyDown={handleKeyDown}
          style={{left: `${position}%`}}
          className="absolute inset-y-0 w-11 -translate-x-1/2 flex items-center justify-center focus-visible:outline-none group/handle"
        >
          <div className="w-0.5 h-full bg-white shadow-[0_0_8px_rgba(0,0,0,0.6)]" />
          <div
            className={`absolute w-11 h-11 rounded-[4px] flex items-center justify-center border border-white/80 shadow-lg transition-transform duration-150 group-focus-visible/handle:ring-2 group-focus-visible/handle:ring-white ${
              isDragging
                ? 'bg-[#B64D25] text-white scale-105'
                : 'bg-[#18191C] text-white group-hover:bg-[#B64D25]'
            }`}
          >
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Quick comparison presets + keyboard/touch hint */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#5C6068]">
        <span>Drag the slider left or right to compare before and after.</span>
        <div className="flex items-center gap-1.5 bg-[#ECEAE4] p-1 rounded-[4px] border border-[#DDD9D0]">
          <button
            type="button"
            onClick={() => setPosition(100)}
            className={`px-2.5 py-1 font-medium rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              position >= 90
                ? 'bg-white text-[#18191C] shadow-xs'
                : 'text-[#4B4E54] hover:text-[#18191C]'
            }`}
          >
            Before
          </button>
          <button
            type="button"
            onClick={() => setPosition(50)}
            className={`px-2.5 py-1 font-medium rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              position > 25 && position < 75
                ? 'bg-white text-[#18191C] shadow-xs'
                : 'text-[#4B4E54] hover:text-[#18191C]'
            }`}
          >
            50 / 50
          </button>
          <button
            type="button"
            onClick={() => setPosition(0)}
            className={`px-2.5 py-1 font-medium rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              position <= 10
                ? 'bg-white text-[#18191C] shadow-xs'
                : 'text-[#4B4E54] hover:text-[#18191C]'
            }`}
          >
            After
          </button>
        </div>
      </div>
    </div>
  );
}
