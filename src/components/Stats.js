import { useEffect, useRef, useState } from 'react';

const parseStatValue = (value) => {
  const hasK = /k/i.test(value);
  const hasPlus = value.includes('+');
  const match = value.match(/[0-9]+(?:\.[0-9]+)?/);
  const target = match ? parseFloat(match[0]) : 0;
  return { target, hasK, hasPlus };
};

const Stats = ({ items }) => {
  const containerRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [animatedValues, setAnimatedValues] = useState(() => items.map(() => 0));

  useEffect(() => {
    if (!containerRef.current || hasAnimated) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return undefined;

    const parsed = items.map((item) => parseStatValue(item.value));
    const duration = 1200;
    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const nextValues = parsed.map(({ target }) => Math.round(target * progress));
      setAnimatedValues(nextValues);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [hasAnimated, items]);

  return (
    <section className="stats" ref={containerRef}>
      {items.map((item, idx) => {
        const { hasK, hasPlus } = parseStatValue(item.value);
        const animated = animatedValues[idx] ?? 0;
        const display = `${animated}${hasK ? 'K' : ''}${hasPlus ? '+' : ''}`;

        return (
          <div key={item.label} className="stat-card">
            <div className="stat-value">{hasAnimated ? display : item.value}</div>
            <div className="stat-label">{item.label}</div>
          </div>
        );
      })}
    </section>
  );
};

export default Stats;
