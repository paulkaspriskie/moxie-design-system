import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import './card';

interface CardArgs {
  content: string;
}

const meta: Meta<CardArgs> = {
  title: 'Components/Card',
  component: 'mds-card',
  args: {
    content: 'Your plan renews on March 1.',
  },
  render: ({ content }) => html`<mds-card>${content}</mds-card>`,
};

export default meta;

type Story = StoryObj<CardArgs>;

export const Default: Story = {};
