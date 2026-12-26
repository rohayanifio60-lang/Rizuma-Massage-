import React, { useEffect, useId } from 'react';
import { X } from 'lucide-react';

interface SheetModalProps {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
  maxWidthClass?: string;
}

/**
 * Responsive Android-style bottom sheet on mobile and centered modal dialog on desktop.
 */
export const SheetModal: React.FC<SheetModalProps> = ({
  open,
  title,
  subtitle,
  onClose,
  children,
  footer,
  maxWidthClass = 'md:max-w-xl',
}) => {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div
        className="absolute inset-0 bg-[#0B221A]/55 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className={`relative z-10 flex max-h-[90dvh] w-full flex-col rounded-t-3xl bg-white shadow-2xl md:max-h-[88vh] md:rounded-2xl ${maxWidthClass} animate-sheet-up`}
      >
        {/* Android bottom-sheet grab handle */}
        <div className="flex justify-center pt-2.5 md:hidden" aria-hidden="true">
          <span className="h-1.5 w-10 rounded-full bg-[#DFE7E3]" />
        </div>

        <div className="flex items-start justify-between gap-4 border-b border-[#DFE7E3] px-5 py-4 md:px-6">
          <div className="min-w-0">
            <h2
              id={titleId}
              className="font-display text-xl font-semibold leading-tight text-[#12201B] md:text-2xl"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 text-xs font-medium text-[#4A5D55] md:text-sm">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Tutup ${title}`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DFE7E3] text-[#12201B] transition-colors hover:bg-[#F6F8F7] focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 md:px-6">
          {children}
        </div>

        {footer && (
          <div className="border-t border-[#DFE7E3] bg-[#F6F8F7]/80 px-5 py-4 pb-safe md:rounded-b-2xl md:px-6">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};
