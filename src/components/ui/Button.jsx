import React from 'react';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  href,
  download,
  target,
  rel,
  disabled = false,
  type = 'button',
  icon: Icon,
  iconPosition = 'left',
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold rounded-xl transition-[colors,transform,box-shadow] duration-150 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-[#070B12] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-2 min-h-[40px] gap-1.5',
    md: 'text-sm px-4 py-2.5 min-h-[44px] gap-2',
    lg: 'text-sm sm:text-base px-5 py-3 min-h-[48px] gap-2',
  };

  const variantStyles = {
    primary:
      'bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white border border-blue-700 dark:border-blue-500 shadow-[0_8px_20px_-8px_rgba(37,99,235,0.55)]',
    secondary:
      'bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white dark:bg-slate-100 dark:hover:bg-white dark:text-slate-950 border border-slate-900 dark:border-slate-200',
    outline:
      'border border-slate-400/90 dark:border-slate-600 hover:border-blue-600 dark:hover:border-blue-400 text-slate-900 dark:text-slate-100 bg-white/95 dark:bg-[#111827]/95 hover:bg-white dark:hover:bg-slate-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] dark:shadow-none',
    ghost:
      'text-slate-700 dark:text-slate-200 hover:bg-slate-900/5 dark:hover:bg-white/10 hover:text-slate-950 dark:hover:text-white border border-transparent',
    glass:
      'bg-white/90 dark:bg-[#131C2E]/90 border border-slate-400/80 dark:border-slate-600 text-slate-900 dark:text-slate-100 hover:border-blue-600 dark:hover:border-blue-400 hover:bg-white dark:hover:bg-slate-800 shadow-[0_6px_18px_-10px_rgba(15,23,42,0.2),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-none',
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${variantStyles[variant] || variantStyles.primary} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={target === '_blank' ? (rel || 'noopener noreferrer') : rel}
        className={combinedClasses}
        onClick={onClick}
        {...props}
      >
        {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />}
        <span>{children}</span>
        {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={combinedClasses}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />}
    </button>
  );
};
