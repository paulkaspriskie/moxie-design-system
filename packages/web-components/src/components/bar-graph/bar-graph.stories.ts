import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './bar-graph';
import type { BarGraphDataset, BarGraphOrientation } from './bar-graph';

interface BarGraphArgs {
  labels: string[];
  datasets: BarGraphDataset[];
  height: number;
  orientation: BarGraphOrientation;
  formatValue?: (value: number) => string;
}

const meta: Meta<BarGraphArgs> = {
  title: 'Components/Bar Graph',
  component: 'mds-bar-graph',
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
  render: ({ labels, datasets, height, orientation, formatValue }) => html`
    <mds-bar-graph
      .labels=${labels}
      .datasets=${datasets}
      height=${height}
      orientation=${orientation}
      .formatValue=${formatValue ?? ((value: number) => value.toLocaleString())}
    ></mds-bar-graph>
  `,
};

export default meta;

type Story = StoryObj<BarGraphArgs>;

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
