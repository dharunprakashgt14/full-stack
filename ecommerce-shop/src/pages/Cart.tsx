import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, CreditCard, Truck, Shield } from 'lucide-react';
import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';

const Cart: React.FC = () => {
  const navigate = useNavigate();
  const { cartItems, totalPrice, totalItems, clearCart } = useCart();

  const shippingCost = totalPrice > 100 ? 0 : 9.99;
  const tax = totalPrice * 0.08; // 8% tax
  const finalTotal = totalPrice + shippingCost + tax;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-slate-400" />
          </div>
          <h2 className="text-2xl font-bold text-slate-100 mb-4">Your cart is empty</h2>
          <p className="text-slate-300 mb-8 max-w-md mx-auto">
            Looks like you haven't added any products to your cart yet. Start shopping to fill it up!
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center space-x-2 bg-emerald-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-600 transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Continue Shopping</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <Link
            to="/shop"
            className="inline-flex items-center space-x-2 text-emerald-400 hover:text-emerald-300 mb-4 transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Shopping</span>
          </Link>
          <h1 className="text-3xl font-bold text-slate-100">Shopping Cart</h1>
          <p className="text-slate-300 mt-1">
            {totalItems} item{totalItems !== 1 ? 's' : ''} in your cart
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="flex-1">
            <div className="bg-slate-800 rounded-lg shadow-sm border border-slate-600 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-slate-100">Cart Items</h2>
                <button
                  onClick={clearCart}
                  className="text-red-600 hover:text-red-700 text-sm font-medium transition-colors duration-200"
                >
                  Clear Cart
                </button>
              </div>

              <div className="space-y-4">
                <AnimatePresence>
                  {cartItems.map((item) => (
                    <CartItem key={item.id} item={item} />
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-slate-800 rounded-lg shadow-sm border border-slate-600 p-6 sticky top-8">
              <h2 className="text-xl font-semibold text-slate-100 mb-6">Order Summary</h2>
              
              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm text-slate-300">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                
                <div className="flex justify-between text-sm text-slate-300">
                  <span>Shipping</span>
                  <span className={shippingCost === 0 ? 'text-green-600 font-medium' : ''}>
                    {shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}
                  </span>
                </div>
                
                <div className="flex justify-between text-sm text-slate-300">
                  <span>Tax</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                
                {shippingCost === 0 && (
                  <div className="text-sm text-green-600 bg-green-50 p-3 rounded-lg">
                    🎉 Free shipping on orders over $100!
                  </div>
                )}
                
                <div className="border-t border-slate-600 pt-3">
                  <div className="flex justify-between text-lg font-bold text-slate-100">
                    <span>Total</span>
                    <span>{formatPrice(finalTotal)}</span>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-emerald-500 text-white py-3 px-4 rounded-lg font-semibold hover:bg-emerald-600 transition-colors duration-200 mb-4"
              >
                Proceed to Checkout
              </button>

              {/* Payment Methods */}
              <div className="border-t border-slate-600 pt-4">
                <h3 className="text-sm font-medium text-slate-100 mb-3">We Accept</h3>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-5 bg-slate-700 rounded flex items-center justify-center">
                    <CreditCard className="w-4 h-4 text-slate-300" />
                  </div>
                  <span className="text-xs text-slate-400">Visa, Mastercard, Amex</span>
                </div>
              </div>

              {/* Shipping Info */}
              <div className="border-t border-slate-600 pt-4 mt-4">
                <div className="flex items-start space-x-3">
                  <Truck className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-medium text-slate-100">Free Shipping</h3>
                    <p className="text-xs text-slate-400">On orders over $100</p>
                  </div>
                </div>
              </div>

              {/* Security Info */}
              <div className="border-t border-slate-600 pt-4 mt-4">
                <div className="flex items-start space-x-3">
                  <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-medium text-slate-100">Secure Checkout</h3>
                    <p className="text-xs text-slate-400">256-bit SSL encryption</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-slate-100 mb-8 text-center">
            You might also like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* This would typically show related products based on cart items */}
            <div className="bg-slate-800 rounded-lg shadow-sm border border-slate-600 p-4 text-center">
              <div className="w-16 h-16 bg-slate-700 rounded-lg mx-auto mb-3"></div>
              <p className="text-sm text-slate-400">Related products coming soon...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
