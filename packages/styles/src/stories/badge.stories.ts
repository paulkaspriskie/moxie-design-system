import type { Meta, StoryObj } from '@storybook/html-vite';

interface BadgeArgs {
  label: string;
  variant: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

const meta: Meta<BadgeArgs> = {
  title: 'Components/Badge',
  args: {
    label: 'Draft',
    variant: 'neutral',
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['neutral', 'primary', 'success', 'warning', 'danger'],
    },
  },
  render: ({ label, variant }) => {
    const badge = document.createElement('span');

    badge.className = [
      'mds-badge',
      variant !== 'neutral' && `mds-badge--${variant}`,
    ]
      .filter(Boolean)
      .join(' ');
    badge.textContent = label;

    return badge;
  },
};

export default meta;

type Story = StoryObj<BadgeArgs>;

export const Neutral: Story = {};

export const Primary: Story = {
  args: { label: 'New', variant: 'primary' },
};

export const Success: Story = {
  args: { label: 'Active', variant: 'success' },
};

export const Warning: Story = {
  args: { label: 'Pending', variant: 'warning' },
};

export const Danger: Story = {
  args: { label: 'Failed', variant: 'danger' },
};
