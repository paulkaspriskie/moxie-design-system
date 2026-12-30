import {
  cloneElement,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent as ReactFocusEvent,
  type ReactElement,
} from 'react';
import { positionTooltip, type TooltipPlacement } from './position';

export type { TooltipPlacement };

/** How long the pointer must rest on the trigger before it shows, in ms. */
const SHOW_DELAY = 300;

/** Grace period after the pointer leaves, in ms. */
const HIDE_DELAY = 100;

export interface TooltipProps {
  /** Plain text only: a tooltip can't hold links or other controls. */
  content: string;
  /** Preferred side. Flips when there isn't enough room. */
  placement?: TooltipPlacement;
  /**
   * The trigger: one focusable element, such as a Button, that passes
   * `aria-describedby` on to the DOM.
   */
  children: ReactElement<{ 'aria-describedby'?: string }>;
}

/**
 * Short supplementary text for a control, shown on hover and keyboard focus.
 *
 * It describes the trigger but doesn't name it, so an icon-only button still
 * needs its own `aria-label`. Natively disabled buttons can't be focused, so
 * keyboard users never see their tooltip: don't rely on one there.
 *
 * Escape hides it, and the pointer can move onto it (WCAG 2.2 SC 1.4.13).
 * Styles come from @moxie-design/styles, which the app loads globally.
 */
export function Tooltip({
  content,
  placement = 'top',
  children,
}: TooltipProps) {
  const id = useId();
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const tooltipRef = useRef<HTMLSpanElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const open = (hovered || focused) && content !== '';

  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  useLayoutEffect(() => {
    const tooltip = tooltipRef.current;
    const trigger = wrapperRef.current?.firstElementChild;

    if (!open || !tooltip || !trigger) return;

    const updatePosition = () => positionTooltip(tooltip, trigger, placement);

    // Only hides the tooltip: a dialog around it shouldn't close as well.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;

      event.preventDefault();
      event.stopPropagation();
      clearTimeout(hoverTimer.current);
      setHovered(false);
      setFocused(false);
    };

    tooltip.showPopover();
    updatePosition();
    document.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);

    return () => {
      tooltip.hidePopover();
      document.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [open, content, placement]);

  const setHoveredAfter = (value: boolean, delay: number) => {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setHovered(value), delay);
  };

  const describedBy = [children.props['aria-describedby'], content && id]
    .filter(Boolean)
    .join(' ');

  return (
    <span
      ref={wrapperRef}
      className="mds-tooltip"
      // Mouse rather than pointer events: browsers also send them for a tap,
      // so touch users can open the tooltip and tap elsewhere to close it.
      onMouseEnter={() => setHoveredAfter(true, SHOW_DELAY)}
      onMouseLeave={() => setHoveredAfter(false, HIDE_DELAY)}
      onFocus={(event: ReactFocusEvent) =>
        setFocused(event.target.matches(':focus-visible'))
      }
      onBlur={() => setFocused(false)}
    >
      {cloneElement(children, { 'aria-describedby': describedBy || undefined })}
      <span
        ref={tooltipRef}
        id={id}
        className="mds-tooltip__content"
        role="tooltip"
        popover="manual"
      >
        {content}
      </span>
    </span>
  );
}
