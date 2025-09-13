import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import InputField from './InputField';

describe('InputField', () => {
  it('renders with basic props', () => {
    render(
      <InputField
        label="Test Label"
        placeholder="Test placeholder"
        helperText="Test helper text"
      />
    );

    expect(screen.getByLabelText('Test Label')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Test placeholder')).toBeInTheDocument();
    expect(screen.getByText('Test helper text')).toBeInTheDocument();
  });

  it('handles value changes', () => {
    const handleChange = vi.fn();
    render(
      <InputField
        label="Test Input"
        onChange={handleChange}
      />
    );

    const input = screen.getByLabelText('Test Input');
    fireEvent.change(input, { target: { value: 'test value' } });

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith(
      expect.objectContaining({
        target: expect.objectContaining({ value: 'test value' }),
      })
    );
  });

  it('shows error message when invalid', () => {
    render(
      <InputField
        label="Test Input"
        invalid={true}
        errorMessage="This field is required"
      />
    );

    expect(screen.getByText('This field is required')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('shows required indicator', () => {
    render(
      <InputField
        label="Required Field"
        required={true}
      />
    );

    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('disables input when disabled prop is true', () => {
    render(
      <InputField
        label="Disabled Input"
        disabled={true}
        value="disabled value"
      />
    );

    const input = screen.getByLabelText('Disabled Input');
    expect(input).toBeDisabled();
  });

  it('shows loading state', () => {
    render(
      <InputField
        label="Loading Input"
        loading={true}
      />
    );

    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('clears value when clear button is clicked', () => {
    const handleChange = vi.fn();
    render(
      <InputField
        label="Clearable Input"
        value="test value"
        clearable={true}
        onChange={handleChange}
      />
    );

    const clearButton = screen.getByLabelText('Clear input');
    fireEvent.click(clearButton);

    expect(handleChange).toHaveBeenCalledWith(
      expect.objectContaining({
        target: expect.objectContaining({ value: '' }),
      })
    );
  });

  it('toggles password visibility', () => {
    render(
      <InputField
        type="password"
        label="Password Input"
        showPasswordToggle={true}
        value="password123"
      />
    );

    const input = screen.getByLabelText('Password Input');
    const toggleButton = screen.getByLabelText('Show password');

    expect(input).toHaveAttribute('type', 'password');

    fireEvent.click(toggleButton);

    expect(input).toHaveAttribute('type', 'text');
    expect(screen.getByLabelText('Hide password')).toBeInTheDocument();
  });

  it('applies correct size classes', () => {
    const { rerender } = render(
      <InputField
        label="Small Input"
        size="sm"
      />
    );

    let input = screen.getByLabelText('Small Input');
    expect(input).toHaveClass('px-3', 'py-2', 'text-sm');

    rerender(
      <InputField
        label="Large Input"
        size="lg"
      />
    );

    input = screen.getByLabelText('Large Input');
    expect(input).toHaveClass('px-5', 'py-4', 'text-lg');
  });

  it('applies correct variant classes', () => {
    const { rerender } = render(
      <InputField
        label="Filled Input"
        variant="filled"
      />
    );

    let input = screen.getByLabelText('Filled Input');
    expect(input).toHaveClass('bg-gray-100', 'border-0');

    rerender(
      <InputField
        label="Outlined Input"
        variant="outlined"
      />
    );

    input = screen.getByLabelText('Outlined Input');
    expect(input).toHaveClass('bg-transparent', 'border');

    rerender(
      <InputField
        label="Ghost Input"
        variant="ghost"
      />
    );

    input = screen.getByLabelText('Ghost Input');
    expect(input).toHaveClass('bg-transparent', 'border-0', 'border-b-2');
  });

  it('has proper accessibility attributes', () => {
    render(
      <InputField
        label="Accessible Input"
        errorMessage="Error message"
        helperText="Helper text"
        required={true}
      />
    );

    const input = screen.getByLabelText('Accessible Input');
    const helperText = screen.getByText('Helper text');
    const errorMessage = screen.getByText('Error message');

    expect(input).toHaveAttribute('aria-describedby');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(helperText).toHaveAttribute('id');
    expect(errorMessage).toHaveAttribute('id');
  });

  it('forwards ref correctly', () => {
    const ref = vi.fn();
    render(
      <InputField
        label="Ref Input"
        ref={ref}
      />
    );

    expect(ref).toHaveBeenCalled();
  });

  it('handles focus and blur events', () => {
    render(
      <InputField
        label="Focus Input"
      />
    );

    const input = screen.getByLabelText('Focus Input');
    
    fireEvent.focus(input);
    expect(input).toHaveFocus();
    
    fireEvent.blur(input);
    expect(input).not.toHaveFocus();
  });

  it('does not show clear button when value is empty', () => {
    render(
      <InputField
        label="Empty Input"
        value=""
        clearable={true}
      />
    );

    expect(screen.queryByLabelText('Clear input')).not.toBeInTheDocument();
  });

  it('does not show password toggle for non-password inputs', () => {
    render(
      <InputField
        type="text"
        label="Text Input"
        showPasswordToggle={true}
      />
    );

    expect(screen.queryByLabelText(/password/)).not.toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(
      <InputField
        label="Custom Input"
        className="custom-class"
      />
    );

    const input = screen.getByLabelText('Custom Input');
    expect(input).toHaveClass('custom-class');
  });
});
