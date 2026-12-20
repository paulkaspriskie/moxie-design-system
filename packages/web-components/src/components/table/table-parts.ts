import { LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

/*
 * The parts of an `<mds-table>`. Like `<option>` in a `<select>`, they render
 * nothing themselves: the table reads them and draws a native <table> in its
 * shadow root, so rows and cells keep real table semantics.
 */

export type TableAlign = 'start' | 'end';

/** Holds the header rows of an `<mds-table>`. */
@customElement('mds-table-head')
export class MdsTableHead extends LitElement {}

/** Holds the body rows of an `<mds-table>`. */
@customElement('mds-table-body')
export class MdsTableBody extends LitElement {}

/** A row of `<mds-table-header>` and `<mds-table-cell>` elements. */
@customElement('mds-table-row')
export class MdsTableRow extends LitElement {}

/**
 * A header cell; its text content is the label. Scoped to its column inside
 * `<mds-table-head>` and to its row inside `<mds-table-body>`.
 */
@customElement('mds-table-header')
export class MdsTableHeader extends LitElement {
  /** Use `end` for numeric columns. */
  @property({ reflect: true }) align: TableAlign = 'start';
}

/** A data cell; its text content is the value. */
@customElement('mds-table-cell')
export class MdsTableCell extends LitElement {
  /** Use `end` for numeric columns. */
  @property({ reflect: true }) align: TableAlign = 'start';
}

declare global {
  interface HTMLElementTagNameMap {
    'mds-table-head': MdsTableHead;
    'mds-table-body': MdsTableBody;
    'mds-table-row': MdsTableRow;
    'mds-table-header': MdsTableHeader;
    'mds-table-cell': MdsTableCell;
  }
}
