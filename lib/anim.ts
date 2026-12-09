import type { CSSProperties } from 'react';

/** Animation delay helper — feeds the `--d` custom property used in animations.css */
export const delay = (ms: number): CSSProperties => ({ ['--d' as string]: `${ms}ms` });
