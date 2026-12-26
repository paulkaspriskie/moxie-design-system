import type { Meta, StoryObj } from '@storybook/react-vite';
import { BarGraph } from './BarGraph';

const meta = {
  title: 'Components/Bar Graph',
  component: BarGraph,
  args: {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    datasets: [
      { label: 'Revenue', color: '#0f62fe', values: [120, 150, 90, 180] },
      { label: 'Costs', color: '#8a3ffc', values: [80, 95, 110, 100] },
    ],
    height: 300,
    orientation: 'vertical',
  },
  argTypes: {
    orientation: {
      control: 'inline-radio',
      options: ['vertical', 'horizontal'],
    },
  },
} satisfies Meta<typeof BarGraph>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Vertical: Story = {};

export const Horizontal: Story = {
  args: { orientation: 'horizontal' },
};

export const NegativeValues: Story = {
  args: {
    datasets: [
      { label: 'Profit', color: '#24a148', values: [40, -25, 60, -10] },
    ],
  },
};

const compactCurrency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  maximumFractionDigits: 2,
});

/** Hover a quarter, or press and hold it on a touch screen. */
export const FormattedValues: Story = {
  args: {
    labels: ['Q1 ’26', 'Q2 ’26', 'Q3 ’26', 'Q4 ’26'],
    datasets: [
      {
        label: 'Revenue',
        color: '#0f62fe',
        values: [143_756e6, 111_184e6, 109_417e6, 114_477e6],
      },
      {
        label: 'Net Income',
        color: '#24a148',
        values: [42_097e6, 29_578e6, 29_789e6, 30_711e6],
      },
    ],
    formatValue: (value) => compactCurrency.format(value),
  },
};
