import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { MainCategorySlug } from '../../data/servicesData';
import { assetUrl } from '../../utils/assets';
import {
  TECHNOLOGY_CURRENT_SPEED_PX_PER_SEC,
  type TechTrackHandle,
} from './useTechnologyCurrent';

export interface TechLogoItem {
  id: string;
  name: string;
  domain: string;
  serviceLabel: string;
  logoPath: string;
  categorySlug: MainCategorySlug;
  serviceSlug: string;
}

export interface TooltipAnchorPayload {
  item: TechLogoItem;
  anchorEl: HTMLElement;
}

interface TechnologyTrackProps {
  rowId: 'upper' | 'lower';
  rowLabel: string;
  items: readonly TechLogoItem[];
  /** 1 moves tiles right-to-left; -1 moves tiles left-to-right. */
  direction: 1 | -1;
  /** Optional starting offset as a fraction of one tile pitch (e.g. 0.5). */
  initialPhaseFraction?: number;
  reducedMotion: boolean;
  isTouchOrCompact: boolean;
  selectedTouchTechId: string | null;
  isFocusedInsideSection: boolean;
  onSelectTouchTech: (item: TechLogoItem) => void;
  onDragStateChange: (rowId: 'upper' | 'lower', dragging: boolean) => void;
  onTooltipChange: (payload: TooltipAnchorPayload | null) => void;
  registerHandle: (rowId: 'upper' | 'lower', handle: TechTrackHandle | null) => void;
  registerItemElement: (id: string, el: HTMLElement | null) => void;
}

function getResponsiveMetrics(viewportWidth: number): {
  tileWidth: number;
  gap: number;
} {
  if (typeof window !== 'undefined') {
    const w = window.innerWidth;
    if (w >= 768) return { tileWidth: 152, gap: 24 };
    if (w >= 640) return { tileWidth: 136, gap: 18 };
    return { tileWidth: 112, gap: 14 };
  }
  return viewportWidth >= 768
    ? { tileWidth: 152, gap: 24 }
    : { tileWidth: 112, gap: 14 };
}

function wrapValue(val: number, period: number): number {
  if (period <= 0) return 0;
  return ((val % period) + period) % period;
}

export const TechnologyTrack: React.FC<TechnologyTrackProps> = ({
  rowId,
  rowLabel,
  items,
  direction,
  initialPhaseFraction = 0,
  reducedMotion,
  isTouchOrCompact,
  selectedTouchTechId,
  isFocusedInsideSection,
  onSelectTouchTech,
  onDragStateChange,
  onTooltipChange,
  registerHandle,
  registerItemElement,
}) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  const offsetRef = useRef(0);
  const initializedRef = useRef(false);
  const metricsRef = useRef({
    viewportWidth: 0,
    tileWidth: 152,
    gap: 24,
    pitch: 176,
    period: items.length * 176,
  });

  const [canLoop, setCanLoop] = useState(!reducedMotion);
  const [isDraggingRow, setIsDraggingRow] = useState(false);

  const pointerIdRef = useRef<number | null>(null);
  const dragStartXRef = useRef(0);
  const dragStartYRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const hasCapturedRef = useRef(false);
  const suppressClickRef = useRef(false);
  const clearSuppressTimerRef = useRef<number | null>(null);

  const applyPositions = useCallback(() => {
    const { tileWidth, pitch, period } = metricsRef.current;
    if (period <= 0) return;

    const offset = wrapValue(offsetRef.current, period);
    offsetRef.current = offset;

    for (let i = 0; i < items.length; i += 1) {
      const el = itemRefs.current[i];
      if (!el) continue;
      const raw = wrapValue(i * pitch - offset, period);
      const x = raw >= period - tileWidth ? raw - period : raw;
      el.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
    }
  }, [items.length]);

  const measure = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const viewportWidth = viewport.clientWidth;
    const fallback = getResponsiveMetrics(viewportWidth);
    const firstTile = itemRefs.current[0];
    const measuredTileWidth =
      firstTile && firstTile.offsetWidth > 0
        ? firstTile.offsetWidth
        : fallback.tileWidth;

    const prevPeriod = metricsRef.current.period;
    const pitch = measuredTileWidth + fallback.gap;
    const period = items.length * pitch;

    metricsRef.current = {
      viewportWidth,
      tileWidth: measuredTileWidth,
      gap: fallback.gap,
      pitch,
      period,
    };

    const loopEligible =
      !reducedMotion && period > viewportWidth + measuredTileWidth;
    setCanLoop(loopEligible);

    if (!initializedRef.current) {
      initializedRef.current = true;
      offsetRef.current = wrapValue(initialPhaseFraction * pitch, period);
    } else if (prevPeriod > 0 && prevPeriod !== period) {
      // Preserve relative visual phase across responsive breakpoint changes.
      const ratio = offsetRef.current / prevPeriod;
      offsetRef.current = wrapValue(ratio * period, period);
    } else {
      offsetRef.current = wrapValue(offsetRef.current, period);
    }

    if (loopEligible) {
      applyPositions();
    }
  }, [applyPositions, initialPhaseFraction, items.length, reducedMotion]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const handleResize = () => measure();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(handleResize);
      ro.observe(viewport);
      const firstTile = itemRefs.current[0];
      if (firstTile) ro.observe(firstTile);
      return () => ro.disconnect();
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [measure]);

  // Register row step handler with the shared counterflow scheduler.
  useEffect(() => {
    if (!canLoop || reducedMotion) {
      registerHandle(rowId, null);
      return;
    }

    registerHandle(rowId, {
      step: (dtSeconds: number) => {
        const { period } = metricsRef.current;
        if (period <= 0) return;
        offsetRef.current = wrapValue(
          offsetRef.current +
            direction * TECHNOLOGY_CURRENT_SPEED_PX_PER_SEC * dtSeconds,
          period
        );
        applyPositions();
      },
    });

    return () => {
      registerHandle(rowId, null);
    };
  }, [applyPositions, canLoop, direction, reducedMotion, registerHandle, rowId]);

  useEffect(() => {
    return () => {
      if (clearSuppressTimerRef.current !== null) {
        window.clearTimeout(clearSuppressTimerRef.current);
      }
      onDragStateChange(rowId, false);
    };
  }, [onDragStateChange, rowId]);

  const bringTileIntoView = useCallback(
    (index: number) => {
      if (!canLoop || reducedMotion) return;
      const { viewportWidth, tileWidth, pitch, period } = metricsRef.current;
      if (viewportWidth <= 0 || period <= 0) return;

      const raw = wrapValue(index * pitch - offsetRef.current, period);
      const currentX = raw >= period - tileWidth ? raw - period : raw;
      const margin = 28;

      if (currentX >= margin && currentX + tileWidth <= viewportWidth - margin) {
        return;
      }

      const targetX = Math.max(
        margin,
        Math.min(viewportWidth - tileWidth - margin, (viewportWidth - tileWidth) / 2)
      );
      offsetRef.current = wrapValue(index * pitch - targetX, period);
      applyPositions();
    },
    [applyPositions, canLoop, reducedMotion]
  );

  const finishDrag = useCallback(
    (el: HTMLDivElement | null, pointerId: number | null) => {
      if (pointerIdRef.current === null) return;
      if (pointerId !== null && pointerId !== pointerIdRef.current) return;

      const wasCaptured = hasCapturedRef.current;
      pointerIdRef.current = null;
      hasCapturedRef.current = false;

      if (wasCaptured) {
        setIsDraggingRow(false);
        onDragStateChange(rowId, false);
        if (el && pointerId !== null && el.hasPointerCapture(pointerId)) {
          try {
            el.releasePointerCapture(pointerId);
          } catch {
            // Pointer capture may already have been released.
          }
        }
        if (clearSuppressTimerRef.current !== null) {
          window.clearTimeout(clearSuppressTimerRef.current);
        }
        // Clear click suppression after the click event phase completes.
        clearSuppressTimerRef.current = window.setTimeout(() => {
          suppressClickRef.current = false;
          clearSuppressTimerRef.current = null;
        }, 50);
      }
    },
    [onDragStateChange, rowId]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canLoop || reducedMotion) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (pointerIdRef.current !== null) return;

    pointerIdRef.current = e.pointerId;
    dragStartXRef.current = e.clientX;
    dragStartYRef.current = e.clientY;
    dragStartOffsetRef.current = offsetRef.current;
    hasCapturedRef.current = false;
    suppressClickRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== e.pointerId) return;
    const dx = e.clientX - dragStartXRef.current;
    const dy = e.clientY - dragStartYRef.current;
    const absDx = Math.abs(dx);
    const absDy = Math.abs(dy);

    if (!hasCapturedRef.current) {
      // Yield to vertical scrolling if vertical movement dominates on touch.
      if (absDy > absDx && absDy > 6 && e.pointerType !== 'mouse') {
        pointerIdRef.current = null;
        return;
      }
      if (absDx <= 6) return;

      hasCapturedRef.current = true;
      setIsDraggingRow(true);
      onDragStateChange(rowId, true);
      onTooltipChange(null);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if capture is unsupported or already lost.
      }
    }

    if (absDx > 8) {
      suppressClickRef.current = true;
    }

    const { period } = metricsRef.current;
    offsetRef.current = wrapValue(dragStartOffsetRef.current - dx, period);
    applyPositions();
  };

  const isStaticMode = reducedMotion || !canLoop;

  // Height accommodates exact frame height (76/88/92px) + persistent mobile/touch labels.
  const cyclicTrackHeightClass = isTouchOrCompact
    ? 'h-[108px] sm:h-[120px] md:h-[124px]'
    : 'h-[96px]';

  return (
    <div
      ref={viewportRef}
      role="region"
      aria-label={rowLabel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(e) => finishDrag(e.currentTarget, e.pointerId)}
      onPointerCancel={(e) => finishDrag(e.currentTarget, e.pointerId)}
      onLostPointerCapture={(e) => finishDrag(e.currentTarget, e.pointerId)}
      style={{ touchAction: 'pan-y' }}
      className={`relative w-full ${
        isStaticMode
          ? 'overflow-x-auto no-scrollbar py-1'
          : `overflow-hidden py-1 ${
              isDraggingRow ? 'cursor-grabbing' : 'cursor-grab'
            }`
      }`}
    >
      {/* Subtle decorative edge dissolve masks (hidden during keyboard focus or static mode) */}
      {!isStaticMode && !isFocusedInsideSection && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-6 sm:w-14 md:w-20 bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/80 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-6 sm:w-14 md:w-20 bg-gradient-to-l from-[#FAF8F5] via-[#FAF8F5]/80 to-transparent"
          />
        </>
      )}

      <div
        className={
          isStaticMode
            ? 'flex items-start gap-3.5 sm:gap-[18px] md:gap-6 w-max min-w-full justify-start md:justify-center px-1'
            : `relative w-full ${cyclicTrackHeightClass}`
        }
      >
        {items.map((item, idx) => {
          const href = `/services?category=${item.categorySlug}&service=${item.serviceSlug}#${item.serviceSlug}`;
          const isTouchSelected = selectedTouchTechId === item.id;

          const tileContent = (
            <>
              {/* Wider Editorial Rectangular White Frame */}
              <span
                className={`flex items-center justify-center w-[112px] h-[76px] sm:w-[136px] sm:h-[88px] md:w-[152px] md:h-[92px] rounded-[12px] bg-white border transition-colors duration-200 motion-reduce:transition-none ${
                  isTouchSelected
                    ? 'border-[#B45309] ring-1 ring-[#B45309]/40'
                    : 'border-[#DED4C4] group-hover/logo:border-[#B45309] group-focus-visible/logo:border-[#B45309]'
                }`}
              >
                {/* Exact Mandatory Logo Dimensions: 44px mobile / 52px sm / 56px md (no scale) */}
                <img
                  src={assetUrl(item.logoPath)}
                  alt=""
                  aria-hidden="true"
                  width={56}
                  height={56}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="w-11 h-11 sm:w-[52px] sm:h-[52px] md:w-[56px] md:h-[56px] object-contain select-none"
                />
              </span>

              {/* Persistent Label for Touch & Compact Devices */}
              {isTouchOrCompact && (
                <span className="mt-2 text-xs font-semibold text-[#292524] text-center whitespace-nowrap leading-tight">
                  {item.name}
                </span>
              )}
            </>
          );

          const sharedHandlers = {
            onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
              if (!isTouchOrCompact) {
                onTooltipChange({ item, anchorEl: e.currentTarget });
              }
            },
            onMouseLeave: () => {
              if (!isTouchOrCompact) {
                onTooltipChange(null);
              }
            },
            onFocus: (e: React.FocusEvent<HTMLElement>) => {
              suppressClickRef.current = false;
              bringTileIntoView(idx);
              if (!isTouchOrCompact) {
                onTooltipChange({ item, anchorEl: e.currentTarget });
              }
            },
            onBlur: () => {
              onTooltipChange(null);
            },
            onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
              if (e.key === 'Enter' || e.key === ' ') {
                suppressClickRef.current = false;
              } else if (e.key === 'Escape') {
                onTooltipChange(null);
              }
            },
          };

          return (
            <div
              key={item.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className={
                isStaticMode
                  ? 'shrink-0'
                  : 'absolute top-0 left-0 shrink-0'
              }
            >
              {isTouchOrCompact ? (
                <button
                  ref={(el) => registerItemElement(item.id, el)}
                  type="button"
                  aria-pressed={isTouchSelected}
                  aria-label={`${item.name} — ${item.domain}`}
                  onClick={() => {
                    if (suppressClickRef.current) return;
                    onSelectTouchTech(item);
                  }}
                  {...sharedHandlers}
                  className="group/logo flex flex-col items-center justify-start select-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] rounded-[12px]"
                >
                  {tileContent}
                </button>
              ) : (
                <Link
                  ref={(el) => registerItemElement(item.id, el)}
                  to={href}
                  draggable={false}
                  aria-label={`${item.name} — explore ${item.serviceLabel}`}
                  onClick={(e) => {
                    if (suppressClickRef.current) {
                      e.preventDefault();
                    }
                  }}
                  {...sharedHandlers}
                  className="group/logo flex flex-col items-center justify-start select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] rounded-[12px]"
                >
                  {tileContent}
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
