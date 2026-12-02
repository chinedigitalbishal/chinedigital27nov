import React, { useEffect, useMemo, useState } from 'react';
import type { FloatingTechLogo, SyntaxSegment, TechId } from './heroTechIcons';

export function countSyntaxChars(lines: SyntaxSegment[][]): number {
  let total = 0;
  for (const tokens of lines) {
    for (const tok of tokens) {
      total += tok.text.length;
    }
  }
  return total;
}

function sliceLineTokens(tokens: SyntaxSegment[], maxChars: number): SyntaxSegment[] {
  if (maxChars <= 0) return [];
  let left = maxChars;
  const out: SyntaxSegment[] = [];
  for (const tok of tokens) {
    if (left <= 0) break;
    if (tok.text.length <= left) {
      out.push(tok);
      left -= tok.text.length;
    } else {
      out.push({ text: tok.text.slice(0, left), color: tok.color });
      left = 0;
    }
  }
  return out;
}

interface UseCycleTypedTechOptions {
  logos: FloatingTechLogo[];
  initialTechId?: TechId;
  inView: boolean;
  charDelayMs?: number;
  holdAfterCompleteMs?: number;
}

/**
 * Types the active technology's code snippet character-by-character and, once finished,
 * pauses briefly before advancing to the next technology in a continuous loop.
 */
export function useCycleTypedTech({
  logos,
  initialTechId = 'laravel',
  inView,
  charDelayMs = 26,
  holdAfterCompleteMs = 1500,
}: UseCycleTypedTechOptions) {
  const [selectedTechId, setSelectedTechId] = useState<TechId>(initialTechId);
  const [typedChars, setTypedChars] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const activeIndex = useMemo(() => {
    const idx = logos.findIndex((t) => t.id === selectedTechId);
    return idx >= 0 ? idx : 0;
  }, [logos, selectedTechId]);

  const activeTech = logos[activeIndex] || logos[0];
  const totalChars = useMemo(
    () => countSyntaxChars(activeTech.codeLines),
    [activeTech]
  );

  const selectTech = (techId: TechId) => {
    setSelectedTechId(techId);
    setTypedChars(0);
  };

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedChars(totalChars);
      return;
    }
    if (!inView || logos.length === 0) return;

    if (typedChars < totalChars) {
      const timer = window.setTimeout(() => {
        setTypedChars((prev) => Math.min(totalChars, prev + 1));
      }, charDelayMs);
      return () => window.clearTimeout(timer);
    }

    const nextTimer = window.setTimeout(() => {
      const nextTech = logos[(activeIndex + 1) % logos.length];
      setSelectedTechId(nextTech.id);
      setTypedChars(0);
    }, holdAfterCompleteMs);

    return () => window.clearTimeout(nextTimer);
  }, [
    activeIndex,
    charDelayMs,
    holdAfterCompleteMs,
    inView,
    logos,
    prefersReducedMotion,
    totalChars,
    typedChars,
  ]);

  const effectiveTypedChars = prefersReducedMotion ? totalChars : typedChars;

  return {
    selectedTechId,
    activeTech,
    typedChars: effectiveTypedChars,
    totalChars,
    isTypingComplete: effectiveTypedChars >= totalChars,
    selectTech,
  };
}

interface TypedCodeLinesProps {
  techId: string;
  lines: SyntaxSegment[][];
  visibleChars: number;
  cursorColor?: string;
  showCursor?: boolean;
  keyPrefix?: string;
  rowClassName?: string;
  lineNumberActiveClass?: string;
  lineNumberIdleClass?: string;
}

/**
 * Renders syntax-highlighted lines up to `visibleChars` with fixed row height
 * and an inline blinking cursor on the active typing line.
 */
export const TypedCodeLines: React.FC<TypedCodeLinesProps> = ({
  techId,
  lines,
  visibleChars,
  cursorColor = '#18D5FF',
  showCursor = true,
  keyPrefix = 'code',
  rowClassName = 'flex items-start gap-2.5 whitespace-pre overflow-hidden min-h-[1.68em]',
  lineNumberActiveClass = 'text-[#64748B] select-none w-3.5 text-right tabular-nums shrink-0',
  lineNumberIdleClass = 'text-[#64748B]/30 select-none w-3.5 text-right tabular-nums shrink-0',
}) => {
  let remaining = Math.max(0, visibleChars);
  let cursorAssigned = false;

  const rows = lines.map((tokens, idx) => {
    const lineLen = tokens.reduce((sum, tok) => sum + tok.text.length, 0);
    const take = Math.min(lineLen, remaining);
    const isLastRow = idx === lines.length - 1;
    const hasCursor = showCursor && !cursorAssigned && (remaining < lineLen || isLastRow);
    if (hasCursor) {
      cursorAssigned = true;
    }
    const reached = take > 0 || hasCursor;
    remaining = Math.max(0, remaining - lineLen);
    return {
      visibleTokens: sliceLineTokens(tokens, take),
      hasCursor,
      reached,
    };
  });

  return (
    <>
      {rows.map((row, idx) => (
        <div key={`${keyPrefix}-${techId}-${idx}`} className={rowClassName}>
          <span className={row.reached ? lineNumberActiveClass : lineNumberIdleClass}>
            {String(idx + 1).padStart(2, '0')}
          </span>
          <span className="truncate">
            {row.visibleTokens.map((tok, ti) => (
              <span key={ti} style={{ color: tok.color }}>
                {tok.text}
              </span>
            ))}
            {row.hasCursor && (
              <span
                aria-hidden="true"
                className="chine-cursor-blink inline-block w-[6px] h-[1.05em] align-[-0.14em] ml-0.5 rounded-[1px]"
                style={{
                  backgroundColor: cursorColor,
                  boxShadow: `0 0 8px ${cursorColor}`,
                }}
              />
            )}
            {!row.hasCursor && row.visibleTokens.length === 0 ? '\u00A0' : null}
          </span>
        </div>
      ))}
    </>
  );
};

