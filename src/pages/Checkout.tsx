import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { CheckCircle2 } from 'lucide-react';

export function Checkout() {
  const { items, cartTotal, removeFromCart } = useCart();
  const { userEmail } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<any>(null);

  const singleItem = location.state?.singleItem;
  const checkoutItems = singleItem ? [singleItem] : items;
  const checkoutTotal = singleItem ? (singleItem.product.price * singleItem.quantity) : cartTotal;

  const [savedAddresses, setSavedAddresses] = useState<any[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(`savedAddresses_${userEmail || 'guest'}`) || '[]');
    } catch {
      return [];
    }
  });

  const [selectedAddressIndex, setSelectedAddressIndex] = useState(savedAddresses.length > 0 ? 0 : -1);

  // If someone lands here with an empty cart
  if (!singleItem && items.length === 0 && !orderSuccess) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-32 px-4 text-center">
        <h2 className="text-2xl font-bold mb-4 uppercase">No items to checkout</h2>
        <Link to="/shop" className="text-sm uppercase tracking-widest underline underline-offset-4">Back to Shop</Link>
      </div>
    );
  }

  if (orderSuccess) {
    return (
      <div className="flex-1 flex items-center justify-center py-20 px-4 bg-gray-50 dark:bg-gray-950 transition-colors">
        <div className="max-w-xl w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-10 md:p-14 text-center">
          <div className="w-20 h-20 bg-green-50 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={40} className="text-green-600 dark:text-green-500" />
          </div>
          <h1 className="text-3xl font-semibold tracking-tighter uppercase mb-4 text-black dark:text-white">Order Placed</h1>
          <p className="text-gray-500 dark:text-gray-400 font-light mb-8 max-w-sm mx-auto leading-relaxed">
            Thank you for your purchase. Your order <span className="font-medium text-black dark:text-white">{orderSuccess.id}</span> has been successfully placed.
          </p>
          <div className="space-y-4">
            <Link 
              to="/orders" 
              className="w-full block bg-black text-white dark:bg-white dark:text-black py-4 text-sm font-semibold uppercase tracking-widest hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
            >
              View My Orders
            </Link>
            <Link 
              to="/shop" 
              className="w-full block bg-transparent text-black dark:text-white border border-black dark:border-white py-4 text-sm font-semibold uppercase tracking-widest hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsProcessing(true);
    
    const formData = new FormData(e.currentTarget);
    
    let addressData;
    if (selectedAddressIndex >= 0) {
      addressData = savedAddresses[selectedAddressIndex];
    } else {
      addressData = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        address: formData.get('address'),
        apartment: formData.get('apartment') || '',
        city: formData.get('city'),
        zipCode: formData.get('zipCode'),
      };
      // Save new address
      const newAddresses = [...savedAddresses, addressData];
      setSavedAddresses(newAddresses);
      localStorage.setItem(`savedAddresses_${userEmail || 'guest'}`, JSON.stringify(newAddresses));
    }

    const data = {
      ...addressData,
      email: formData.get('email'),
      userEmail: userEmail || formData.get('email'), // Primary profile tie
      productName: checkoutItems.map((item: any) => `${item.quantity}x ${item.product.name} (${item.color}/${item.size})`).join(', '),
      items: checkoutItems.map((item: any) => ({
        id: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        color: item.color,
        size: item.size
      })),
      totalAmount: checkoutTotal
    };

    try {
      // 1. Send to backend
      fetch('https://script.google.com/macros/s/AKfycbzL6mutvEdEuizIqcwxtI3AHssquqIbZc5FEO1WrnaVDDSdCr6-wmUu7XtWfiLVox7Iyw/exec', {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      }).catch(err => console.error(err));
      
      // 2. Save locally for the Profile page
      const newOrder = {
        ...data,
        id: `ORD-${Math.floor(Math.random() * 1000000)}`,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
      };
      
      const existingOrders = JSON.parse(localStorage.getItem('localOrders') || '[]');
      existingOrders.push(newOrder);
      localStorage.setItem('localOrders', JSON.stringify(existingOrders));

      setIsProcessing(false);
      setOrderSuccess(newOrder);
    } catch (error) {
      console.error('Error placing order:', error);
      alert('There was an issue placing your order. Please try again.');
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-950 flex-1 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12">
          <Link to="/cart" className="text-sm uppercase tracking-wider font-medium text-gray-500 hover:text-black dark:hover:text-white transition-colors">
            &larr; Back to Cart
          </Link>
          <h1 className="text-3xl font-semibold tracking-tighter uppercase mt-6 text-black dark:text-white">Checkout</h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Form Side */}
          <div className="flex-1 border-t border-gray-200 dark:border-gray-800 lg:border-t-0 pt-8 lg:pt-0">
            <form onSubmit={handlePlaceOrder} className="space-y-12">
              
              {/* Contact Info */}
              <section>
                <h2 className="text-lg font-semibold uppercase tracking-tight mb-6 hidden lg:block text-black dark:text-white">Contact Information</h2>
                <div className="space-y-4">
                  <input 
                    name="email"
                    type="email" 
                    placeholder="Email Address"
                    defaultValue={userEmail || ''} 
                    required 
                    className="w-full bg-transparent border border-gray-300 dark:border-gray-700 p-4 font-light text-sm text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                  />
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 border-gray-300 dark:border-gray-700 text-black dark:text-white focus:ring-black dark:focus:ring-white bg-transparent" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Email me with news and offers</span>
                  </label>
                </div>
              </section>

              {/* Shipping Address */}
              <section>
                <h2 className="text-lg font-semibold uppercase tracking-tight mb-6 text-black dark:text-white">Shipping Address</h2>
                
                {savedAddresses.length > 0 && (
                  <div className="mb-6 space-y-4">
                    <p className="text-sm text-gray-500 font-medium tracking-wide uppercase">Select Address</p>
                    {savedAddresses.map((addr, idx) => (
                      <div 
                        key={idx} 
                        className={`p-4 border ${selectedAddressIndex === idx ? 'border-2 border-black dark:border-white bg-white dark:bg-black' : 'border-gray-300 dark:border-gray-700 bg-transparent'} cursor-pointer transition-all`} 
                        onClick={() => setSelectedAddressIndex(idx)}
                      >
                        <p className={`font-semibold ${selectedAddressIndex === idx ? 'text-black dark:text-white' : 'text-gray-900 dark:text-gray-100'}`}>{addr.firstName} {addr.lastName}</p>
                        <p className={`font-light text-sm mt-1 ${selectedAddressIndex === idx ? 'text-gray-700 dark:text-gray-300' : 'text-gray-600 dark:text-gray-400'}`}>
                          {addr.address}{addr.apartment ? `, ${addr.apartment}` : ''}, {addr.city}, {addr.zipCode}
                        </p>
                      </div>
                    ))}
                    <div 
                      className={`p-4 border ${selectedAddressIndex === -1 ? 'border-2 border-black dark:border-white bg-white dark:bg-black' : 'border-gray-300 dark:border-gray-700 bg-transparent'} cursor-pointer transition-all flex items-center justify-center`} 
                      onClick={() => setSelectedAddressIndex(-1)}
                    >
                       <p className={`font-semibold tracking-wider uppercase text-sm ${selectedAddressIndex === -1 ? 'text-black dark:text-white' : 'text-gray-500 hover:text-black dark:hover:text-white'}`}>+ Add New Address</p>
                    </div>
                  </div>
                )}

                {selectedAddressIndex === -1 && (
                  <div className="grid grid-cols-2 gap-4 animate-in slide-in-from-top-4 fade-in duration-300">
                    <input name="firstName" type="text" placeholder="First Name" required className="col-span-1 border border-gray-300 dark:border-gray-700 p-4 font-light text-sm text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors bg-transparent" />
                    <input name="lastName" type="text" placeholder="Last Name" required className="col-span-1 border border-gray-300 dark:border-gray-700 p-4 font-light text-sm text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors bg-transparent" />
                    <input name="address" type="text" placeholder="Address" required className="col-span-2 border border-gray-300 dark:border-gray-700 p-4 font-light text-sm text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors bg-transparent" />
                    <input name="apartment" type="text" placeholder="Apartment, suite, etc. (optional)" className="col-span-2 border border-gray-300 dark:border-gray-700 p-4 font-light text-sm text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors bg-transparent" />
                    <input name="city" type="text" placeholder="City" required className="col-span-2 sm:col-span-1 border border-gray-300 dark:border-gray-700 p-4 font-light text-sm text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors bg-transparent" />
                    <input name="zipCode" type="text" placeholder="Postal Code" required className="col-span-2 sm:col-span-1 border border-gray-300 dark:border-gray-700 p-4 font-light text-sm text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors bg-transparent" />
                  </div>
                )}
              </section>

               {/* Payment Info */}
              <section>
                <h2 className="text-lg font-semibold uppercase tracking-tight mb-6 text-black dark:text-white">Payment</h2>
                <div className="p-4 border border-gray-400 dark:border-gray-600 bg-white dark:bg-gray-900 flex items-center justify-between mb-4 transition-colors">
                  <span className="text-sm font-medium text-black dark:text-white flex items-center gap-3">
                    <span className="w-4 h-4 rounded-full border-[5px] border-black dark:border-white bg-white dark:bg-black inline-block"></span>
                    Cash on Delivery (COD)
                  </span>
                </div>
              </section>

              <button 
                type="submit" 
                disabled={isProcessing}
                className="w-full bg-black dark:bg-white text-white dark:text-black py-5 text-sm font-semibold uppercase tracking-widest hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors disabled:opacity-70 mt-8"
              >
                {isProcessing ? 'Processing...' : `Place Order ₹${checkoutTotal.toLocaleString('en-IN')}`}
              </button>

            </form>
          </div>

          {/* Order Summary Side */}
          <div className="w-full lg:w-[450px] flex-shrink-0 order-first lg:order-last">
            <div className="bg-white dark:bg-gray-900 p-8 md:p-10 border border-gray-200 dark:border-gray-800 transition-colors">
              <h2 className="text-lg font-semibold uppercase tracking-tight mb-8 text-black dark:text-white">Order Summary</h2>
              
              <div className="space-y-6 mb-8">
                {checkoutItems.map((item: any, idx: number) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-16 h-20 bg-gray-50 dark:bg-gray-950 flex-shrink-0 relative">
                       <img src={item.product.images[Math.max(0, item.product.colors.indexOf(item.color))] || item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover"/>
                       <span className="absolute -top-2 -right-2 bg-black dark:bg-white text-white dark:text-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                        {item.quantity}
                       </span>
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <h4 className="text-sm font-medium tracking-tight uppercase truncate text-black dark:text-white">{item.product.name}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.color} / {item.size}</p>
                      <button 
                        type="button"
                        onClick={() => {
                          removeFromCart(item.product.id, item.size, item.color);
                          if (singleItem || checkoutItems.length === 1) {
                            navigate('/cart');
                          }
                        }}
                        className="text-[10px] uppercase font-semibold tracking-wider text-gray-400 hover:text-black dark:hover:text-white mt-2 self-start transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="text-sm font-medium self-center text-black dark:text-white">
                      ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm border-t border-gray-100 dark:border-gray-800 pt-6">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Subtotal</span>
                  <span className="text-black dark:text-white">₹{checkoutTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Shipping</span>
                  <span className="text-black dark:text-white">Free</span>
                </div>
              </div>

              <div className="flex justify-between text-xl font-semibold border-t border-gray-100 dark:border-gray-800 pt-6 mt-6">
                <span className="uppercase tracking-tight text-black dark:text-white">Total</span>
                <span className="text-black dark:text-white">₹{checkoutTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

