import type { Meta, StoryObj } from '@storybook/react';
import InputField from './InputField';

const meta: Meta<typeof InputField> = {
  title: 'Components/InputField',
  component: InputField,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A flexible input component with validation states, multiple variants, and accessibility features.',
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['filled', 'outlined', 'ghost'],
      description: 'Visual style variant of the input field',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size of the input field',
    },
    type: {
      control: { type: 'select' },
      options: ['text', 'password', 'email', 'number'],
      description: 'Input type',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Whether the input is disabled',
    },
    invalid: {
      control: { type: 'boolean' },
      description: 'Whether the input is in an invalid state',
    },
    loading: {
      control: { type: 'boolean' },
      description: 'Whether the input is in a loading state',
    },
    clearable: {
      control: { type: 'boolean' },
      description: 'Whether to show a clear button when input has value',
    },
    showPasswordToggle: {
      control: { type: 'boolean' },
      description: 'Whether to show password visibility toggle (only for password type)',
    },
    required: {
      control: { type: 'boolean' },
      description: 'Whether the input is required',
    },
    value: {
      control: { type: 'text' },
      description: 'Input value',
    },
    label: {
      control: { type: 'text' },
      description: 'Input label',
    },
    placeholder: {
      control: { type: 'text' },
      description: 'Input placeholder',
    },
    helperText: {
      control: { type: 'text' },
      description: 'Helper text below the input',
    },
    errorMessage: {
      control: { type: 'text' },
      description: 'Error message to display',
    },
  },
  args: {
    onChange: () => {},
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {
    label: 'Email Address',
    placeholder: 'Enter your email',
    helperText: 'We will never share your email with anyone else.',
  },
};

// Variants
export const Filled: Story = {
  args: {
    variant: 'filled',
    label: 'Filled Input',
    placeholder: 'This is a filled input',
    helperText: 'Filled variant with background color',
  },
};

export const Outlined: Story = {
  args: {
    variant: 'outlined',
    label: 'Outlined Input',
    placeholder: 'This is an outlined input',
    helperText: 'Outlined variant with border',
  },
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    label: 'Ghost Input',
    placeholder: 'This is a ghost input',
    helperText: 'Ghost variant with bottom border only',
  },
};

// Sizes
export const Small: Story = {
  args: {
    size: 'sm',
    label: 'Small Input',
    placeholder: 'Small size input',
  },
};

export const Medium: Story = {
  args: {
    size: 'md',
    label: 'Medium Input',
    placeholder: 'Medium size input (default)',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    label: 'Large Input',
    placeholder: 'Large size input',
  },
};

// States
export const Disabled: Story = {
  args: {
    label: 'Disabled Input',
    placeholder: 'This input is disabled',
    disabled: true,
    value: 'Disabled value',
  },
};

export const Invalid: Story = {
  args: {
    label: 'Invalid Input',
    placeholder: 'This input has an error',
    invalid: true,
    errorMessage: 'This field is required',
    value: 'invalid@',
  },
};

export const Loading: Story = {
  args: {
    label: 'Loading Input',
    placeholder: 'This input is loading',
    loading: true,
    value: 'Loading...',
  },
};

// Input types
export const Password: Story = {
  args: {
    type: 'password',
    label: 'Password',
    placeholder: 'Enter your password',
    showPasswordToggle: true,
  },
};

export const Email: Story = {
  args: {
    type: 'email',
    label: 'Email',
    placeholder: 'Enter your email address',
    helperText: 'We will use this to contact you',
  },
};

export const Number: Story = {
  args: {
    type: 'number',
    label: 'Age',
    placeholder: 'Enter your age',
    helperText: 'Must be between 18 and 100',
  },
};

// Features
export const WithClearButton: Story = {
  args: {
    label: 'Clearable Input',
    placeholder: 'Type something and clear it',
    clearable: true,
    value: 'This can be cleared',
  },
};

export const Required: Story = {
  args: {
    label: 'Required Field',
    placeholder: 'This field is required',
    required: true,
    helperText: 'This field is mandatory',
  },
};

// Complex example
export const ComplexExample: Story = {
  args: {
    label: 'Full Name',
    placeholder: 'Enter your full name',
    variant: 'outlined',
    size: 'md',
    required: true,
    clearable: true,
    helperText: 'Enter your first and last name',
    value: 'John Doe',
  },
};

// Error state with helper text
export const ErrorWithHelper: Story = {
  args: {
    label: 'Username',
    placeholder: 'Choose a username',
    invalid: true,
    errorMessage: 'Username must be at least 3 characters long',
    helperText: 'This will be your public username',
    value: 'ab',
  },
};

// Password with toggle
export const PasswordWithToggle: Story = {
  args: {
    type: 'password',
    label: 'Password',
    placeholder: 'Enter a strong password',
    showPasswordToggle: true,
    helperText: 'Password must be at least 8 characters',
    value: 'mypassword123',
  },
};

// All variants showcase
export const AllVariants: Story = {
  render: () => (
    <div className="space-y-6 w-96">
      <div>
        <h3 className="text-lg font-semibold mb-4">Input Variants</h3>
        <div className="space-y-4">
          <InputField
            variant="filled"
            label="Filled"
            placeholder="Filled variant"
            helperText="With background color"
          />
          <InputField
            variant="outlined"
            label="Outlined"
            placeholder="Outlined variant"
            helperText="With border"
          />
          <InputField
            variant="ghost"
            label="Ghost"
            placeholder="Ghost variant"
            helperText="With bottom border only"
          />
        </div>
      </div>
    </div>
  ),
};

// All sizes showcase
export const AllSizes: Story = {
  render: () => (
    <div className="space-y-6 w-96">
      <div>
        <h3 className="text-lg font-semibold mb-4">Input Sizes</h3>
        <div className="space-y-4">
          <InputField
            size="sm"
            label="Small"
            placeholder="Small size"
          />
          <InputField
            size="md"
            label="Medium"
            placeholder="Medium size (default)"
          />
          <InputField
            size="lg"
            label="Large"
            placeholder="Large size"
          />
        </div>
      </div>
    </div>
  ),
};

// Interactive playground
export const Playground: Story = {
  args: {
    label: 'Playground Input',
    placeholder: 'Try different combinations',
    variant: 'outlined',
    size: 'md',
    type: 'text',
    clearable: true,
    showPasswordToggle: false,
    disabled: false,
    invalid: false,
    loading: false,
    required: false,
    helperText: 'This is a playground for testing different props',
  },
};
