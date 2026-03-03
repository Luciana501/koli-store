import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, CreditCard, MapPin, Package, Sparkles } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { useCartStore } from '@/store/cartStore';
import { formatCurrency } from '@/utils/format';

type Step = 'shipping' | 'payment' | 'review' | 'confirmation';

const steps: { key: Step; label: string; icon: React.ReactNode }[] = [
  { key: 'shipping', label: 'Shipping', icon: <MapPin size={16} /> },
  { key: 'payment', label: 'Payment', icon: <CreditCard size={16} /> },
  { key: 'review', label: 'Review', icon: <Package size={16} /> },
  { key: 'confirmation', label: 'Confirm', icon: <Check size={16} /> },
];

const stepOrder: Step[] = ['shipping', 'payment', 'review', 'confirmation'];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<Step>('shipping');
  const [orderId] = useState(`ORD-2024-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`);
  const { items, getTotalPrice, clearCart } = useCartStore();

  const subtotal = getTotalPrice();
  const shippingFee = subtotal >= 500 ? 0 : 150;
  const total = subtotal + shippingFee;

  const [shippingData, setShippingData] = useState({
    name: 'Maria Santos',
    phone: '+63 912 345 6789',
    street: '123 Rizal St, Poblacion',
    city: 'Makati',
    state: 'Metro Manila',
    zip: '1210',
    country: 'Philippines',
  });

  const [paymentMethod, setPaymentMethod] = useState('card');

  const currentStepIndex = stepOrder.indexOf(currentStep);

  const handlePlaceOrder = () => {
    setCurrentStep('confirmation');
    clearCart();
  };

  return (
    <div className="min-h-screen bg-[#FFFDF1]">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Step Indicator */}
        {currentStep !== 'confirmation' && (
          <div className="flex items-center justify-center mb-10">
            {steps.slice(0, 3).map((step, i) => (
              <div key={step.key} className="flex items-center">
                <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  stepOrder.indexOf(step.key) === currentStepIndex
                    ? 'bg-[#FF9644] text-[#562F00]'
                    : stepOrder.indexOf(step.key) < currentStepIndex
                    ? 'bg-[#562F00] text-[#FFFDF1]'
                    : 'bg-[#F0E4C8] text-[#A07850]'
                }`}>
                  {stepOrder.indexOf(step.key) < currentStepIndex ? (
                    <Check size={16} />
                  ) : (
                    step.icon
                  )}
                  <span className="hidden sm:block">{step.label}</span>
                </div>
                {i < 2 && (
                  <div className={`w-12 h-0.5 mx-1 ${stepOrder.indexOf(step.key) < currentStepIndex ? 'bg-[#562F00]' : 'bg-[#F0E4C8]'}`} />
                )}
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">

            {/* STEP 1: Shipping */}
            {currentStep === 'shipping' && (
              <div className="bg-[#FFF8E7] rounded-2xl p-6 shadow-[0_2px_12px_rgba(86,47,0,0.08)]">
                <h2 className="font-display text-2xl font-bold text-[#562F00] mb-6">Shipping Address</h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-[#562F00] mb-1">Full Name</label>
                    <input
                      type="text"
                      value={shippingData.name}
                      onChange={e => setShippingData(d => ({ ...d, name: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-[#F0E4C8] bg-[#FFFDF1] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#562F00] mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={shippingData.phone}
                      onChange={e => setShippingData(d => ({ ...d, phone: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-[#F0E4C8] bg-[#FFFDF1] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#562F00] mb-1">ZIP Code</label>
                    <input
                      type="text"
                      value={shippingData.zip}
                      onChange={e => setShippingData(d => ({ ...d, zip: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-[#F0E4C8] bg-[#FFFDF1] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-[#562F00] mb-1">Street Address</label>
                    <input
                      type="text"
                      value={shippingData.street}
                      onChange={e => setShippingData(d => ({ ...d, street: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-[#F0E4C8] bg-[#FFFDF1] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#562F00] mb-1">City</label>
                    <input
                      type="text"
                      value={shippingData.city}
                      onChange={e => setShippingData(d => ({ ...d, city: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-[#F0E4C8] bg-[#FFFDF1] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#562F00] mb-1">Province / State</label>
                    <input
                      type="text"
                      value={shippingData.state}
                      onChange={e => setShippingData(d => ({ ...d, state: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-[#F0E4C8] bg-[#FFFDF1] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
                    />
                  </div>
                </div>

                <button
                  onClick={() => setCurrentStep('payment')}
                  className="mt-6 w-full py-3 rounded-xl bg-[#FF9644] text-[#562F00] font-semibold hover:bg-[#E07A28] transition-all active:scale-95"
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {/* STEP 2: Payment */}
            {currentStep === 'payment' && (
              <div className="bg-[#FFF8E7] rounded-2xl p-6 shadow-[0_2px_12px_rgba(86,47,0,0.08)]">
                <h2 className="font-display text-2xl font-bold text-[#562F00] mb-6">Payment Method</h2>

                <div className="space-y-3 mb-6">
                  {[
                    { id: 'card', label: 'Credit / Debit Card', icon: '💳' },
                    { id: 'gcash', label: 'GCash', icon: '💙' },
                    { id: 'maya', label: 'Maya', icon: '💚' },
                    { id: 'cod', label: 'Cash on Delivery', icon: '💵' },
                  ].map(method => (
                    <label
                      key={method.id}
                      className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        paymentMethod === method.id
                          ? 'border-[#FF9644] bg-[#FFCE99]/20'
                          : 'border-[#F0E4C8] hover:border-[#FF9644]/50'
                      }`}
                    >
                      <input
                        type="radio"
                        value={method.id}
                        checked={paymentMethod === method.id}
                        onChange={() => setPaymentMethod(method.id)}
                        className="sr-only"
                      />
                      <span className="text-2xl">{method.icon}</span>
                      <span className="font-medium text-[#562F00]">{method.label}</span>
                      {paymentMethod === method.id && (
                        <Check size={18} className="ml-auto text-[#FF9644]" />
                      )}
                    </label>
                  ))}
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-3 p-4 bg-[#FFFDF1] rounded-xl border border-[#F0E4C8] mb-6">
                    <div>
                      <label className="block text-sm font-medium text-[#562F00] mb-1">Card Number</label>
                      <input
                        type="text"
                        defaultValue="4242 4242 4242 4242"
                        className="w-full px-4 py-3 rounded-xl border border-[#F0E4C8] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644] bg-white"
                        maxLength={19}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-[#562F00] mb-1">Expiry</label>
                        <input
                          type="text"
                          defaultValue="12/27"
                          className="w-full px-4 py-3 rounded-xl border border-[#F0E4C8] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644] bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#562F00] mb-1">CVV</label>
                        <input
                          type="text"
                          defaultValue="123"
                          className="w-full px-4 py-3 rounded-xl border border-[#F0E4C8] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644] bg-white"
                          maxLength={3}
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={() => setCurrentStep('shipping')}
                    className="flex-1 py-3 rounded-xl border-2 border-[#F0E4C8] text-[#562F00] font-semibold hover:bg-[#FFF8E7] transition-all"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setCurrentStep('review')}
                    className="flex-2 flex-grow-[2] py-3 rounded-xl bg-[#FF9644] text-[#562F00] font-semibold hover:bg-[#E07A28] transition-all active:scale-95"
                  >
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Review */}
            {currentStep === 'review' && (
              <div className="bg-[#FFF8E7] rounded-2xl p-6 shadow-[0_2px_12px_rgba(86,47,0,0.08)]">
                <h2 className="font-display text-2xl font-bold text-[#562F00] mb-6">Review Your Order</h2>

                <div className="space-y-3 mb-6">
                  {items.map(item => (
                    <div key={item.id} className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-lg overflow-hidden bg-[#FFFDF1] flex-shrink-0">
                        <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[#562F00] text-sm font-medium line-clamp-1">{item.product.name}</p>
                        <p className="text-[#A07850] text-xs">Qty: {item.quantity}</p>
                      </div>
                      <span className="font-bold text-[#FF9644] text-sm">{formatCurrency(item.product.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-[#FFFDF1] rounded-xl mb-6 space-y-2">
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="text-[#FF9644] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-[#A07850] mb-0.5">Shipping to</p>
                      <p className="text-sm font-medium text-[#562F00]">{shippingData.name}</p>
                      <p className="text-xs text-[#A07850]">{shippingData.street}, {shippingData.city}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <CreditCard size={16} className="text-[#FF9644] flex-shrink-0" />
                    <div>
                      <p className="text-xs text-[#A07850]">Payment</p>
                      <p className="text-sm font-medium text-[#562F00] capitalize">{paymentMethod}</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setCurrentStep('payment')} className="flex-1 py-3 rounded-xl border-2 border-[#F0E4C8] text-[#562F00] font-semibold hover:bg-[#FFF8E7] transition-all">
                    Back
                  </button>
                  <button onClick={handlePlaceOrder} className="flex-2 flex-grow-[2] py-3 rounded-xl bg-[#FF9644] text-[#562F00] font-semibold hover:bg-[#E07A28] transition-all active:scale-95">
                    Place Order
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Confirmation */}
            {currentStep === 'confirmation' && (
              <div className="bg-[#FFF8E7] rounded-2xl p-8 shadow-[0_2px_12px_rgba(86,47,0,0.08)] text-center">
                <div className="w-20 h-20 rounded-full bg-[#FF9644] flex items-center justify-center mx-auto mb-6">
                  <Sparkles size={36} className="text-[#562F00]" />
                </div>
                <h2 className="font-display text-3xl font-bold text-[#562F00] mb-2">Order Placed!</h2>
                <p className="text-[#A07850] mb-4">Thank you for your purchase. Your order is being processed.</p>
                <div className="inline-block px-6 py-3 rounded-xl bg-[#FFCE99] mb-6">
                  <p className="text-xs text-[#A07850]">Order ID</p>
                  <p className="font-bold text-[#562F00] text-lg">{orderId}</p>
                </div>
                <p className="text-sm text-[#A07850] mb-8">
                  Estimated delivery: <span className="font-semibold text-[#562F00]">3–5 business days</span>
                </p>
                <div className="flex gap-3 justify-center">
                  <button onClick={() => navigate('/orders')} className="px-6 py-3 rounded-xl bg-[#FF9644] text-[#562F00] font-semibold hover:bg-[#E07A28] transition-all">
                    Track Order
                  </button>
                  <button onClick={() => navigate('/')} className="px-6 py-3 rounded-xl border-2 border-[#F0E4C8] text-[#562F00] font-semibold hover:bg-[#FFF8E7] transition-all">
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          {currentStep !== 'confirmation' && (
            <div className="lg:col-span-1">
              <div className="bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)] sticky top-24">
                <h3 className="font-display text-lg font-bold text-[#562F00] mb-4">Order Summary</h3>
                <div className="space-y-3 mb-4">
                  {items.slice(0, 3).map(item => (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#FFFDF1]">
                          <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                        </div>
                        <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#562F00] text-[#FFFDF1] text-xs flex items-center justify-center">
                          {item.quantity}
                        </span>
                      </div>
                      <p className="flex-1 text-xs text-[#562F00] line-clamp-2">{item.product.name}</p>
                      <span className="text-xs font-bold text-[#FF9644]">{formatCurrency(item.product.price * item.quantity)}</span>
                    </div>
                  ))}
                  {items.length > 3 && (
                    <p className="text-xs text-[#A07850] text-center">+{items.length - 3} more item{items.length - 3 > 1 ? 's' : ''}</p>
                  )}
                </div>
                <div className="border-t border-[#F0E4C8] pt-3 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#A07850]">Subtotal</span>
                    <span className="text-[#562F00]">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#A07850]">Shipping</span>
                    <span className={shippingFee === 0 ? 'text-green-600' : 'text-[#562F00]'}>
                      {shippingFee === 0 ? 'FREE' : formatCurrency(shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-base pt-2 border-t border-[#F0E4C8]">
                    <span className="text-[#562F00]">Total</span>
                    <span className="text-[#FF9644]">{formatCurrency(total)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
