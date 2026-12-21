import { LitElement, css, html, nothing, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import tableStyles from '@moxie-design/styles/components/table.css.js';
import './table-parts';

interface CellData {
  header: boolean;
  align: string;
  text: string;
}

type Section = 'head' | 'body';

/**
 * A data table built from `<mds-table-head>`, `<mds-table-body>`,
 * `<mds-table-row>`, `<mds-table-header>` and `<mds-table-cell>` children.
 * Renders the shared `.mds-table` markup, a native <table>, inside its shadow
 * root. Cells show their text content.
 */
@customElement('mds-table')
export class MdsTable extends LitElement {
  static override styles = [
    unsafeCSS(tableStyles),
    css`
      :host {
        display: block;
      }
    `,
  ];

  /** Visible title, rendered as the table's <caption>. */
  @property() caption = '';

  /** Shade every other body row. */
  @property({ type: Boolean, reflect: true }) striped = false;

  /**
   * Keep the first column in place while the other columns scroll sideways,
   * so row labels stay visible on narrow screens.
   */
  @property({ type: Boolean, reflect: true, attribute: 'sticky-first-column' })
  stickyFirstColumn = false;

  // Re-render when rows or cells are added, removed or edited.
  private contentObserver = new MutationObserver(() => this.requestUpdate());

  override connectedCallback() {
    super.connectedCallback();
    this.contentObserver.observe(this, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['align'],
    });
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.contentObserver.disconnect();
  }

  private rows(section: Section): CellData[][] {
    return Array.from(
      this.querySelectorAll(`:scope > mds-table-${section} > mds-table-row`),
      (row) =>
        Array.from(
          row.querySelectorAll(
            ':scope > mds-table-header, :scope > mds-table-cell'
          ),
          (cell) => ({
            header: cell.localName === 'mds-table-header',
            align: cell.getAttribute('align') ?? 'start',
            text: cell.textContent?.trim() ?? '',
          })
        )
    );
  }

  private renderCell(cell: CellData, section: Section) {
    if (cell.header) {
      return html`<th
        class="mds-table__header ${
          cell.align === 'end' ? 'mds-table__header--end' : ''
        }"
        scope=${section === 'head' ? 'col' : 'row'}
      >
        ${cell.text}
      </th>`;
    }

    return html`<td
      class="mds-table__cell ${
        cell.align === 'end' ? 'mds-table__cell--end' : ''
      }"
    >
      ${cell.text}
    </td>`;
  }

  private renderRows(section: Section) {
    return this.rows(section).map(
      (row) => html`
        <tr class="mds-table__row">
          ${row.map((cell) => this.renderCell(cell, section))}
        </tr>
      `
    );
  }

  override render() {
    const headRows = this.renderRows('head');

    return html`
      <div
        class="mds-table ${this.striped ? 'mds-table--striped' : ''} ${
          this.stickyFirstColumn ? 'mds-table--sticky-first-column' : ''
        }"
      >
        <table class="mds-table__table">
          ${
            this.caption
              ? html`<caption class="mds-table__caption">
                  ${this.caption}
                </caption>`
              : nothing
          }
          ${
            headRows.length
              ? html`<thead class="mds-table__head">
                  ${headRows}
                </thead>`
              : nothing
          }
          <tbody class="mds-table__body">
            ${this.renderRows('body')}
          </tbody>
        </table>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mds-table': MdsTable;
  }
}
