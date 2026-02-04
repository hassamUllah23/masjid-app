import React from 'react';
import { TimePicker } from 'antd';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';

interface TimeInputProps {
  label: string;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  touched?: boolean;
  required?: boolean;
  onChange: (value: number) => void;
  value?: number;
}

const TimeInput: React.FC<TimeInputProps> = ({
  label,
  placeholder,
  disabled,
  error,
  touched,
  required,
  onChange,
  value
}) => {
  const handleTimeChange = (time: Dayjs | null) => {
    if (time) {
      // Get today's date
      const today = dayjs();
      
      // Set the selected time to today's date
      const timeWithToday = today
        .hour(time.hour())
        .minute(time.minute())
        .second(0)
        .millisecond(0);
      
      // Convert to timestamp in milliseconds
      onChange(timeWithToday.valueOf());
    } else {
      onChange(0); // or some default value
    }
  };

  // Convert timestamp back to Dayjs for display
  const timeValue = value ? dayjs(value) : undefined;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <label
        style={{
          fontWeight: '600',
          fontSize: '14px',
          color: '#1f1f1f',
        }}
      >
        {label} {required && <span style={{ color: '#ff4d4f' }}>*</span>}
      </label>
      <TimePicker
        use12Hours
        format="h:mm A"
        placeholder={placeholder}
        disabled={disabled}
        onChange={handleTimeChange}
        value={timeValue}
        style={{ width: '100%' }}
        status={error && touched ? 'error' : undefined}
      />
      {error && touched && (
        <div style={{ color: '#ff4d4f', fontSize: '14px' }}>
          {error}
        </div>
      )}
    </div>
  );
};

export default TimeInput;