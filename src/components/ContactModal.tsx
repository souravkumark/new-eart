import React, { useEffect, useMemo, useRef, useState } from 'react';
import { X, CheckCircle2, ExternalLink, Copy, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CONTACT_INFO } from '../data/mockData';

interface ContactModalProps {
  isOpen: boolean;
  initialSubject?: string;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  initialSubject = '',
  onClose,
}) => {
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
      if (initialSubject) {
        setMessage((prev) =>
          prev ? prev : `Hi Fluxora® Studio, I'd like to inquire about ${initialSubject}.`
        );
      }
      const timer = setTimeout(() => {
        nameInputRef.current?.focus();
      }, 50);
      return () => clearTimeout(timer);
    } else {
      previouslyFocusedRef.current?.focus();
    }
  }, [isOpen, initialSubject]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const whatsappUrl = useMemo(() => {
    const text = preparedMessage || '';
    return `${CONTACT_INFO.whatsappBase}?text=${encodeURIComponent(text)}`;
  }, [preparedMessage]);

  const mailtoUrl = useMemo(() => {
    const subject = initialSubject
      ? `Project Inquiry: ${initialSubject}`
      : 'New Project Inquiry';
    return `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(preparedMessage || '')}`;
  }, [preparedMessage, initialSubject]);

  const handleClose = () => {
    setPreparedMessage(null);
    setCopied(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = [
      `Hello Fluxora® Studio,`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      initialSubject ? `Topic: ${initialSubject}` : '',
      `Details: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');
    setPreparedMessage(formatted);
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#121216] border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-white"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close contact dialog"
              className="absolute top-5 right-5 p-2 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            {preparedMessage ? (
              <div className="py-6 text-center flex flex-col items-center justify-center">
                <CheckCircle2 className="w-14 h-14 text-[#FF3B30] mb-4" aria-hidden="true" />
                <h3 id="contact-modal-title" className="text-2xl font-bold font-display">
                  Ready to Send!
                </h3>
                <p className="text-sm text-zinc-300 mt-2 max-w-sm">
                  Send your inquiry directly to our team via WhatsApp or email so nothing gets lost.
                </p>

                <div className="mt-6 w-full flex flex-col gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#FF3B30] hover:bg-[#e03026] text-white font-semibold py-3 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Send via WhatsApp</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href={mailtoUrl}
                    className="w-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-medium py-3 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30]"
                  >
                    <span>Send via Email</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="w-full text-xs text-zinc-300 hover:text-white py-2 inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                        <span>Message copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#FF3B30] uppercase tracking-wider mb-2">
                  <span>Let&apos;s Work Together</span>
                </div>
                <h3 id="contact-modal-title" className="text-2xl font-bold font-display">
                  {initialSubject ? `Inquire About ${initialSubject}` : 'Start a Conversation'}
                </h3>
                <p className="text-xs text-zinc-400 mt-1 mb-6">
                  Tell us about your project vision or design requirements.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-300 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#FF3B30] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-zinc-300 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#FF3B30] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-zinc-300 mb-1.5"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly describe your project goals, timelines, or requirements..."
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#FF3B30] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 bg-[#FF3B30] hover:bg-[#e03026] text-white font-semibold py-3 rounded-xl text-sm flex items-center justify-center gap-2 transition-all shadow-[0_4px_20px_rgba(255,59,48,0.3)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Continue to Send</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
