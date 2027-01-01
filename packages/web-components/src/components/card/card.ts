import { LitElement, css, html, unsafeCSS } from 'lit';
import { customElement } from 'lit/decorators.js';
import cardStyles from '@moxie-design/styles/components/card.css.js';

/**
 * A bordered container that groups related content.
 * Renders the shared `.mds-card` markup inside its shadow root.
 */
@customElement('mds-card')
export class MdsCard extends LitElement {
  static override styles = [
    unsafeCSS(cardStyles),
    css`
      :host {
        display: block;
      }
    `,
  ];

  override render() {
    return html`<div class="mds-card"><slot></slot></div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mds-card': MdsCard;
  }
}
