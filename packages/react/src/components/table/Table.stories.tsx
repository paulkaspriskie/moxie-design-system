import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './Table';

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

const meta = {
  title: 'Components/Table',
  component: Table,
  subcomponents: {
    'Table Head': TableHead,
    'Table Body': TableBody,
    'Table Row': TableRow,
    'Table Header': TableHeader,
    'Table Cell': TableCell,
  },
  args: {
    caption: 'Watchlist',
    striped: false,
    stickyFirstColumn: false,
    children: [
      <TableHead key="head">
        <TableRow>
          <TableHeader>Symbol</TableHeader>
          <TableHeader>Name</TableHeader>
          <TableHeader align="end">Price</TableHeader>
          <TableHeader align="end">Change</TableHeader>
        </TableRow>
      </TableHead>,
      <TableBody key="body">
        {rows.map((row) => (
          <TableRow key={row.symbol}>
            <TableHeader>{row.symbol}</TableHeader>
            <TableCell>{row.name}</TableCell>
            <TableCell align="end">{row.price}</TableCell>
            <TableCell align="end">{row.change}</TableCell>
          </TableRow>
        ))}
      </TableBody>,
    ],
  },
  argTypes: {
    children: { control: false },
  },
} satisfies Meta<typeof Table>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Striped: Story = {
  args: { striped: true },
};

// Narrow enough that the columns scroll sideways under the sticky first one.
export const StickyFirstColumn: Story = {
  args: { stickyFirstColumn: true, striped: true },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 280 }}>
        <Story />
      </div>
    ),
  ],
};
