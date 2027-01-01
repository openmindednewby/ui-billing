export function focusByTestID(testID: string): void {
  if (typeof document === 'undefined') return;
  document.querySelector<HTMLElement>(`[data-testid="${testID}"]`)?.focus();
}
