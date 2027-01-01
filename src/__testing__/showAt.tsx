import type { ReactElement } from 'react';

import { render, type RenderResult } from '@testing-library/react';

export const PHONE = 360;
export const DESKTOP = 1280;

/** Renders an element with the window at the given width. */
export function showAt(width: number, element: ReactElement): RenderResult {
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: width });
  Object.defineProperty(document.documentElement, 'clientWidth', { configurable: true, value: width });
  window.dispatchEvent(new Event('resize'));
  return render(element);
}
