/**
 * Moves focus to something that is not a control, such as a section or a heading, so Tab and screen
 * readers continue from there. No focus ring and no scrolling.
 */
export function moveFocusTo(target: HTMLElement) {
  if (!target.hasAttribute('tabindex')) target.tabIndex = -1
  target.focus({ preventScroll: true, focusVisible: false })
}
