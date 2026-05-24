import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'danger';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variantClassName: Record<ButtonVariant, string> = {
  primary: '',
  secondary: 'button-secondary',
  danger: 'button-danger'
};

export function Button({ children, className = '', variant = 'primary', ...props }: PropsWithChildren<ButtonProps>) {
  const classes = [variantClassName[variant], className].filter(Boolean).join(' ');

  return (
    <button {...props} className={classes}>
      {children}
    </button>
  );
}
