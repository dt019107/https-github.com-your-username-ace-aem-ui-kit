import React from 'react';
import './Button.css';

export type ButtonStyle =
  | 'brand-primary'
  | 'brand-secondary'
  | 'brand-subtle'
  | 'inverted'
  | 'inverted-subtle'
  | 'neutral'
  | 'neutral-outlined'
  | 'neutral-subtle'
  | 'danger'
  | 'danger-outlined'
  | 'danger-subtle';

export type ButtonSize = 'small' | 'medium';
export type ButtonLayout = 'default' | 'icon-only' | 'vertical';
export type ButtonState = 'active' | 'hovered' | 'pressed' | 'focused';

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'style'> {
  variant?: ButtonStyle;
  size?: ButtonSize;
  layout?: ButtonLayout;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  simulatedState?: ButtonState;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'brand-primary',
  size = 'medium',
  layout = 'default',
  leftIcon,
  rightIcon,
  simulatedState = 'active',
  className = '',
  children,
  type = 'button',
  ...rest
}) => {
  const stateClass =
    simulatedState === 'hovered'
      ? 'is-hovered'
      : simulatedState === 'pressed'
        ? 'is-pressed'
        : simulatedState === 'focused'
          ? 'is-focused'
          : '';

  const classes = [
    'ace-btn',
    `ace-btn--${variant}`,
    `ace-btn--${size}`,
    layout === 'icon-only' ? 'ace-btn--icon-only' : '',
    layout === 'vertical' ? 'ace-btn--vertical' : '',
    stateClass,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} {...rest}>
      {leftIcon}
      {layout !== 'icon-only' && <span>{children}</span>}
      {layout !== 'vertical' && rightIcon}
    </button>
  );
};
