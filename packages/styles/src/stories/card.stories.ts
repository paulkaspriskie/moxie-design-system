import type { Meta, StoryObj } from '@storybook/html-vite';

interface CardArgs {
  content: string;
}

const meta: Meta<CardArgs> = {
  title: 'Components/Card',
  args: {
    content: 'Your plan renews on March 1.',
  },
  render: ({ content }) => {
    const card = document.createElement('div');

    card.className = 'mds-card';
    card.textContent = content;

    return card;
  },
};

export default meta;

type Story = StoryObj<CardArgs>;

export const Default: Story = {};
