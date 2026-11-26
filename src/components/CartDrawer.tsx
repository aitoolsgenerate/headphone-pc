import { useEffect, useState } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowLeft, CheckCircle2 } from 'lucide-react';
import type { HeadphoneProduct } from '../data/headphones';
import { ResilientImage } from './ResilientImage';

export interface CartItem {
  key: string;
  product: HeadphoneProduct;
  finish: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';
type PaymentMethod = 'card' | 'cod';

interface OrderReceipt {
  orderNumber: string;
  customerName: string;
  paymentMethod: PaymentMethod;
  total: number;
  items: CartItem[];
}

const FREE_SHIPPING_THRESHOLD = 150;
const STANDARD_SHIPPING = 12;

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'confirmed' && items.length > 0) {
      setStep('bag');
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0;
  const shipping = qualifiesFreeShipping ? 0 : STANDARD_SHIPPING;
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !address.trim() || !postalCode.trim()) {
      setFormError('Please complete all required delivery fields before placing your order.');
      return;
    }
    setFormError('');
    const orderNum = `WH-${Math.floor(1000 + Math.random() * 9000)}`;
    setReceipt({
      orderNumber: orderNum,
      customerName: fullName.trim(),
      paymentMethod,
      total,
      items: [...items],
    });
    onClearCart();
    setStep('confirmed');
  };

  const handleResetAndClose = () => {
    setStep('bag');
    setReceipt(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={handleResetAndClose}
    >
      <aside
        className="relative flex h-full w-full max-w-md flex-col bg-white border-l border-zinc-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => {
                  setFormError('');
                  setStep('bag');
                }}
                aria-label="Back to bag"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <h2 className="font-display text-lg font-semibold text-zinc-950">
              {step === 'bag' && `Shopping Bag (${items.reduce((acc, i) => acc + i.quantity, 0)})`}
              {step === 'checkout' && 'Express Checkout'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close shopping bag"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {step === 'bag' && (
          <>
            {items.length > 0 && (
              <div className="px-6 py-3 bg-[#F7F7F8] border-b border-zinc-200 text-xs text-zinc-600">
                {qualifiesFreeShipping ? (
                  <span className="font-medium text-zinc-900">
                    Free express insured delivery unlocked
                  </span>
                ) : (
                  <span>
                    Add <span className="font-mono-spec font-bold">${remainingForFreeShipping.toFixed(2)}</span> more for free express shipping
                  </span>
                )}
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="h-14 w-14 rounded-2xl bg-[#EFEFF1] flex items-center justify-center text-zinc-500">
                    <ShoppingBag className="h-6 w-6 stroke-[1.75]" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-display text-base font-semibold text-zinc-950">
                    Your bag is empty
                  </p>
                  <p className="mt-1.5 text-sm text-zinc-500 max-w-xs">
                    Select any wireless headphone model from the collection to begin your order.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="mt-6 px-5 py-2.5 rounded-lg bg-zinc-950 text-white text-xs font-semibold hover:bg-[#D92B2B] transition-colors"
                  >
                    Browse Headphones
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-zinc-200">
                  {items.map((item) => (
                    <li key={item.key} className="py-4 first:pt-0 flex gap-4">
                      <div className="h-20 w-24 shrink-0 rounded-lg bg-[#EFEFF1] overflow-hidden">
                        <ResilientImage
                          src={item.product.image}
                          alt={item.product.name}
                          fallbackTitle={item.product.name}
                          className="h-full w-full object-cover object-center"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="text-sm font-semibold text-zinc-950 truncate">
                              {item.product.name}
                            </h3>
                            <p className="text-xs text-zinc-500 mt-0.5">{item.finish}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${item.product.name}`}
                            className="p-1.5 text-zinc-400 hover:text-[#D92B2B] transition-colors"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-zinc-200 rounded-md h-8">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, -1)}
                              aria-label="Decrease quantity"
                              className="px-2 h-full text-zinc-600 hover:text-zinc-950"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-7 text-center font-mono-spec text-xs font-semibold tabular-nums text-zinc-900">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, 1)}
                              aria-label="Increase quantity"
                              className="px-2 h-full text-zinc-600 hover:text-zinc-950"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <span className="font-mono-spec text-sm font-bold text-zinc-950 tabular-nums">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-zinc-200 px-6 py-5 bg-[#F7F7F8]">
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between text-zinc-600">
                    <dt>Subtotal</dt>
                    <dd className="font-mono-spec font-medium text-zinc-950 tabular-nums">
                      ${subtotal.toFixed(2)}
                    </dd>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <dt>Express Delivery</dt>
                    <dd className="font-mono-spec font-medium text-zinc-950 tabular-nums">
                      {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                    </dd>
                  </div>
                  <div className="pt-2 border-t border-zinc-200 flex justify-between text-base font-semibold text-zinc-950">
                    <dt>Total</dt>
                    <dd className="font-mono-spec tabular-nums">${total.toFixed(2)}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="mt-4 w-full h-11 rounded-lg bg-zinc-950 text-white text-sm font-semibold hover:bg-[#D92B2B] transition-colors"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </>
        )}

        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col justify-between overflow-y-auto">
            <div className="p-6 space-y-5">
              <div>
                <span className="block text-xs font-semibold text-zinc-700 mb-2">
                  Payment Method
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`px-3 py-2.5 rounded-lg border text-xs font-semibold transition-colors ${
                      paymentMethod === 'card'
                        ? 'border-zinc-950 bg-zinc-950 text-white'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
                    }`}
                  >
                    Credit / Debit Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`px-3 py-2.5 rounded-lg border text-xs font-semibold transition-colors ${
                      paymentMethod === 'cod'
                        ? 'border-zinc-950 bg-zinc-950 text-white'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                </div>
              </div>

              <div className="space-y-3.5">
                <div>
                  <label htmlFor="checkout-name" className="block text-xs font-medium text-zinc-700 mb-1">
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Mercer"
                    className="w-full h-10 px-3 rounded-lg border border-zinc-300 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="checkout-email" className="block text-xs font-medium text-zinc-700 mb-1">
                      Email
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@studio.com"
                      className="w-full h-10 px-3 rounded-lg border border-zinc-300 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-phone" className="block text-xs font-medium text-zinc-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 234-8910"
                      className="w-full h-10 px-3 rounded-lg border border-zinc-300 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-address" className="block text-xs font-medium text-zinc-700 mb-1">
                    Delivery Address
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="420 Mercer Street, Apt 4B"
                    className="w-full h-10 px-3 rounded-lg border border-zinc-300 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950"
                  />
                </div>

                <div>
                  <label htmlFor="checkout-postal" className="block text-xs font-medium text-zinc-700 mb-1">
                    Postal Code
                  </label>
                  <input
                    id="checkout-postal"
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="10013"
                    className="w-full h-10 px-3 rounded-lg border border-zinc-300 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950"
                  />
                </div>
              </div>

              {formError && (
                <p className="text-xs font-medium text-[#D92B2B]" role="alert">
                  {formError}
                </p>
              )}
            </div>

            <div className="border-t border-zinc-200 px-6 py-5 bg-[#F7F7F8]">
              <div className="flex justify-between items-baseline text-sm mb-4">
                <span className="text-zinc-600">
                  Order Total ({paymentMethod === 'cod' ? 'Pay on Delivery' : 'Card'})
                </span>
                <span className="font-mono-spec text-base font-bold text-zinc-950 tabular-nums">
                  ${total.toFixed(2)}
                </span>
              </div>
              <button
                type="submit"
                className="w-full h-11 rounded-lg bg-[#D92B2B] text-white text-sm font-semibold hover:bg-[#B82222] transition-colors"
              >
                Confirm Order · ${total.toFixed(2)}
              </button>
            </div>
          </form>
        )}

        {step === 'confirmed' && receipt && (
          <div className="flex-1 flex flex-col justify-between p-6 overflow-y-auto">
            <div>
              <div className="flex items-center gap-3 text-emerald-700">
                <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                <span className="font-mono-spec text-sm font-bold">
                  Order #{receipt.orderNumber} Confirmed — Preparing Shipment
                </span>
              </div>

              <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
                Thank you, {receipt.customerName}. Your acoustic hardware order is scheduled for dispatch within 24 hours via express insured courier.
              </p>

              <div className="mt-6 border border-zinc-200 rounded-xl p-4 bg-[#F7F7F8]">
                <h3 className="text-xs font-semibold text-zinc-900">Receipt Summary</h3>
                <ul className="mt-3 divide-y divide-zinc-200 text-xs">
                  {receipt.items.map((item) => (
                    <li key={item.key} className="py-2.5 flex justify-between gap-3">
                      <span className="text-zinc-700">
                        {item.quantity}x {item.product.name} ({item.finish})
                      </span>
                      <span className="font-mono-spec font-semibold text-zinc-950 tabular-nums">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 pt-3 border-t border-zinc-200 flex justify-between text-sm font-semibold text-zinc-950">
                  <span>
                    Total Paid ({receipt.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card'})
                  </span>
                  <span className="font-mono-spec tabular-nums">${receipt.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-6 w-full h-11 rounded-lg bg-zinc-950 text-white text-sm font-semibold hover:bg-zinc-800 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
