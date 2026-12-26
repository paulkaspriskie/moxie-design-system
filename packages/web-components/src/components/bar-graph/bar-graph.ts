import { LitElement, css, html, nothing, svg, unsafeCSS } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { styleMap } from 'lit/directives/style-map.js';
import barGraphStyles from '@moxie-design/styles/components/bar-graph.css.js';
import {
  BAR_GRAPH_WIDTH,
  getBarGraphLayout,
  type BarGraphDataset,
  type BarGraphOrientation,
} from './layout';

export type { BarGraphDataset, BarGraphOrientation };

/** How long a touch must be held before the tooltip shows, in ms. */
const LONG_PRESS_DELAY = 400;

interface Tooltip {
  /** Index of the hovered group in `labels`. */
  index: number;
  /** Pointer position within the graph, in pixels. */
  x: number;
  y: number;
  touch: boolean;
}

/**
 * Grouped bar graph drawn as a responsive SVG, with a legend.
 * Renders the shared `.mds-bar-graph` markup inside its shadow root.
 *
 * Hovering a group of bars, or pressing and holding it on a touch screen,
 * shows a tooltip with that group's label and every dataset's value.
 *
 * Set `labels` and `datasets` as properties (`el.datasets = [...]`), or as
 * JSON attributes in plain HTML.
 */
@customElement('mds-bar-graph')
export class MdsBarGraph extends LitElement {
  static override styles = [
    unsafeCSS(barGraphStyles),
    css`
      :host {
        display: block;
        min-width: 0;
      }
    `,
  ];

  /** One label per group of bars (a category on the axis). */
  @property({ type: Array }) labels: string[] = [];

  /** One dataset per bar in each group; `values` line up with `labels`. */
  @property({ type: Array }) datasets: BarGraphDataset[] = [];

  /** Height of the SVG viewBox. Width is fixed at 800 and scales to fit. */
  @property({ type: Number }) height = 300;

  @property({ reflect: true }) orientation: BarGraphOrientation = 'vertical';

  /**
   * Formats values in the tooltip. Defaults to the locale's number format.
   * Set it as a property; it has no attribute.
   */
  @property({ attribute: false }) formatValue = (value: number) =>
    value.toLocaleString();

  /** Rendered SVG width divided by the viewBox width. */
  @state() private scale = 1;

  @state() private tooltip: Tooltip | null = null;

  private pressTimer?: ReturnType<typeof setTimeout>;

  // Track the rendered SVG width to compensate for text scaling.
  private resizeObserver = new ResizeObserver(([entry]) => {
    const renderedWidth = entry?.contentRect.width ?? 0;

    if (renderedWidth > 0) {
      this.scale = renderedWidth / BAR_GRAPH_WIDTH;
    }
  });

  override connectedCallback() {
    super.connectedCallback();

    // Re-observe when the element is moved in the DOM after its first render.
    if (this.hasUpdated) this.observeSvg();
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.resizeObserver.disconnect();
    this.hideTooltip();
  }

  // clientX and clientY are viewport coordinates, as on pointer events.
  private showTooltip(
    index: number,
    clientX: number,
    clientY: number,
    touch: boolean
  ) {
    const bounds = this.renderRoot
      .querySelector('.mds-bar-graph')
      ?.getBoundingClientRect();

    if (!bounds) return;

    this.tooltip = {
      index,
      x: clientX - bounds.left,
      y: clientY - bounds.top,
      touch,
    };
  }

  private hideTooltip() {
    clearTimeout(this.pressTimer);
    this.tooltip = null;
  }

  private onPointerMove(index: number, event: PointerEvent) {
    if (event.pointerType !== 'touch') {
      this.showTooltip(index, event.clientX, event.clientY, false);
    }
  }

  private onPointerLeave(event: PointerEvent) {
    if (event.pointerType !== 'touch') this.hideTooltip();
  }

  private onPointerDown(index: number, event: PointerEvent) {
    if (event.pointerType !== 'touch') return;

    const { clientX, clientY } = event;

    clearTimeout(this.pressTimer);
    this.pressTimer = setTimeout(
      () => this.showTooltip(index, clientX, clientY, true),
      LONG_PRESS_DELAY
    );
  }

  // Lifting the finger, or scrolling instead of holding, ends the press.
  private onPointerUp(event: PointerEvent) {
    if (event.pointerType === 'touch') this.hideTooltip();
  }

  // A long press would otherwise open the browser's context menu.
  private onContextMenu(event: Event) {
    if (this.tooltip?.touch) event.preventDefault();
  }

  private renderTooltip() {
    const tooltip =
      this.tooltip && this.tooltip.index < this.labels.length
        ? this.tooltip
        : null;

    if (!tooltip) return nothing;

    const containerWidth =
      this.renderRoot.querySelector('.mds-bar-graph')?.clientWidth ?? 0;

    return html`
      <div
        class=${classMap({
          'mds-bar-graph__tooltip': true,
          'mds-bar-graph__tooltip--end': tooltip.x > containerWidth / 2,
          'mds-bar-graph__tooltip--touch': tooltip.touch,
        })}
        style=${styleMap({ left: `${tooltip.x}px`, top: `${tooltip.y}px` })}
        aria-hidden="true"
      >
        <div class="mds-bar-graph__tooltip-title">
          ${this.labels[tooltip.index]}
        </div>
        <ul class="mds-bar-graph__tooltip-list">
          ${this.datasets.map(
            ({ label, color, values }) => html`
              <li class="mds-bar-graph__tooltip-item">
                <span
                  class="mds-bar-graph__tooltip-color"
                  style=${styleMap({ backgroundColor: color })}
                ></span>
                <span>${label}</span>
                <span class="mds-bar-graph__tooltip-value">
                  ${this.formatValue(values[tooltip.index] ?? 0)}
                </span>
              </li>
            `
          )}
        </ul>
      </div>
    `;
  }

  override firstUpdated() {
    this.observeSvg();
  }

  private observeSvg() {
    const svgElement = this.renderRoot.querySelector('svg');

    if (svgElement) this.resizeObserver.observe(svgElement);
  }

  override render() {
    const layout = getBarGraphLayout({
      labels: this.labels,
      datasets: this.datasets,
      height: this.height,
      orientation: this.orientation,
      scale: this.scale,
    });
    const line = (
      className: string,
      { x1, y1, x2, y2 }: typeof layout.border
    ) =>
      svg`<line class=${className} x1=${x1} y1=${y1} x2=${x2} y2=${y2}></line>`;

    return html`
      <div class="mds-bar-graph mds-bar-graph--${this.orientation}">
        <svg
          viewBox="0 0 ${layout.width} ${layout.height}"
          role="img"
          aria-label="Bar graph"
          @contextmenu=${this.onContextMenu}
        >
          ${line('mds-bar-graph__baseline', layout.baseline)}
          ${line('mds-bar-graph__border', layout.border)}
          ${layout.groups.map(
            ({ bars, area, label }, index) => svg`
              <g
                class=${classMap({
                  'mds-bar-graph__group': true,
                  'mds-bar-graph__group--active': this.tooltip?.index === index,
                })}
                @pointermove=${(event: PointerEvent) =>
                  this.onPointerMove(index, event)}
                @pointerleave=${this.onPointerLeave}
                @pointerdown=${(event: PointerEvent) =>
                  this.onPointerDown(index, event)}
                @pointerup=${this.onPointerUp}
                @pointercancel=${this.hideTooltip}
              >
                <rect
                  class="mds-bar-graph__group-area"
                  x=${area.x}
                  y=${area.y}
                  width=${area.width}
                  height=${area.height}
                ></rect>
                ${bars.map(
                  (bar) => svg`
                    <rect
                      x=${bar.x}
                      y=${bar.y}
                      width=${bar.width}
                      height=${bar.height}
                      fill=${bar.color}
                      rx="2"
                    ></rect>
                  `
                )}
                <text
                  x=${label.x}
                  y=${label.y}
                  text-anchor=${label.anchor}
                  dominant-baseline=${label.baseline}
                  class="mds-bar-graph__label"
                  style=${styleMap({ fontSize: `${layout.fontSize}px` })}
                >
                  ${label.text}
                </text>
              </g>
            `
          )}
        </svg>

        ${this.renderTooltip()}

        <div class="mds-bar-graph__legend">
          ${this.datasets.map(
            ({ label, color }) => html`
              <div class="mds-bar-graph__legend-item">
                <span
                  class="mds-bar-graph__legend-color"
                  style=${styleMap({ backgroundColor: color })}
                  aria-hidden="true"
                ></span>
                <span>${label}</span>
              </div>
            `
          )}
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mds-bar-graph': MdsBarGraph;
  }
}
