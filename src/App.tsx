import { useState } from 'react';
import InputField from './components/InputField/InputField';
import DataTable, { type Column } from './components/DataTable/DataTable';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  lastLogin: string;
}

const sampleUsers: User[] = [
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
];

const columns: Column<User>[] = [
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
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          value === 'active'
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

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [selectedUsers, setSelectedUsers] = useState<User[]>([]);
  const [tableLoading, setTableLoading] = useState(false);

  const handleInputChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleSort = (column: keyof User, direction: 'asc' | 'desc') => {
    console.log(`Sorting by ${String(column)} in ${direction} order`);
    // In a real app, you would implement the actual sorting logic here
  };

  const handleRowSelect = (rows: User[]) => {
    setSelectedUsers(rows);
    console.log('Selected users:', rows);
  };

  const simulateLoading = () => {
    setTableLoading(true);
    setTimeout(() => {
      setTableLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            My UI Components Demo
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A showcase of modern React components built with TypeScript, TailwindCSS, and accessibility in mind.
          </p>
        </div>

        {/* InputField Examples */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8">InputField Component</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-6">User Registration Form</h3>
              
              <div className="space-y-6">
                <InputField
                  label="Full Name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleInputChange('name')}
                  variant="outlined"
                  size="md"
                  required
                  clearable
                  helperText="Enter your first and last name"
                />

                <InputField
                  label="Email Address"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleInputChange('email')}
                  variant="outlined"
                  size="md"
                  required
                  clearable
                  helperText="We will never share your email"
                />

                <InputField
                  label="Password"
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleInputChange('password')}
                  variant="outlined"
                  size="md"
                  required
                  showPasswordToggle
                  helperText="Password must be at least 8 characters"
                />
              </div>
            </div>

            {/* Variants Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-6">Input Variants</h3>
              
              <div className="space-y-6">
                <InputField
                  variant="filled"
                  label="Filled Input"
                  placeholder="This is a filled input"
                  helperText="Filled variant with background color"
                />

                <InputField
                  variant="outlined"
                  label="Outlined Input"
                  placeholder="This is an outlined input"
                  helperText="Outlined variant with border"
                />

                <InputField
                  variant="ghost"
                  label="Ghost Input"
                  placeholder="This is a ghost input"
                  helperText="Ghost variant with bottom border only"
                />
              </div>
            </div>
          </div>

          {/* States Section */}
          <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-6">Input States</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <InputField
                label="Normal State"
                placeholder="Normal input"
                helperText="This is a normal input"
              />

              <InputField
                label="Disabled State"
                placeholder="Disabled input"
                disabled
                value="Disabled value"
              />

              <InputField
                label="Invalid State"
                placeholder="Invalid input"
                invalid
                errorMessage="This field is required"
                value="invalid@"
              />

              <InputField
                label="Loading State"
                placeholder="Loading input"
                loading
                value="Loading..."
              />
            </div>
          </div>
        </div>

        {/* DataTable Examples */}
        <div className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-semibold text-gray-900">DataTable Component</h2>
            <div className="flex gap-4">
              <button
                onClick={simulateLoading}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Simulate Loading
              </button>
              {selectedUsers.length > 0 && (
                <div className="px-4 py-2 bg-green-100 text-green-800 rounded-md">
                  {selectedUsers.length} user(s) selected
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <DataTable
              data={sampleUsers}
              columns={columns}
              loading={tableLoading}
              selectable
              onRowSelect={handleRowSelect}
              onSort={handleSort}
              size="md"
              striped
              hoverable
            />
          </div>
        </div>

        {/* Features Overview */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Component Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">InputField Features</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Multiple variants (filled, outlined, ghost)</li>
                <li>• Three sizes (small, medium, large)</li>
                <li>• Validation states (normal, invalid, disabled, loading)</li>
                <li>• Clear button and password toggle</li>
                <li>• Helper text and error messages</li>
                <li>• Full accessibility support</li>
                <li>• TypeScript support</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">DataTable Features</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Column sorting (ascending, descending)</li>
                <li>• Row selection (single and multiple)</li>
                <li>• Loading and empty states</li>
                <li>• Custom cell rendering</li>
                <li>• Responsive design</li>
                <li>• Keyboard navigation</li>
                <li>• Accessibility compliance</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500">
          <p>Built with React, TypeScript, TailwindCSS, and Storybook</p>
          <p className="mt-2">
            <a 
              href="http://localhost:6006" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 underline"
            >
              View Storybook Documentation
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
