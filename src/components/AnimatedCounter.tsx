import React from 'react';
import { useInView, useReducedMotion } from 'motion/react';

interface AnimatedCounterProps {
  value: string;
  durationMs?: number;
}

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function toBengaliDigits(str: string): string {
  return str.replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)]);
}

function toEnglishDigits(str: string): string {
  return str.replace(/[০-৯]/g, (d) => String(BENGALI_DIGITS.indexOf(d)));
}

export default function AnimatedCounter({
  value,
  durationMs = 1300,
}: AnimatedCounterProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();

  const parsed = React.useMemo(() => {
    const match = value.match(/^([^\d০-৯]*)([\d০-৯,]+)(.*)$/);
    if (!match) {
      return null;
    }
    const [, prefix, numPart, suffix] = match;
    const isBengali = /[০-৯]/.test(numPart);
    const hasComma = numPart.includes(',');
    const numericTarget = parseInt(toEnglishDigits(numPart).replace(/,/g, ''), 10);

    if (Number.isNaN(numericTarget)) {
      return null;
    }

    return {
      prefix,
      suffix,
      isBengali,
      hasComma,
      target: numericTarget,
    };
  }, [value]);

  const [count, setCount] = React.useState<number>(0);

  React.useEffect(() => {
    if (!parsed) return;
    if (prefersReducedMotion) {
      setCount(parsed.target);
      return;
    }
    if (!isInView) return;

    let frameId = 0;
    let startTime: number | null = null;

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Smooth ease-out quartic curve
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(eased * parsed.target);
      setCount(current);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, parsed, durationMs, prefersReducedMotion]);

  if (!parsed) {
    return <span ref={ref}>{value}</span>;
  }

  const formattedNumber = parsed.hasComma
    ? count.toLocaleString('en-US')
    : String(count);

  const displayNumber = parsed.isBengali
    ? toBengaliDigits(formattedNumber)
    : formattedNumber;

  return (
    <span ref={ref} aria-label={value}>
      {parsed.prefix}
      {displayNumber}
      {parsed.suffix}
    </span>
  );
}
