import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './table';

interface TableArgs {
  caption: string;
  striped: boolean;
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
    TableHead: 'mds-table-head',
    TableBody: 'mds-table-body',
    TableRow: 'mds-table-row',
    TableHeader: 'mds-table-header',
    TableCell: 'mds-table-cell',
  },
  args: {
    caption: 'Watchlist',
    striped: false,
  },
  render: ({ caption, striped }) => html`
    <mds-table caption=${caption} ?striped=${striped}>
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
