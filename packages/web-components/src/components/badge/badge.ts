import { LitElement, css, html, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import badgeStyles from '@moxie-design/styles/components/badge.css.js';

export type BadgeVariant =
  'neutral' | 'primary' | 'success' | 'warning' | 'danger';

/**
 * A short label for a status, category or count.
 * Renders the shared `.mds-badge` markup inside its shadow root.
 *
 * Color alone doesn't reach everyone, so the text has to carry the meaning:
 * "Failed", not just a red "3".
 */
@customElement('mds-badge')
export class MdsBadge extends LitElement {
  static override styles = [
    unsafeCSS(badgeStyles),
    css`
      :host {
        display: inline-block;
      }
    `,
  ];

  @property({ reflect: true }) variant: BadgeVariant = 'neutral';

  override render() {
    const classes = {
      'mds-badge': true,
      'mds-badge--primary': this.variant === 'primary',
      'mds-badge--success': this.variant === 'success',
      'mds-badge--warning': this.variant === 'warning',
      'mds-badge--danger': this.variant === 'danger',
    };

    return html`<span class=${classMap(classes)}><slot></slot></span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mds-badge': MdsBadge;
  }
}
