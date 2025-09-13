import type { Meta, StoryObj } from '@storybook/react';
import InputField from './InputField';

const meta: Meta<typeof InputField> = {
  title: 'Components/InputField/Simple',
  component: InputField,
  parameters: {
    layout: 'centered',
  },
  args: {
    onChange: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    label: 'Basic Input',
    placeholder: 'Enter text here',
  },
};

export const WithValue: Story = {
  args: {
    label: 'Input with Value',
    value: 'Hello World',
    placeholder: 'Enter text here',
  },
};
