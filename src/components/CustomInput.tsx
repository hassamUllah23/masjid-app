import React from 'react';
import { Input, Form } from 'antd';
import type { InputProps, TextAreaProps } from 'antd/lib/input';

type CustomInputBaseProps = {
  label: string;
  error?: string;
  touched?: boolean;
  required?: boolean;
  isTextArea?: boolean;
  disabled?: boolean;
};

type CustomInputProps = CustomInputBaseProps & (
  | (Omit<InputProps, 'size'> & { isTextArea?: false })
  | (Omit<TextAreaProps, 'size'> & { isTextArea: true })
);



const CustomInput: React.FC<CustomInputProps> = ({
  label,
  error,
  touched,
  required = false,
  isTextArea = false,
  disabled = false,
  ...props
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: '8px' }}>
      <label style={{ 
        fontWeight: '600',
        fontSize: '14px',
        color: '#1f1f1f',
        alignSelf: 'flex-start'
      }}>
        {label}
        {required && <span style={{ color: '#ff4d4f', marginLeft: '4px' }}>*</span>}
      </label>
      <Form.Item
        validateStatus={error && touched ? 'error' : ''}
        help={touched && error ? 'Required' : undefined}
        style={{ margin: 0, width: '100%' }}
      >
        {isTextArea ? (
          <Input.TextArea
            disabled={disabled}
            status={error && touched ? 'error' : ''}
            style={{ width: '100%' }}
            {...(props as TextAreaProps)}
          />
        ) : (
          <Input
            disabled={disabled}
            status={error && touched ? 'error' : ''}
            style={{ width: '100%' }}
            {...(props as InputProps)}
          />
        )}
      </Form.Item>
    </div>
  );
};

export default CustomInput;