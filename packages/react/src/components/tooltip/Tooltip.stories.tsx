import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/Button';
import { Tooltip } from './Tooltip';

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  args: {
    content: 'Saves a copy to your drafts',
    placement: 'top',
    children: <Button>Save</Button>,
  },
  argTypes: {
    placement: {
      control: 'inline-radio',
      options: ['top', 'bottom', 'left', 'right'],
    },
    children: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '4rem', textAlign: 'center' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Tooltip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Top: Story = {};

export const Bottom: Story = {
  args: { placement: 'bottom' },
};

export const Left: Story = {
  args: { placement: 'left' },
};

export const Right: Story = {
  args: { placement: 'right' },
};

/** Long text wraps instead of running off small or zoomed-in screens. */
export const LongContent: Story = {
  args: {
    content:
      'Archived projects are hidden from your team, but you can restore them from Settings at any time.',
    children: <Button variant="secondary">Archive</Button>,
  },
};

/** The `aria-label` names the button; the tooltip adds to it. */
export const IconButton: Story = {
  args: {
    content: 'Reload the latest data',
    children: (
      <Button variant="secondary" aria-label="Refresh">
        <span aria-hidden="true">↻</span>
      </Button>
    ),
  },
};
