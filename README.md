# My UI Components

A modern React component library built with TypeScript, TailwindCSS, and Storybook. This project showcases two fully-featured components: InputField and DataTable, designed with accessibility, flexibility, and modern development practices in mind.

## 🚀 Features

- **InputField Component**: A flexible input component with validation states, multiple variants, and accessibility features
- **DataTable Component**: A powerful data table with sorting, selection, and loading states
- **TypeScript**: Full type safety and IntelliSense support
- **TailwindCSS**: Modern, utility-first CSS framework for styling
- **Storybook**: Interactive component documentation and testing
- **Vitest**: Fast unit testing with excellent TypeScript support
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- **Responsive Design**: Mobile-first approach with responsive layouts

## 📦 Components

### InputField

A comprehensive input component with the following features:

- **Variants**: Filled, outlined, and ghost styles
- **Sizes**: Small, medium, and large
- **States**: Normal, disabled, invalid, and loading
- **Features**: Clear button, password toggle, helper text, error messages
- **Accessibility**: ARIA labels, keyboard navigation, screen reader support

### DataTable

A feature-rich data table component with:

- **Sorting**: Click column headers to sort data
- **Selection**: Single and multiple row selection
- **Loading States**: Built-in loading and empty state handling
- **Custom Rendering**: Custom cell content and styling
- **Responsive**: Horizontal scrolling on smaller screens
- **Accessibility**: Keyboard navigation and ARIA attributes

## 🛠️ Tech Stack

- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe development
- **TailwindCSS** - Utility-first CSS framework
- **Storybook** - Component development and documentation
- **Vitest** - Fast unit testing
- **Vite** - Lightning-fast build tool
- **Heroicons** - Beautiful SVG icons

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd my-ui-components
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open Storybook to explore components:
```bash
npm run storybook
```

5. Run tests:
```bash
npm test
```

## 📚 Usage

### InputField

```tsx
import InputField from './components/InputField/InputField';

function App() {
  const [value, setValue] = useState('');

  return (
    <InputField
      label="Email Address"
      placeholder="Enter your email"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      variant="outlined"
      size="md"
      required
      helperText="We will never share your email"
    />
  );
}
```

### DataTable

```tsx
import DataTable, { Column } from './components/DataTable/DataTable';

interface User {
  id: number;
  name: string;
  email: string;
  status: 'active' | 'inactive';
}

const columns: Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  { 
    key: 'status', 
    title: 'Status', 
    dataIndex: 'status',
    render: (value) => (
      <span className={value === 'active' ? 'text-green-600' : 'text-red-600'}>
        {value}
      </span>
    )
  },
];

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUsers, setSelectedUsers] = useState<User[]>([]);

  return (
    <DataTable
      data={users}
      columns={columns}
      selectable
      onRowSelect={setSelectedUsers}
      onSort={(column, direction) => {
        // Handle sorting logic
      }}
    />
  );
}
```

## 🎨 Styling

This project uses TailwindCSS for styling. The components are designed with a consistent design system:

- **Colors**: Primary, gray, success, error, and warning color palettes
- **Spacing**: Consistent spacing scale
- **Typography**: Responsive font sizes and weights
- **Shadows**: Subtle shadow system for depth
- **Dark Mode**: Built-in dark mode support

## 🧪 Testing

Run the test suite:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 📖 Storybook

Storybook provides an interactive playground for all components:

```bash
npm run storybook
```

Visit `http://localhost:6006` to explore:
- Component documentation
- Interactive controls
- Accessibility testing
- Visual regression testing

## 🏗️ Build

Build the project for production:

```bash
npm run build
```

Build Storybook for deployment:

```bash
npm run build-storybook
```

## 📁 Project Structure

```
src/
├── components/
│   ├── InputField/
│   │   ├── InputField.tsx          # Main component
│   │   ├── InputField.stories.tsx  # Storybook stories
│   │   └── InputField.test.tsx     # Unit tests
│   └── DataTable/
│       ├── DataTable.tsx           # Main component
│       ├── DataTable.stories.tsx   # Storybook stories
│       └── DataTable.test.tsx      # Unit tests
├── stories/                        # Example stories
├── index.css                       # Global styles
└── main.tsx                        # App entry point
```

## 🎯 Component API

### InputField Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | `''` | Input value |
| `onChange` | `(e: ChangeEvent) => void` | - | Change handler |
| `label` | `string` | - | Input label |
| `placeholder` | `string` | - | Placeholder text |
| `helperText` | `string` | - | Helper text below input |
| `errorMessage` | `string` | - | Error message |
| `disabled` | `boolean` | `false` | Disabled state |
| `invalid` | `boolean` | `false` | Invalid state |
| `variant` | `'filled' \| 'outlined' \| 'ghost'` | `'outlined'` | Visual variant |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Input size |
| `type` | `'text' \| 'password' \| 'email' \| 'number'` | `'text'` | Input type |
| `clearable` | `boolean` | `false` | Show clear button |
| `showPasswordToggle` | `boolean` | `false` | Show password toggle |
| `loading` | `boolean` | `false` | Loading state |
| `required` | `boolean` | `false` | Required field |

### DataTable Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `T[]` | - | Table data |
| `columns` | `Column<T>[]` | - | Column definitions |
| `loading` | `boolean` | `false` | Loading state |
| `selectable` | `boolean` | `false` | Enable row selection |
| `onRowSelect` | `(rows: T[]) => void` | - | Selection handler |
| `onSort` | `(column: keyof T, direction: 'asc' \| 'desc') => void` | - | Sort handler |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Table size |
| `striped` | `boolean` | `true` | Alternating row colors |
| `hoverable` | `boolean` | `true` | Row hover effects |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [TailwindCSS](https://tailwindcss.com/) - Styling
- [Storybook](https://storybook.js.org/) - Component development
- [Heroicons](https://heroicons.com/) - Icons
- [Vitest](https://vitest.dev/) - Testing
