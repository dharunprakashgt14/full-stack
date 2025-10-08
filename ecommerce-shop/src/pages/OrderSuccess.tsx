import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Package, Truck, Home, ShoppingBag } from 'lucide-react';

const OrderSuccess: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center py-12">
      <div className="max-w-md mx-auto text-center">
        {/* Success Icon */}
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>

        {/* Success Message */}
        <h1 className="text-3xl font-bold text-slate-100 mb-4">
          Order Confirmed!
        </h1>
        <p className="text-lg text-slate-300 mb-8">
          Thank you for your purchase. Your order has been successfully placed and is being processed.
        </p>

        {/* Order Details */}
        <div className="bg-slate-800 rounded-lg shadow-sm border border-slate-600 p-6 mb-8">
          <h2 className="text-lg font-semibold text-slate-100 mb-4">What happens next?</h2>
          
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <Package className="h-6 w-6 text-emerald-500" />
              </div>
              <div className="ml-3 text-left">
                <h3 className="text-sm font-medium text-slate-100">Order Processing</h3>
                <p className="text-sm text-slate-400">We're preparing your order for shipment</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <Truck className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-3 text-left">
                <h3 className="text-sm font-medium text-slate-100">Shipping</h3>
                <p className="text-sm text-slate-400">You'll receive tracking information via email</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => navigate('/shop')}
            className="w-full bg-emerald-500 text-white px-6 py-3 rounded-lg hover:bg-emerald-600 transition-colors flex items-center justify-center"
          >
            <ShoppingBag className="w-5 h-5 mr-2" />
            Continue Shopping
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="w-full bg-slate-700 text-slate-300 px-6 py-3 rounded-lg hover:bg-slate-600 transition-colors flex items-center justify-center"
          >
            <Home className="w-5 h-5 mr-2" />
            Back to Home
          </button>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-sm text-slate-400">
          <p>You'll receive an order confirmation email shortly.</p>
          <p className="mt-1">If you have any questions, please contact our support team.</p>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
