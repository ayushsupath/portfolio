import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { X, Send, CheckCircle2, Loader2 } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Element to focus when the modal closes. Defaults to whatever was focused when it opened. */
  returnFocusRef?: RefObject<HTMLElement | null>;
}

const TITLE_ID = 'contact-modal-title';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-neon';

export default function ContactModal({ isOpen, onClose, returnFocusRef }: ContactModalProps) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const successTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearSuccessTimeout = () => {
    if (successTimeoutRef.current !== null) {
      clearTimeout(successTimeoutRef.current);
      successTimeoutRef.current = null;
    }
  };

  const handleClose = useCallback(() => {
    clearSuccessTimeout();
    setStatus('idle');
    onClose();
  }, [onClose]);

  // Clear the pending success timeout on unmount.
  useEffect(() => clearSuccessTimeout, []);

  // On open: remember the trigger, focus the first input, lock body scroll.
  // On close: restore scroll and return focus to the trigger.
  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const returnTarget = returnFocusRef?.current ?? previouslyFocused;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstInputRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      returnTarget?.focus();
    };
  }, [isOpen, returnFocusRef]);

  // Escape closes; Tab / Shift+Tab stay inside the dialog.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const focusInside = active instanceof Node && dialogRef.current.contains(active);

      if (e.shiftKey && (active === first || !focusInside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !focusInside)) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  // The form (and the focused submit button) disappears on success; keep focus inside the dialog.
  useEffect(() => {
    if (isOpen && status === 'success') {
      closeButtonRef.current?.focus();
    }
  }, [isOpen, status]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');

    const formData = new FormData(e.currentTarget);
    formData.append("access_key", "e257bf0d-4575-4119-b224-d1840a345d06");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setStatus('success');
        clearSuccessTimeout();
        successTimeoutRef.current = setTimeout(() => {
          successTimeoutRef.current = null;
          onClose();
          setStatus('idle');
        }, 3000);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-dark-bg/80 backdrop-blur-md pointer-events-auto text-left">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={TITLE_ID}
        className="relative w-full max-w-lg glass p-8 md:p-12 rounded-3xl border border-white/10 shadow-3xl animate-fade-in-scale"
      >
        <button
          ref={closeButtonRef}
          type="button"
          aria-label="Close"
          onClick={handleClose}
          className={`absolute top-6 right-6 text-zinc-400 hover:text-lime-neon transition-colors rounded ${focusRing}`}
        >
          <X size={24} aria-hidden="true" />
        </button>

        {status === 'success' ? (
          <div className="text-center py-12 animate-fade-in-scale">
            <CheckCircle2 className="w-20 h-20 text-lime-neon mx-auto mb-6" aria-hidden="true" />
            <h3 id={TITLE_ID} className="text-3xl font-black mb-2 uppercase">Message Sent!</h3>
            <p className="text-zinc-400">I'll get back to you as soon as possible.</p>
          </div>
        ) : (
          <>
            <h2 id={TITLE_ID} className="text-4xl font-black tracking-tighter uppercase mb-2">Let's Talk</h2>
            <p className="text-zinc-400 mb-8 text-sm uppercase tracking-widest">Send me a direct message</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="contact-name" className="sr-only">Your name</label>
                <input
                  ref={firstInputRef}
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="YOUR NAME"
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-6 py-4 text-white placeholder-zinc-600 focus:outline-none focus:border-lime-neon focus:ring-1 focus:ring-lime-neon transition-all"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-email" className="sr-only">Email address</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    placeholder="EMAIL ADDRESS"
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-6 py-4 text-white placeholder-zinc-600 focus:outline-none focus:border-lime-neon focus:ring-1 focus:ring-lime-neon transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="sr-only">Phone number (optional)</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="PHONE NUMBER"
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-6 py-4 text-white placeholder-zinc-600 focus:outline-none focus:border-lime-neon focus:ring-1 focus:ring-lime-neon transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="HOW CAN I HELP YOU?"
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-6 py-4 text-white placeholder-zinc-600 focus:outline-none focus:border-lime-neon focus:ring-1 focus:ring-lime-neon transition-all resize-none"
                ></textarea>
                {/* Always-mounted live region so screen readers announce the error when it appears */}
                <div aria-live="polite">
                  {status === 'error' && (
                    <p className="mt-6 text-red-500 text-sm">Something went wrong. Please try again or email directly.</p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className={`w-full bg-lime-neon text-black font-black uppercase tracking-widest py-4 rounded-xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:scale-100 ${focusRing}`}
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" aria-hidden="true" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
