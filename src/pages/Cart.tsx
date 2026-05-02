import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';

export function Cart() {
  const { items, updateQuantity, removeFromCart, cartTotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-32 px-4 text-center">
        <h2 className="text-3xl font-semibold tracking-tighter uppercase mb-6">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-10">Looks like you haven't added anything to your cart yet.</p>
        <Link 
          to="/shop" 
          className="bg-black text-white dark:bg-white dark:text-black px-8 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors inline-block"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
      <h1 className="text-3xl font-semibold tracking-tighter uppercase mb-12">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-16">
        
        {/* Cart Items */}
        <div className="flex-1 space-y-10">
          <div className="hidden lg:grid grid-cols-12 gap-4 pb-4 border-b border-gray-200 dark:border-gray-800 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            <div className="col-span-6">Product</div>
            <div className="col-span-3 text-center">Quantity</div>
            <div className="col-span-3 text-right">Total</div>
          </div>

          <div className="space-y-8 lg:space-y-10">
            {items.map((item, idx) => (
              <div key={`${item.product.id}-${item.size}-${item.color}-${idx}`} className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-8 border-b border-gray-100 dark:border-gray-800">
                {/* Product Info */}
                <div className="col-span-1 md:col-span-6 flex gap-6">
                  <Link to={`/product/${item.product.id}`} className="w-24 h-32 md:w-32 md:h-40 bg-gray-50 dark:bg-gray-900 flex-shrink-0">
                    <img 
                      src={item.product.images[Math.max(0, item.product.colors.indexOf(item.color))] || item.product.images[0]} 
                      alt={item.product.name} 
                      className="w-full h-full object-cover object-center"
                    />
                  </Link>
                  <div className="flex flex-col flex-1">
                    <Link to={`/product/${item.product.id}`} className="text-base font-semibold tracking-tight uppercase hover:text-gray-500 dark:hover:text-gray-400 transition-colors text-black dark:text-white">
                      {item.product.name}
                    </Link>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">₹{item.product.price.toLocaleString('en-IN')}</p>
                    <div className="mt-3 text-sm text-gray-500 dark:text-gray-400 space-y-1">
                      <p>Color: <span className="text-black dark:text-white font-medium">{item.color}</span></p>
                      <p>Size: <span className="text-black dark:text-white font-medium">{item.size}</span></p>
                    </div>
                    <div className="mt-auto self-start flex gap-4">
                      <button 
                        onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                        className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 hover:text-black dark:hover:text-white flex items-center gap-1 transition-colors"
                      >
                        <Trash2 size={12} /> Remove
                      </button>
                      <Link 
                        to="/checkout"
                        state={{ singleItem: item }}
                        className="text-xs font-semibold uppercase tracking-wider text-black dark:text-white hover:text-gray-500 dark:hover:text-gray-400 flex items-center gap-1 transition-colors"
                      >
                        Buy This Now
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Quantity Mobile/Desktop */}
                <div className="col-span-1 md:col-span-3 flex items-center justify-between md:justify-center">
                  <span className="md:hidden text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">Qty</span>
                  <div className="inline-flex items-center border border-gray-200 dark:border-gray-800">
                    <button 
                      onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                      className="w-10 h-10 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-10 text-center text-sm font-medium text-black dark:text-white">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                      className="w-10 h-10 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                {/* Total Mobile/Desktop */}
                <div className="col-span-1 md:col-span-3 flex items-center justify-between md:justify-end text-right">
                  <span className="md:hidden text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">Total</span>
                  <span className="text-base font-medium text-black dark:text-white">₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary side */}
        <div className="w-full lg:w-96 flex-shrink-0">
          <div className="bg-gray-50 dark:bg-gray-900 p-8 transition-colors">
            <h2 className="text-lg font-semibold uppercase tracking-tight mb-8 text-black dark:text-white">Order Summary</h2>
            
            <div className="space-y-4 text-sm font-medium border-b border-gray-200 dark:border-gray-800 pb-8 mb-8">
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Subtotal</span>
                <span className="text-black dark:text-white">₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Shipping</span>
                <span className="text-black dark:text-white">Calculated in checkout</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Tax</span>
                <span className="text-black dark:text-white">Calculated in checkout</span>
              </div>
            </div>

            <div className="flex justify-between text-xl font-semibold mb-10 text-black dark:text-white">
              <span className="uppercase tracking-tight">Total</span>
              <span>₹{cartTotal.toLocaleString('en-IN')}</span>
            </div>

            <Link 
              to="/checkout"
              className="w-full bg-black dark:bg-white text-white dark:text-black py-5 flex items-center justify-center gap-3 text-sm font-semibold uppercase tracking-widest hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
            >
              Secure Checkout <ArrowRight size={18} />
            </Link>

            <p className="text-center text-xs text-gray-400 mt-6 mt-6">
              Complimentary returns within 30 days.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
