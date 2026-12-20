import type { Meta, StoryObj } from '@storybook/html-vite';

interface TableArgs {
  caption: string;
  striped: boolean;
}

const rows = [
  ['AAPL', 'Apple Inc.', '231.59', '+1.24%'],
  ['MSFT', 'Microsoft Corp.', '428.15', '-0.37%'],
  ['NVDA', 'NVIDIA Corp.', '135.40', '+2.81%'],
  ['AMZN', 'Amazon.com Inc.', '197.12', '+0.52%'],
];

const meta: Meta<TableArgs> = {
  title: 'Components/Table',
  args: {
    caption: 'Watchlist',
    striped: false,
  },
  render: ({ caption, striped }) => `
    <div class="mds-table${striped ? ' mds-table--striped' : ''}">
      <table class="mds-table__table">
        <caption class="mds-table__caption">${caption}</caption>
        <thead class="mds-table__head">
          <tr class="mds-table__row">
            <th class="mds-table__header" scope="col">Symbol</th>
            <th class="mds-table__header" scope="col">Name</th>
            <th class="mds-table__header mds-table__header--end" scope="col">Price</th>
            <th class="mds-table__header mds-table__header--end" scope="col">Change</th>
          </tr>
        </thead>
        <tbody class="mds-table__body">
          ${rows
            .map(
              ([symbol, name, price, change]) => `
                <tr class="mds-table__row">
                  <th class="mds-table__header" scope="row">${symbol}</th>
                  <td class="mds-table__cell">${name}</td>
                  <td class="mds-table__cell mds-table__cell--end">${price}</td>
                  <td class="mds-table__cell mds-table__cell--end">${change}</td>
                </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>`,
};

export default meta;

type Story = StoryObj<TableArgs>;

export const Default: Story = {};

export const Striped: Story = {
  args: { striped: true },
};
