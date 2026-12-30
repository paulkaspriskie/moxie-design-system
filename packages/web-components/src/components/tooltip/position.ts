export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

const OPPOSITE = {
  top: 'bottom',
  bottom: 'top',
  left: 'right',
  right: 'left',
} as const;

/** Space between the trigger and the tooltip, in px. */
const TOOLTIP_GAP = 8;

/** Smallest space kept between the tooltip and the viewport's edge, in px. */
const VIEWPORT_MARGIN = 8;

/** Keeps a tooltip of this size inside the viewport along one axis. */
function clampToViewport(start: number, size: number, viewportSize: number) {
  const max = viewportSize - size - VIEWPORT_MARGIN;

  return Math.max(VIEWPORT_MARGIN, Math.min(start, max));
}

/**
 * Moves an open tooltip next to its trigger, centered on it. It flips to the
 * opposite side when the preferred one is too small, and left and right fall
 * back to top or bottom when neither fits, as on a phone. It also shifts along
 * the trigger to stay inside the viewport.
 */
export function positionTooltip(
  tooltip: HTMLElement,
  trigger: Element,
  placement: TooltipPlacement
) {
  const anchor = trigger.getBoundingClientRect();
  const { width, height } = tooltip.getBoundingClientRect();
  const { clientWidth, clientHeight } = document.documentElement;

  const space = {
    top: anchor.top,
    bottom: clientHeight - anchor.bottom,
    left: anchor.left,
    right: clientWidth - anchor.right,
  };
  const fits = (side: TooltipPlacement) => {
    const size = side === 'left' || side === 'right' ? width : height;

    return space[side] >= size + TOOLTIP_GAP + VIEWPORT_MARGIN;
  };

  const sides: TooltipPlacement[] = [
    placement,
    OPPOSITE[placement],
    'top',
    'bottom',
  ];
  const roomiest = space.top >= space.bottom ? 'top' : 'bottom';
  const side = sides.find(fits) ?? roomiest;

  let left = clampToViewport(
    anchor.left + (anchor.width - width) / 2,
    width,
    clientWidth
  );
  let top = clampToViewport(
    anchor.top + (anchor.height - height) / 2,
    height,
    clientHeight
  );

  if (side === 'top') top = anchor.top - height - TOOLTIP_GAP;
  if (side === 'bottom') top = anchor.bottom + TOOLTIP_GAP;
  if (side === 'left') left = anchor.left - width - TOOLTIP_GAP;
  if (side === 'right') left = anchor.right + TOOLTIP_GAP;

  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${top}px`;
}
