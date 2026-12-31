import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './badge';
import type { BadgeVariant } from './badge';

interface BadgeArgs {
  label: string;
  variant: BadgeVariant;
}

const meta: Meta<BadgeArgs> = {
  title: 'Components/Badge',
  component: 'mds-badge',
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
  render: ({ label, variant }) => html`
    <mds-badge variant=${variant}>${label}</mds-badge>
  `,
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
