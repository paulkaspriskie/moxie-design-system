import { LitElement, css, html, unsafeCSS, type PropertyValues } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import tooltipStyles from '@moxie-design/styles/components/tooltip.css.js';
import { positionTooltip, type TooltipPlacement } from './position';

export type { TooltipPlacement };

/** How long the pointer must rest on the trigger before it shows, in ms. */
const SHOW_DELAY = 300;

/** Grace period after the pointer leaves, in ms. */
const HIDE_DELAY = 100;

/**
 * Short supplementary text for a control, shown on hover and keyboard focus.
 * Wrap it around one focusable element, such as an `<mds-button>`.
 *
 * It describes the trigger but doesn't name it, so an icon-only button still
 * needs its own accessible name. Natively disabled buttons can't be focused,
 * so keyboard users never see their tooltip: don't rely on one there.
 *
 * Escape hides it, and the pointer can move onto it (WCAG 2.2 SC 1.4.13).
 *
 * Screen readers get the text through `aria-description` on the trigger, as
 * `aria-describedby` can't point into a shadow root. An `aria-describedby` of
 * the trigger's own would override it. A custom element used as the trigger
 * has to pass `aria-description` on to its inner control, as mds-button does.
 */
@customElement('mds-tooltip')
export class MdsTooltip extends LitElement {
  static override styles = [
    unsafeCSS(tooltipStyles),
    css`
      :host {
        display: inline-block;
      }
    `,
  ];

  /** Plain text only: a tooltip can't hold links or other controls. */
  @property() content = '';

  /** Preferred side. Flips when there isn't enough room. */
  @property({ reflect: true }) placement: TooltipPlacement = 'top';

  @state() private hovered = false;

  @state() private focused = false;

  @query('.mds-tooltip__content') private tooltip!: HTMLElement;

  private hoverTimer?: ReturnType<typeof setTimeout>;

  private trigger?: Element;

  constructor() {
    super();

    // Mouse rather than pointer events: browsers also send them for a tap, so
    // touch users can open the tooltip and tap elsewhere to close it.
    this.addEventListener('mouseenter', () =>
      this.setHoveredAfter(true, SHOW_DELAY)
    );
    this.addEventListener('mouseleave', () =>
      this.setHoveredAfter(false, HIDE_DELAY)
    );
    this.addEventListener('focusin', (event) => {
      // The control itself, even inside another component's shadow root.
      const [target] = event.composedPath();

      this.focused =
        target instanceof Element && target.matches(':focus-visible');
    });
    this.addEventListener('focusout', () => {
      this.focused = false;
    });
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.dismiss();
    this.removeListeners();
  }

  private setHoveredAfter(value: boolean, delay: number) {
    clearTimeout(this.hoverTimer);
    this.hoverTimer = setTimeout(() => {
      this.hovered = value;
    }, delay);
  }

  private dismiss() {
    clearTimeout(this.hoverTimer);
    this.hovered = false;
    this.focused = false;
  }

  // Only hides the tooltip: a dialog around it shouldn't close as well.
  private onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Escape') return;

    event.preventDefault();
    event.stopPropagation();
    this.dismiss();
  };

  private updatePosition = () => {
    if (this.trigger) {
      positionTooltip(this.tooltip, this.trigger, this.placement);
    }
  };

  private addListeners() {
    document.addEventListener('keydown', this.onKeyDown, true);
    window.addEventListener('scroll', this.updatePosition, true);
    window.addEventListener('resize', this.updatePosition);
  }

  private removeListeners() {
    document.removeEventListener('keydown', this.onKeyDown, true);
    window.removeEventListener('scroll', this.updatePosition, true);
    window.removeEventListener('resize', this.updatePosition);
  }

  private onSlotChange(event: Event) {
    const [trigger] = (event.target as HTMLSlotElement).assignedElements();

    if (trigger !== this.trigger) {
      this.trigger?.removeAttribute('aria-description');
      this.trigger = trigger;
    }

    this.describeTrigger();
  }

  private describeTrigger() {
    if (this.content) {
      this.trigger?.setAttribute('aria-description', this.content);
    } else {
      this.trigger?.removeAttribute('aria-description');
    }
  }

  override updated(changed: PropertyValues) {
    if (changed.has('content')) this.describeTrigger();

    const open =
      (this.hovered || this.focused) && this.content !== '' && !!this.trigger;

    if (open) {
      this.tooltip.showPopover();
      this.updatePosition();
      this.addListeners();
    } else {
      this.tooltip.hidePopover();
      this.removeListeners();
    }
  }

  override render() {
    return html`
      <span class="mds-tooltip">
        <slot @slotchange=${this.onSlotChange}></slot>
        <span class="mds-tooltip__content" role="tooltip" popover="manual"
          >${this.content}</span
        >
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mds-tooltip': MdsTooltip;
  }
}
