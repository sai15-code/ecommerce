import React, { useState, useEffect } from 'react';
import { Package, Calendar, MapPin, Receipt, Loader2, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Navigate, useNavigate } from 'react-router-dom';

export function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const { userEmail, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (userEmail) {
      fetchOrders();
    }
  }, [userEmail]);

  if (!userEmail) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Attempt backend fetch
      let fetchedOrders: any[] = [];
      try {
        const response = await fetch(`https://script.google.com/macros/s/AKfycbzL6mutvEdEuizIqcwxtI3AHssquqIbZc5FEO1WrnaVDDSdCr6-wmUu7XtWfiLVox7Iyw/exec?email=${encodeURIComponent(userEmail)}&action=getOrders`);
        if (response.ok) {
          const text = await response.text();
          let data;
          try {
            data = JSON.parse(text);
          } catch(e) {
            data = { orders: [] };
          }
          fetchedOrders = data.orders || data.data || (Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.warn("Could not fetch orders from backend, relying on local storage", err);
      }
      
      // Load from local storage
      const localOrdersRaw = localStorage.getItem('localOrders');
      let localOrders: any[] = [];
      if (localOrdersRaw) {
        try {
          localOrders = JSON.parse(localOrdersRaw);
          // filter by current user
          localOrders = localOrders.filter((o: any) => o.userEmail === userEmail || o.email === userEmail);
        } catch (e) {}
      }

      // Combine by ID, preferring local for now
      const combined = [...localOrders, ...fetchedOrders];
      const uniqueOrders = Array.from(new Map(combined.map(item => [item.id || Math.random(), item])).values());
      
      // Sort newest first roughly
      setOrders(uniqueOrders.reverse());

    } catch (err) {
      console.error(err);
      setError('Could not retrieve orders. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full min-h-[calc(100vh-200px)]">
      {/* Profile Header */}
      <div className="flex items-start justify-between mb-12 pb-8 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center flex-shrink-0">
            <User size={32} className="text-gray-400 dark:text-gray-500" />
          </div>
          <div>
            <h1 className="text-3xl font-semibold tracking-tighter uppercase mb-1 text-black dark:text-white">My Profile</h1>
            <p className="text-gray-500 dark:text-gray-400 font-light">{userEmail}</p>
          </div>
        </div>
        
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold tracking-widest uppercase text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors"
        >
          <LogOut size={16} /> Logout
        </button>
      </div>

      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold uppercase tracking-tight text-black dark:text-white">My Orders</h2>
          <span className="text-sm text-gray-500 dark:text-gray-400 font-light">{orders.length} orders found</span>
        </div>

        {error && (
          <div className="p-4 bg-red-50 text-red-600 dark:bg-red-900/10 border border-red-200 dark:border-red-900 text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 px-4 border border-dashed border-gray-200 dark:border-gray-800">
            <Loader2 className="animate-spin text-gray-400 mb-4" size={32} />
            <p className="text-gray-500 dark:text-gray-400 font-light uppercase tracking-widest text-sm">Loading orders...</p>
          </div>
        ) : orders.length === 0 && !error ? (
          <div className="flex flex-col items-center justify-center py-20 px-4 border border-dashed border-gray-200 dark:border-gray-800 text-center">
            <Package size={48} className="text-gray-300 dark:text-gray-700 mb-4 stroke-[1]" />
            <p className="text-lg font-medium text-black dark:text-white mb-2 uppercase tracking-wide">No Orders Found</p>
            <p className="text-gray-500 dark:text-gray-400 font-light max-w-sm">You haven't placed any orders yet. Once you make a purchase, it will appear here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {orders.map((order, idx) => (
              <div key={idx} className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden transition-colors hover:border-gray-300 dark:hover:border-gray-700">
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6 pb-6 border-b border-gray-100 dark:border-gray-800">
                    <div className="flex flex-col gap-1">
                      <span className="flex items-center gap-2 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">
                        <Receipt size={14} /> Order ID
                      </span>
                      <p className="font-mono text-sm text-black dark:text-white">{order.id || `ORD-${String(idx + 1).padStart(5, '0')}`}</p>
                    </div>
                    
                    <div className="flex flex-col gap-1">
                      <span className="flex items-center gap-2 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">
                        <Calendar size={14} /> Date
                      </span>
                      <p className="text-sm font-medium text-black dark:text-white">{order.date || 'Processing'}</p>
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="flex items-center gap-2 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">
                        Total Amount
                      </span>
                      <p className="text-lg font-semibold text-black dark:text-white">₹{order.totalAmount?.toLocaleString('en-IN') || 'N/A'}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-4">
                      <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2">Items</p>
                      {Array.isArray(order.items) ? (
                        <div className="space-y-3">
                          {order.items.map((item: any, i: number) => (
                            <div key={i} className="flex justify-between items-center bg-gray-50 dark:bg-gray-800/50 p-3">
                              <span className="text-sm font-medium text-black dark:text-white">
                                <span className="text-gray-500 font-light mr-2">{item.quantity}x</span> 
                                {item.name} <span className="text-gray-500 font-light ml-1">({item.color}/{item.size})</span>
                              </span>
                              <span className="text-sm text-gray-900 dark:text-gray-100 font-medium">₹{(item.price || 0).toLocaleString('en-IN')}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="bg-gray-50 dark:bg-gray-800/50 p-4">
                          <p className="text-sm text-black dark:text-white">{typeof order.items === 'string' ? order.items : (order.productName || 'Items data unavailable')}</p>
                        </div>
                      )}
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">Shipping Details</p>
                      <div className="flex items-start gap-3 bg-gray-50 dark:bg-gray-800/50 p-4">
                        <MapPin size={18} className="text-gray-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-black dark:text-white mb-1">
                            {order.firstName} {order.lastName}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400 font-light leading-relaxed">
                            {order.address}
                            {order.apartment ? `, ${order.apartment}` : ''} <br />
                            {order.city}, {order.zipCode}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
