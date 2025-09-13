import type { Meta, StoryObj } from '@storybook/react';
import DataTable from './DataTable';

const meta: Meta<typeof DataTable<any>> = {
  title: 'Components/DataTable/Simple',
  component: DataTable,
  parameters: {
    layout: 'padded',
  },
  args: {
    onRowSelect: () => {},
    onSort: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const simpleData = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
];

const simpleColumns = [
  { key: 'name', title: 'Name', dataIndex: 'name' as keyof typeof simpleData[0] },
  { key: 'email', title: 'Email', dataIndex: 'email' as keyof typeof simpleData[0] },
];

export const Basic: Story = {
  args: {
    data: simpleData,
    columns: simpleColumns,
  },
};

export const WithSelection: Story = {
  args: {
    data: simpleData,
    columns: simpleColumns,
    selectable: true,
  },
};
