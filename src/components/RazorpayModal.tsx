import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, Mail, User, Loader2, CheckCircle2, AlertCircle, ShieldCheck } from 'lucide-react';

interface RazorpayModalProps {
  courseId: string;
  courseTitle: string;
  courseSubtitle: string;
  priceLabel: string;
  onClose: () => void;
}

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: { name: string; email: string };
  theme: { color: string };
  handler: (response: RazorpayResponse) => void;
  modal: { ondismiss: () => void };
}

interface RazorpayInstance {
  open: () => void;
}

interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

type ModalStep = 'form' | 'loading' | 'success' | 'error';

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) { resolve(true); return; }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function RazorpayModal({ courseId, courseTitle, courseSubtitle, priceLabel, onClose }: RazorpayModalProps) {
  const [step, setStep] = useState<ModalStep>('form');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [paymentId, setPaymentId] = useState('');

  // Razorpay checkout theme color — resolved from CSS variable at runtime
  const primaryColor = getComputedStyle(document.documentElement)
    .getPropertyValue('--neon-purple')
    .trim();
  const rzpThemeColor = primaryColor ? `hsl(${primaryColor})` : 'hsl(271 91% 65%)';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep('loading');

    try {
      const loaded = await loadRazorpayScript();
      if (!loaded) throw new Error('Could not load payment gateway. Please check your connection.');

      const orderRes = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId, email, name }),
      });

      if (!orderRes.ok) {
        const data = await orderRes.json() as { error?: string };
        throw new Error(data.error ?? 'Failed to create order');
      }

      const order = await orderRes.json() as {
        orderId: string;
        amount: number;
        currency: string;
        keyId: string;
        courseTitle: string;
      };

      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'AI Simplified',
        description: order.courseTitle,
        order_id: order.orderId,
        prefill: { name, email },
        theme: { color: rzpThemeColor },
        handler: async (response: RazorpayResponse) => {
          setStep('loading');
          try {
            const verifyRes = await fetch('/api/razorpay/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });
            const verifyData = await verifyRes.json() as { verified?: boolean; error?: string; paymentId?: string };
            if (verifyData.verified) {
              setPaymentId(verifyData.paymentId ?? response.razorpay_payment_id);
              setStep('success');
            } else {
              throw new Error(verifyData.error ?? 'Payment verification failed');
            }
          } catch (err) {
            setErrorMsg(err instanceof Error ? err.message : 'Verification failed');
            setStep('error');
          }
        },
        modal: {
          ondismiss: () => {
            if (step === 'loading') setStep('form');
          },
        },
      });

      rzp.open();
      setStep('loading');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong');
      setStep('error');
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.25, ease: 'easeOut' as const }}
          className="relative w-full max-w-md rounded-2xl border border-[hsl(var(--neon-purple)/0.3)] bg-[hsl(var(--surface-card-dark))] overflow-hidden"
        >
          {/* Glow */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-[hsl(var(--neon-purple)/0.06)] via-transparent to-[hsl(var(--neon-cyan)/0.03)]" />

          {/* Header */}
          <div className="relative flex items-start justify-between p-6 pb-4 border-b border-[hsl(var(--border))]">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <CreditCard size={16} className="text-[hsl(var(--neon-purple))]" />
                <span className="text-xs font-semibold text-[hsl(var(--neon-purple))] uppercase tracking-wider">Secure Checkout</span>
              </div>
              <h2 className="text-lg font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>{courseTitle}</h2>
              <p className="text-sm text-white/50 mt-0.5">{courseSubtitle}</p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/8 transition-colors duration-150"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="relative p-6">

            {/* Price badge */}
            <div className="flex items-center justify-between mb-6 px-4 py-3 rounded-xl bg-[hsl(var(--neon-purple)/0.08)] border border-[hsl(var(--neon-purple)/0.2)]">
              <span className="text-sm text-white/60">Course price</span>
              <span className="text-xl font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>{priceLabel}</span>
            </div>

            {step === 'form' && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-white/60 mb-1.5">Your Name</label>
                  <div className="relative">
                    <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                    <input
                      type="text"
                      required
                      placeholder="Full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[hsl(var(--surface-midnight))] border border-[hsl(var(--border))] text-white placeholder-white/25 text-sm focus:outline-none focus:border-[hsl(var(--neon-purple)/0.6)] focus:ring-1 focus:ring-[hsl(var(--neon-purple)/0.25)] transition-all duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/60 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[hsl(var(--surface-midnight))] border border-[hsl(var(--border))] text-white placeholder-white/25 text-sm focus:outline-none focus:border-[hsl(var(--neon-purple)/0.6)] focus:ring-1 focus:ring-[hsl(var(--neon-purple)/0.25)] transition-all duration-200"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[hsl(var(--neon-purple))] text-white font-semibold text-sm hover:opacity-90 hover:shadow-[0_0_28px_hsl(var(--neon-purple)/0.5)] transition-all duration-200 mt-2"
                >
                  <CreditCard size={16} />
                  Proceed to Payment
                </button>

                <div className="flex items-center justify-center gap-1.5 text-xs text-white/30 mt-3">
                  <ShieldCheck size={13} />
                  <span>Secured by Razorpay · UPI, Cards, Net Banking accepted</span>
                </div>
              </form>
            )}

            {step === 'loading' && (
              <div className="flex flex-col items-center justify-center py-10 gap-4">
                <Loader2 size={36} className="text-[hsl(var(--neon-purple))] animate-spin" />
                <p className="text-white/60 text-sm">Opening payment gateway…</p>
              </div>
            )}

            {step === 'success' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center py-6 gap-4"
              >
                <div className="w-16 h-16 rounded-full bg-[hsl(var(--success)/0.12)] border border-[hsl(var(--success)/0.3)] flex items-center justify-center">
                  <CheckCircle2 size={32} className="text-[hsl(var(--success))]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1" style={{ fontFamily: 'var(--font-heading)' }}>Payment Successful!</h3>
                  <p className="text-white/55 text-sm">You're enrolled in <span className="text-white font-medium">{courseTitle}</span>. Check your email for access details.</p>
                </div>
                {paymentId && (
                  <p className="text-xs text-white/30 font-mono">Payment ID: {paymentId}</p>
                )}
                <button
                  onClick={onClose}
                  className="mt-2 px-6 py-2.5 rounded-xl bg-[hsl(var(--neon-purple))] text-white font-semibold text-sm hover:opacity-90 transition-all duration-200"
                >
                  Done
                </button>
              </motion.div>
            )}

            {step === 'error' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center py-6 gap-4"
              >
                <div className="w-16 h-16 rounded-full bg-[hsl(var(--destructive)/0.1)] border border-[hsl(var(--destructive)/0.3)] flex items-center justify-center">
                  <AlertCircle size={32} className="text-[hsl(var(--destructive))]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1" style={{ fontFamily: 'var(--font-heading)' }}>Payment Failed</h3>
                  <p className="text-white/55 text-sm">{errorMsg || 'Something went wrong. Please try again.'}</p>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setStep('form')}
                    className="px-5 py-2.5 rounded-xl bg-[hsl(var(--neon-purple))] text-white font-semibold text-sm hover:opacity-90 transition-all duration-200"
                  >
                    Try Again
                  </button>
                  <button
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-xl bg-white/8 text-white/70 font-semibold text-sm hover:bg-white/12 transition-all duration-200"
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
