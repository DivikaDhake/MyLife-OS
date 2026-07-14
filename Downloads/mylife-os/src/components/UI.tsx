import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle } from 'lucide-react';

// ==========================================
// 1. BUTTON COMPONENT
// ==========================================
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  loading = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold transition-all duration-200 select-none cursor-pointer disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]';
  
  const sizeStyles = {
    sm: 'h-10 px-4 rounded-xl text-xs gap-1.5',
    md: 'h-12 px-6 rounded-2xl text-sm gap-2', // 48px height, 16px radius
    lg: 'h-14 px-8 rounded-2xl text-base gap-2.5',
  };

  const variantStyles = {
    primary: 'bg-[#5B5CEB] dark:bg-[#7C83FF] text-white dark:text-[#09090B] shadow-[0_4px_12px_rgba(91,92,235,0.25)] dark:shadow-[0_4px_20px_rgba(124,131,255,0.3)] hover:translate-y-[-2px] hover:shadow-[0_6px_20px_rgba(91,92,235,0.35)] dark:hover:shadow-[0_6px_24px_rgba(124,131,255,0.45)]',
    secondary: 'bg-black/[0.04] dark:bg-white/[0.04] text-gray-800 dark:text-gray-200 border border-black/[0.08] dark:border-white/[0.08] hover:bg-black/[0.08] dark:hover:bg-white/[0.08] hover:translate-y-[-2px]',
    danger: 'bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 text-white shadow-[0_4px_12px_rgba(239,68,68,0.2)] hover:translate-y-[-2px]',
    ghost: 'text-gray-600 dark:text-gray-400 hover:bg-black/[0.04] dark:hover:bg-white/[0.04] hover:text-gray-900 dark:hover:text-white',
    glass: 'bg-white/10 dark:bg-white/[0.03] backdrop-blur-md text-gray-800 dark:text-white border border-white/20 dark:border-white/[0.06] hover:bg-white/20 dark:hover:bg-white/[0.08] hover:translate-y-[-2px]',
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {!loading && icon && iconPosition === 'left' && <span className="flex shrink-0">{icon}</span>}
      {children}
      {!loading && icon && iconPosition === 'right' && <span className="flex shrink-0">{icon}</span>}
    </button>
  );
};

// ==========================================
// 2. CARD COMPONENT
// ==========================================
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  padding = 'lg',
  hoverEffect = false,
  className = '',
  ...props
}) => {
  const paddingStyles = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-5',
    lg: 'p-6', // 24px padding
    xl: 'p-8',
  };

  return (
    <div
      className={`
        relative rounded-[24px] overflow-hidden transition-all duration-300
        bg-white/80 dark:bg-[#16181D]/80 backdrop-blur-xl
        border border-gray-100 dark:border-white/[0.08]
        shadow-[0_8px_32px_rgba(0,0,0,0.03)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.4)]
        ${hoverEffect ? 'hover:translate-y-[-4px] hover:shadow-[0_16px_48px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_20px_56px_rgba(0,0,0,0.5)] hover:border-gray-200/50 dark:hover:border-white/[0.15]' : ''}
        ${paddingStyles[padding]}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};

// ==========================================
// 3. INPUT COMPONENT
// ==========================================
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  className = '',
  id,
  ...props
}) => {
  const uniqueId = id || Math.random().toString(36).substring(2, 9);
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={uniqueId} className="text-xs font-semibold tracking-wider text-gray-400 dark:text-gray-500 uppercase select-none">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftIcon && (
          <span className="absolute left-4 text-gray-400 dark:text-gray-500 pointer-events-none flex items-center justify-center">
            {leftIcon}
          </span>
        )}
        <input
          id={uniqueId}
          className={`
            w-full h-[52px] rounded-[16px] text-sm transition-all duration-200 outline-none
            bg-white dark:bg-[#09090B]
            border border-gray-200 dark:border-white/[0.1]
            text-gray-800 dark:text-gray-100
            placeholder-gray-400 dark:placeholder-gray-600
            focus:border-[#5B5CEB] dark:focus:border-[#7C83FF]
            focus:ring-4 focus:ring-[#5B5CEB]/10 dark:focus:ring-[#7C83FF]/10
            disabled:opacity-50 disabled:pointer-events-none
            ${leftIcon ? 'pl-11' : 'px-4'}
            ${rightIcon ? 'pr-11' : 'px-4'}
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/10' : ''}
            ${className}
          `}
          {...props}
        />
        {rightIcon && (
          <span className="absolute right-4 text-gray-400 dark:text-gray-500 flex items-center justify-center">
            {rightIcon}
          </span>
        )}
      </div>
      {error && (
        <span className="text-xs text-red-500 font-medium select-none animate-fade-in">
          {error}
        </span>
      )}
    </div>
  );
};

// ==========================================
// 4. MODAL COMPONENT
// ==========================================
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const sizeWidths = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-md"
          />

          {/* Modal Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className={`
              relative w-full overflow-hidden bg-white dark:bg-[#16181D]
              rounded-[28px] border border-gray-100 dark:border-white/[0.08]
              shadow-[0_24px_64px_rgba(0,0,0,0.15)] dark:shadow-[0_32px_80px_rgba(0,0,0,0.6)]
              flex flex-col max-h-[85vh] z-10
              ${sizeWidths[size]}
            `}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 dark:border-white/[0.06]">
              {title && (
                <h3 className="text-base font-bold text-gray-900 dark:text-white">
                  {title}
                </h3>
              )}
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-black/[0.05] dark:hover:bg-white/[0.05] text-gray-400 hover:text-gray-600 dark:hover:text-white transition-all cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// ==========================================
// 5. AVATAR COMPONENT
// ==========================================
export interface AvatarProps {
  src?: string;
  name: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'offline' | 'idle' | 'busy';
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  name,
  size = 'md',
  status,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-xl',
  };

  const statusClasses = {
    online: 'bg-emerald-500',
    offline: 'bg-gray-400',
    idle: 'bg-amber-400',
    busy: 'bg-rose-500',
  };

  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      {src && !imgError ? (
        <img
          src={src}
          alt={name}
          onError={() => setImgError(true)}
          referrerPolicy="no-referrer"
          className={`rounded-full object-cover border border-black/5 dark:border-white/10 ${sizeClasses[size]}`}
        />
      ) : (
        <div
          className={`
            rounded-full font-bold select-none border border-black/5 dark:border-white/10
            bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-300
            flex items-center justify-center uppercase
            ${sizeClasses[size]}
          `}
        >
          {initials}
        </div>
      )}
      {status && (
        <span
          className={`
            absolute bottom-0 right-0 block rounded-full ring-2 ring-white dark:ring-[#16181D]
            w-2.5 h-2.5 ${statusClasses[status]}
          `}
        />
      )}
    </div>
  );
};

// ==========================================
// 6. BADGE COMPONENT
// ==========================================
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'success' | 'info' | 'warning' | 'danger' | 'neutral' | 'premium';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  className = '',
  ...props
}) => {
  const variantStyles = {
    success: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-500/20',
    info: 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400 border border-blue-200/50 dark:border-blue-500/20',
    warning: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400 border border-amber-200/50 dark:border-amber-500/20',
    danger: 'bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400 border border-red-200/50 dark:border-red-500/20',
    neutral: 'bg-gray-100 text-gray-700 dark:bg-white/[0.06] dark:text-gray-300 border border-gray-200/30 dark:border-white/[0.04]',
    premium: 'bg-indigo-50 text-indigo-700 dark:bg-[#7C83FF]/10 dark:text-[#7C83FF] border border-indigo-200/50 dark:border-[#7C83FF]/20 shadow-[0_0_12px_rgba(124,131,255,0.1)]',
  };

  return (
    <span
      className={`
        inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full select-none
        ${variantStyles[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </span>
  );
};

// ==========================================
// 7. PROGRESS BAR COMPONENT
// ==========================================
export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number; // 0 to 100
  colorClass?: string;
  height?: number; // px
}

export const Progress: React.FC<ProgressProps> = ({
  value,
  colorClass = 'bg-[#5B5CEB] dark:bg-[#7C83FF]',
  height = 8,
  className = '',
  ...props
}) => {
  const clampValue = Math.min(Math.max(value, 0), 100);

  return (
    <div
      className={`w-full bg-gray-100 dark:bg-white/[0.08] rounded-full overflow-hidden ${className}`}
      style={{ height: `${height}px` }}
      {...props}
    >
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${clampValue}%` }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`h-full rounded-full ${colorClass}`}
      />
    </div>
  );
};

// ==========================================
// 8. DROPDOWN COMPONENT
// ==========================================
export interface DropdownItem {
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  variant?: 'normal' | 'danger';
}

export interface DropdownProps {
  trigger: React.ReactNode;
  items: DropdownItem[];
  align?: 'left' | 'right';
  className?: string;
}

export const Dropdown: React.FC<DropdownProps> = ({
  trigger,
  items,
  align = 'right',
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <div className={`relative inline-block text-left ${className}`} ref={dropdownRef}>
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer select-none">
        {trigger}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.15 }}
            className={`
              absolute mt-2.5 z-40 w-56 rounded-2xl p-2
              bg-white dark:bg-[#16181D]
              border border-gray-100 dark:border-white/[0.08]
              shadow-[0_12px_36px_rgba(0,0,0,0.1)] dark:shadow-[0_16px_48px_rgba(0,0,0,0.5)]
              backdrop-blur-xl
              ${align === 'right' ? 'right-0 origin-top-right' : 'left-0 origin-top-left'}
            `}
          >
            <div className="flex flex-col gap-0.5">
              {items.map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    item.onClick();
                    setIsOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold rounded-xl
                    transition-all duration-150 select-none cursor-pointer text-left
                    ${item.variant === 'danger'
                      ? 'text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/[0.04] hover:text-gray-900 dark:hover:text-white'
                    }
                  `}
                >
                  {item.icon && <span className="text-gray-400 dark:text-gray-500 flex shrink-0">{item.icon}</span>}
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ==========================================
// 9. TOOLTIP COMPONENT
// ==========================================
export interface TooltipProps {
  content: string;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  position = 'top',
  className = '',
}) => {
  const [isVisible, setIsVisible] = useState(false);

  const positionClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  return (
    <div
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.12 }}
            className={`
              absolute z-50 px-3 py-1.5 text-[11px] font-semibold rounded-lg pointer-events-none select-none whitespace-nowrap
              bg-gray-900 dark:bg-white text-white dark:text-gray-900
              shadow-[0_4px_16px_rgba(0,0,0,0.1)] dark:shadow-[0_4px_16px_rgba(255,255,255,0.05)]
              ${positionClasses[position]}
            `}
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ==========================================
// 10. EMPTY STATE COMPONENT
// ==========================================
export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon,
  action,
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center justify-center text-center p-8 border border-dashed border-gray-200 dark:border-white/[0.08] rounded-[24px] bg-black/[0.01] dark:bg-white/[0.01] ${className}`}>
      <div className="p-4 rounded-full bg-gray-50 dark:bg-white/[0.03] text-gray-400 dark:text-gray-500 mb-4 flex items-center justify-center">
        {icon || <HelpCircle className="w-8 h-8" />}
      </div>
      <h4 className="text-base font-bold text-gray-800 dark:text-white mb-1.5">{title}</h4>
      <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm mb-5 leading-relaxed">{description}</p>
      {action && (
        <Button onClick={action.onClick} variant="secondary" size="sm">
          {action.label}
        </Button>
      )}
    </div>
  );
};

// ==========================================
// 11. LOADING SKELETON COMPONENT
// ==========================================
export interface SkeletonProps {
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '' }) => {
  return (
    <div
      className={`
        animate-pulse bg-gray-200/60 dark:bg-white/[0.05] rounded-xl
        ${className}
      `}
    />
  );
};
