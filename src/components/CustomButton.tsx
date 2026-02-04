import React from 'react';
import { Button as AntButton } from 'antd';
import type { ButtonProps } from 'antd';
import { PRIMARY_GRADIENT, TEXT_WHITE } from '../utils/colors';
import { motion } from 'framer-motion';

interface CustomButtonProps extends Omit<ButtonProps, 'type'> {
  variant?: 'primary' | 'secondary';
  icon?: React.ReactNode;
  fullWidth?: boolean;
  children: React.ReactNode;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  variant = 'primary',
  icon,
  fullWidth = false,
  children,
  style,
  ...props
}) => {
  const buttonStyle: React.CSSProperties = {
    background: variant === 'primary' ? PRIMARY_GRADIENT : 'transparent',
    color: variant === 'primary' ? TEXT_WHITE : undefined,
    border: variant === 'secondary' ? `1px solid ${TEXT_WHITE}` : 'none',
    width: fullWidth ? '100%' : undefined,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    height: '40px',
    padding: '0 24px',
    borderRadius: '6px',
    fontWeight: 500,
    boxShadow: variant === 'primary' ? '0 2px 8px rgba(0, 0, 0, 0.15)' : 'none',
    ...style,
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      style={{ width: fullWidth ? '100%' : 'fit-content' }}
    >
      <AntButton
        {...props}
        style={buttonStyle}
        icon={icon}
      >
        {children}
      </AntButton>
    </motion.div>
  );
};

export default CustomButton;