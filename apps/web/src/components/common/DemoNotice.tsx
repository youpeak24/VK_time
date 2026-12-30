import React from 'react';

/** The one wording used for the "demo visuals" note, so it reads the same everywhere. */
export const DEMO_NOTICE = 'All visuals are demo only. The actual product may vary.';

/** Small, readable note. Pass layout classes (alignment, spacing) through `className`. */
export const DemoNotice: React.FC<{ className?: string }> = ({ className = '' }) => (
  <p className={`text-[11px] leading-snug text-graphite ${className}`}>{DEMO_NOTICE}</p>
);
