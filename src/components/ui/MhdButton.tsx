import type { ButtonHTMLAttributes } from 'react';

import { mhdClassNames } from '../../utils/mhdClassNames';

type MhdButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'primary' | 'ghost';
};

export function MhdButton({
  variant = 'default',
  className,
  children,
  type = 'button',
  ...props
}: MhdButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={mhdClassNames(
        'btn',
        variant === 'primary' && 'p',
        variant === 'ghost' && 'ghost',
        className,
      )}
    >
      {children}
    </button>
  );
}
