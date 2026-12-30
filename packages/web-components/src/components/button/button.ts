import { LitElement, css, html, nothing, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import buttonStyles from '@moxie-design/styles/components/button.css.js';

/**
 * Renders the shared `.mds-button` markup inside its shadow root, styled by
 * the same CSS that @moxie-design/styles publishes for React. Design tokens
 * (`--mds-*`) come from the page, so load @moxie-design/styles/tokens.css
 * (or index.css) globally.
 */
@customElement('mds-button')
export class MdsButton extends LitElement {
  static override styles = [
    unsafeCSS(buttonStyles),
    css`
      :host {
        display: inline-block;
      }
    `,
  ];

  @property({ reflect: true }) variant: 'primary' | 'secondary' = 'primary';

  @property({ type: Boolean, reflect: true }) disabled = false;

  /** Passed on to the inner button; mds-tooltip sets it. */
  @property({ attribute: 'aria-description' })
  override ariaDescription: string | null = null;

  override render() {
    const classes = {
      'mds-button': true,
      'mds-button--secondary': this.variant === 'secondary',
    };

    return html`
      <button
        type="button"
        class=${classMap(classes)}
        ?disabled=${this.disabled}
        aria-description=${this.ariaDescription ?? nothing}
      >
        <slot></slot>
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mds-button': MdsButton;
  }
}
