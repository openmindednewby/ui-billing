/** The width a part has on a web page right after it is drawn, or 0 where that is not known yet. */
export function drawnWidth(part: unknown): number {
  return typeof HTMLElement !== 'undefined' && part instanceof HTMLElement ? part.offsetWidth : 0;
}
