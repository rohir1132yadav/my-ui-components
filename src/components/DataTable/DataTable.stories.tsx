import type { Meta, StoryObj } from '@storybook/react';
import DataTable, { type Column } from './DataTable';

// Sample data types
interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  lastLogin: string;
  avatar?: string;
}

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  rating: number;
}

// Sample data
const users: User[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Admin',
    status: 'active',
    lastLogin: '2024-01-15',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    role: 'User',
    status: 'active',
    lastLogin: '2024-01-14',
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob.johnson@example.com',
    role: 'Editor',
    status: 'inactive',
    lastLogin: '2024-01-10',
  },
  {
    id: 4,
    name: 'Alice Brown',
    email: 'alice.brown@example.com',
    role: 'User',
    status: 'active',
    lastLogin: '2024-01-13',
  },
  {
    id: 5,
    name: 'Charlie Wilson',
    email: 'charlie.wilson@example.com',
    role: 'Admin',
    status: 'active',
    lastLogin: '2024-01-12',
  },
];

const products: Product[] = [
  {
    id: 1,
    name: 'Laptop Pro',
    category: 'Electronics',
    price: 1299.99,
    stock: 15,
    rating: 4.5,
  },
  {
    id: 2,
    name: 'Wireless Mouse',
    category: 'Accessories',
    price: 29.99,
    stock: 50,
    rating: 4.2,
  },
  {
    id: 3,
    name: 'Mechanical Keyboard',
    category: 'Accessories',
    price: 149.99,
    stock: 8,
    rating: 4.8,
  },
  {
    id: 4,
    name: 'Monitor 4K',
    category: 'Electronics',
    price: 399.99,
    stock: 12,
    rating: 4.6,
  },
];

// Column definitions
const userColumns: Column<User>[] = [
  {
    key: 'name',
    title: 'Name',
    dataIndex: 'name',
    sortable: true,
  },
  {
    key: 'email',
    title: 'Email',
    dataIndex: 'email',
    sortable: true,
  },
  {
    key: 'role',
    title: 'Role',
    dataIndex: 'role',
    sortable: true,
  },
  {
    key: 'status',
    title: 'Status',
    dataIndex: 'status',
    sortable: true,
    render: (value: string) => (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${value === 'active'
          ? 'bg-green-100 text-green-800'
          : 'bg-red-100 text-red-800'
          }`}
      >
        {value}
      </span>
    ),
  },
  {
    key: 'lastLogin',
    title: 'Last Login',
    dataIndex: 'lastLogin',
    sortable: true,
  },
];

const productColumns: Column<Product>[] = [
  {
    key: 'name',
    title: 'Product Name',
    dataIndex: 'name',
    sortable: true,
  },
  {
    key: 'category',
    title: 'Category',
    dataIndex: 'category',
    sortable: true,
  },
  {
    key: 'price',
    title: 'Price',
    dataIndex: 'price',
    sortable: true,
    align: 'right',
    render: (value: number) => `$${value.toFixed(2)}`,
  },
  {
    key: 'stock',
    title: 'Stock',
    dataIndex: 'stock',
    sortable: true,
    align: 'center',
    render: (value: number) => (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${value > 20
          ? 'bg-green-100 text-green-800'
          : value > 10
            ? 'bg-yellow-100 text-yellow-800'
            : 'bg-red-100 text-red-800'
          }`}
      >
        {value}
      </span>
    ),
  },
  {
    key: 'rating',
    title: 'Rating',
    dataIndex: 'rating',
    sortable: true,
    align: 'center',
    render: (value: number) => (
      <div className="flex items-center">
        <span className="text-yellow-400">★</span>
        <span className="ml-1">{value}</span>
      </div>
    ),
  },
];

const meta: Meta<typeof DataTable<any>> = {
  title: 'Components/DataTable',
  component: DataTable,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A flexible data table component with sorting, selection, and loading states.',
      },
    },
  },
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size of the table',
    },
    loading: {
      control: { type: 'boolean' },
      description: 'Whether the table is in a loading state',
    },
    selectable: {
      control: { type: 'boolean' },
      description: 'Whether rows can be selected',
    },
    striped: {
      control: { type: 'boolean' },
      description: 'Whether to show alternating row colors',
    },
    hoverable: {
      control: { type: 'boolean' },
      description: 'Whether rows have hover effects',
    },
    emptyText: {
      control: { type: 'text' },
      description: 'Text to show when table is empty',
    },
    loadingText: {
      control: { type: 'text' },
      description: 'Text to show when table is loading',
    },
  },
  args: {
    onRowSelect: () => { },
    onSort: () => { },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {
    data: users,
    columns: userColumns,
  },
};

// With selection
export const WithSelection: Story = {
  args: {
    data: users,
    columns: userColumns,
    selectable: true,
  },
};

// Loading state
export const Loading: Story = {
  args: {
    data: [],
    columns: userColumns,
    loading: true,
    loadingText: 'Loading users...',
  },
};

// Empty state
export const Empty: Story = {
  args: {
    data: [],
    columns: userColumns,
    emptyText: 'No users found',
  },
};

// Different sizes
export const Small: Story = {
  args: {
    data: users,
    columns: userColumns,
    size: 'sm',
  },
};

export const Large: Story = {
  args: {
    data: users,
    columns: userColumns,
    size: 'lg',
  },
};

// Without stripes
export const NoStripes: Story = {
  args: {
    data: users,
    columns: userColumns,
    striped: false,
  },
};

// Without hover effects
export const NoHover: Story = {
  args: {
    data: users,
    columns: userColumns,
    hoverable: false,
  },
};

// Products table
export const Products: Story = {
  args: {
    data: products,
    columns: productColumns,
    selectable: true,
  },
};

// Complex example with custom rendering
export const ComplexExample: Story = {
  args: {
    data: users,
    columns: [
      {
        key: 'avatar',
        title: '',
        dataIndex: 'name',
        width: 50,
        render: (_, record) => (
          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-primary-600 font-medium text-sm">
              {record.name.charAt(0)}
            </span>
          </div>
        ),
      },
      ...userColumns,
      {
        key: 'actions',
        title: 'Actions',
        dataIndex: 'id',
        width: 120,
        render: () => (
          <div className="flex gap-2">
            <button className="text-primary-600 hover:text-primary-800 text-sm">
              Edit
            </button>
            <button className="text-red-600 hover:text-red-800 text-sm">
              Delete
            </button>
          </div>
        ),
      },
    ],
    selectable: true,
  },
};

// Large dataset
export const LargeDataset: Story = {
  args: {
    data: Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      role: ['Admin', 'User', 'Editor'][i % 3],
      status: i % 4 === 0 ? 'inactive' : 'active',
      lastLogin: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split('T')[0],
    })),
    columns: userColumns,
    selectable: true,
  },
};

// Interactive playground
export const Playground: Story = {
  args: {
    data: users,
    columns: userColumns,
    size: 'md',
    loading: false,
    selectable: true,
    striped: true,
    hoverable: true,
    emptyText: 'No data available',
    loadingText: 'Loading...',
  },
};

// Showcase different features
export const FeatureShowcase: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold mb-4">Basic Table</h3>
        <DataTable
          data={users.slice(0, 3)}
          columns={userColumns}
        />
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">With Selection</h3>
        <DataTable
          data={users.slice(0, 3)}
          columns={userColumns}
          selectable={true}
        />
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Products Table</h3>
        <DataTable
          data={products}
          columns={productColumns}
          selectable={true}
        />
      </div>
    </div>
  ),
};
