import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../button/button';
import './tooltip';

interface TooltipArgs {
  content: string;
  placement: 'top' | 'bottom' | 'left' | 'right';
}

const meta: Meta<TooltipArgs> = {
  title: 'Components/Tooltip',
  component: 'mds-tooltip',
  args: {
    content: 'Saves a copy to your drafts',
    placement: 'top',
  },
  argTypes: {
    placement: {
      control: 'inline-radio',
      options: ['top', 'bottom', 'left', 'right'],
    },
  },
  decorators: [
    (story) => html`
      <div style="padding: 4rem; text-align: center">${story()}</div>
    `,
  ],
  render: ({ content, placement }) => html`
    <mds-tooltip content=${content} placement=${placement}>
      <mds-button>Save</mds-button>
    </mds-tooltip>
  `,
};

export default meta;

type Story = StoryObj<TooltipArgs>;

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
  },
  render: ({ content, placement }) => html`
    <mds-tooltip content=${content} placement=${placement}>
      <mds-button variant="secondary">Archive</mds-button>
    </mds-tooltip>
  `,
};

/** Any focusable element works as the trigger. */
export const NativeButton: Story = {
  args: { content: 'Reload the latest data' },
  render: ({ content, placement }) => html`
    <mds-tooltip content=${content} placement=${placement}>
      <button type="button" aria-label="Refresh">
        <span aria-hidden="true">↻</span>
      </button>
    </mds-tooltip>
  `,
};
