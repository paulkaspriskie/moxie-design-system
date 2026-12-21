import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './table';

interface TableArgs {
  caption: string;
  striped: boolean;
  stickyFirstColumn: boolean;
}

const rows = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: '231.59', change: '+1.24%' },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    price: '428.15',
    change: '-0.37%',
  },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: '135.40', change: '+2.81%' },
  {
    symbol: 'AMZN',
    name: 'Amazon.com Inc.',
    price: '197.12',
    change: '+0.52%',
  },
];

const meta: Meta<TableArgs> = {
  title: 'Components/Table',
  component: 'mds-table',
  subcomponents: {
    'Table Head': 'mds-table-head',
    'Table Body': 'mds-table-body',
    'Table Row': 'mds-table-row',
    'Table Header': 'mds-table-header',
    'Table Cell': 'mds-table-cell',
  },
  args: {
    caption: 'Watchlist',
    striped: false,
    stickyFirstColumn: false,
  },
  render: ({ caption, striped, stickyFirstColumn }) => html`
    <mds-table
      caption=${caption}
      ?striped=${striped}
      ?sticky-first-column=${stickyFirstColumn}
    >
      <mds-table-head>
        <mds-table-row>
          <mds-table-header>Symbol</mds-table-header>
          <mds-table-header>Name</mds-table-header>
          <mds-table-header align="end">Price</mds-table-header>
          <mds-table-header align="end">Change</mds-table-header>
        </mds-table-row>
      </mds-table-head>
      <mds-table-body>
        ${rows.map(
          (row) => html`
            <mds-table-row>
              <mds-table-header>${row.symbol}</mds-table-header>
              <mds-table-cell>${row.name}</mds-table-cell>
              <mds-table-cell align="end">${row.price}</mds-table-cell>
              <mds-table-cell align="end">${row.change}</mds-table-cell>
            </mds-table-row>
          `
        )}
      </mds-table-body>
    </mds-table>
  `,
};

export default meta;

type Story = StoryObj<TableArgs>;

export const Default: Story = {};

export const Striped: Story = {
  args: { striped: true },
};

// Narrow enough that the columns scroll sideways under the sticky first one.
export const StickyFirstColumn: Story = {
  args: { stickyFirstColumn: true, striped: true },
  decorators: [(story) => html`<div style="max-width: 280px">${story()}</div>`],
};
