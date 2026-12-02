import type { ButtonHTMLAttributes } from 'react';

const styles = {
  primary: 'rounded-md bg-gold-normal px-7 hover:bg-gold-hover md:px-[2.6vw]',
  link: 'px-3 underline',
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof styles };

export default function Button({ variant = 'primary', className = '', ...props }: Props) {
  return (
    <button
      type="button"
      className={`focus-ring min-h-11 cursor-pointer text-sm font-semibold transition-colors md:text-fluid ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
