import React, { useState, forwardRef } from 'react';
import { EyeIcon, EyeSlashIcon, XMarkIcon } from '@heroicons/react/24/outline';

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  type?: 'text' | 'password' | 'email' | 'number';
  clearable?: boolean;
  showPasswordToggle?: boolean;
  loading?: boolean;
  className?: string;
  id?: string;
  name?: string;
  required?: boolean;
  autoComplete?: string;
}

const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      value = '',
      onChange,
      label,
      placeholder,
      helperText,
      errorMessage,
      disabled = false,
      invalid = false,
      variant = 'outlined',
      size = 'md',
      type = 'text',
      clearable = false,
      showPasswordToggle = false,
      loading = false,
      className = '',
      id,
      name,
      required = false,
      autoComplete,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const hasError = invalid || !!errorMessage;
    const isPassword = type === 'password' && showPasswordToggle;
    const inputType = isPassword && showPassword ? 'text' : type;

    // Size classes
    const sizeClasses = {
      sm: 'px-3 py-2 text-sm',
      md: 'px-4 py-3 text-base',
      lg: 'px-5 py-4 text-lg',
    };

    // Variant classes
    const variantClasses = {
      filled: `bg-gray-100 border-0 ${
        hasError
          ? 'bg-error-50 text-error-900'
          : isFocused
          ? 'bg-white ring-2 ring-primary-500'
          : 'bg-gray-100 hover:bg-gray-200'
      }`,
      outlined: `bg-transparent border ${
        hasError
          ? 'border-error-500 text-error-900 focus:border-error-500 focus:ring-error-500'
          : isFocused
          ? 'border-primary-500 ring-2 ring-primary-500'
          : 'border-gray-300 hover:border-gray-400 focus:border-primary-500 focus:ring-primary-500'
      }`,
      ghost: `bg-transparent border-0 border-b-2 ${
        hasError
          ? 'border-error-500 text-error-900'
          : isFocused
          ? 'border-primary-500'
          : 'border-gray-300 hover:border-gray-400'
      }`,
    };

    const baseInputClasses = `
      w-full rounded-md transition-all duration-200 ease-in-out
      focus:outline-none focus:ring-0
      disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-50
      placeholder:text-gray-400
      ${sizeClasses[size]}
      ${variantClasses[variant]}
      ${hasError ? 'text-error-900' : 'text-gray-900'}
      ${className}
    `.trim();

    const handleClear = () => {
      if (onChange) {
        const syntheticEvent = {
          target: { value: '' },
          currentTarget: { value: '' },
        } as React.ChangeEvent<HTMLInputElement>;
        onChange(syntheticEvent);
      }
    };

    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
    };

    return (
      <div className="w-full">
        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className={`
              block text-sm font-medium mb-2 transition-colors
              ${hasError ? 'text-error-700' : 'text-gray-700'}
              ${disabled ? 'opacity-50' : ''}
            `}
          >
            {label}
            {required && <span className="text-error-500 ml-1">*</span>}
          </label>
        )}

        {/* Input Container */}
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            name={name}
            type={inputType}
            value={value}
            onChange={onChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            disabled={disabled || loading}
            required={required}
            autoComplete={autoComplete}
            aria-invalid={hasError}
            aria-describedby={
              errorMessage
                ? `${inputId}-error`
                : helperText
                ? `${inputId}-helper`
                : undefined
            }
            className={baseInputClasses}
            {...props}
          />

          {/* Loading Spinner */}
          {loading && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-300 border-t-primary-600"></div>
            </div>
          )}

          {/* Clear Button */}
          {clearable && value && !loading && !disabled && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Clear input"
            >
              <XMarkIcon className="h-4 w-4" />
            </button>
          )}

          {/* Password Toggle */}
          {isPassword && !loading && !disabled && (
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className={`
                absolute top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors
                ${clearable && value ? 'right-10' : 'right-3'}
              `}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <EyeSlashIcon className="h-4 w-4" />
              ) : (
                <EyeIcon className="h-4 w-4" />
              )}
            </button>
          )}
        </div>

        {/* Helper Text */}
        {helperText && !hasError && (
          <p
            id={`${inputId}-helper`}
            className="mt-2 text-sm text-gray-500"
            role="note"
          >
            {helperText}
          </p>
        )}

        {/* Error Message */}
        {errorMessage && (
          <p
            id={`${inputId}-error`}
            className="mt-2 text-sm text-error-600"
            role="alert"
            aria-live="polite"
          >
            {errorMessage}
          </p>
        )}
      </div>
    );
  }
);

InputField.displayName = 'InputField';

export default InputField;
