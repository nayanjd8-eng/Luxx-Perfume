import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Package, Users, ShoppingBag, LayoutDashboard, Settings, Edit3, Trash2 } from 'lucide-react';
import { products } from '../data';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

export default function Admin() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState(false);

  if (!user?.isAdmin) {
    return <Navigate to="/" replace />;
  }

  useEffect(() => {
    if (activeTab === 'dashboard' || activeTab === 'orders') {
      fetchOrders();
    }
  }, [activeTab]);

  const fetchOrders = async () => {
    setIsLoadingOrders(true);
    try {
      const response = await fetch('/api/orders');
      const data = await response.json();
      if (data.success) {
        setOrders(data.orders);
      }
    } catch (error) {
      console.error("Failed to fetch orders:", error);
    } finally {
      setIsLoadingOrders(false);
    }
  };

  const updateOrderStatus = async (id: number, status: string) => {
    try {
      const response = await fetch(`/api/orders/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status })
      });
      if (response.ok) {
        fetchOrders(); // refresh
      }
    } catch (error) {
      console.error(error);
    }
  };

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);

  const stats = [
    { label: 'Total Revenue', value: `₹${totalRevenue}`, change: '+12.5%' },
    { label: 'Active Orders', value: orders.length.toString(), change: '+5.2%' },
    { label: 'Products', value: products.length.toString(), change: '0%' },
    { label: 'Customers', value: new Set(orders.map(o => o.email)).size.toString(), change: '+18.1%' }
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-bg text-ink pt-16">
      {/* Sidebar */}
      <aside className="w-full md:w-64 border-r border-border bg-surface shrink-0 p-6 flex flex-col gap-2">
        <div className="mb-8">
          <span className="font-mono text-[9.6px] uppercase text-ink/40 tracking-[0.1em]">Admin / Control</span>
          <h2 className="font-serif text-2xl mt-1">Dashboard</h2>
        </div>
        
        {[
          { id: 'dashboard', icon: LayoutDashboard, label: 'Overview' },
          { id: 'products', icon: Package, label: 'Products' },
          { id: 'orders', icon: ShoppingBag, label: 'Orders' },
          { id: 'customers', icon: Users, label: 'Customers' },
          { id: 'settings', icon: Settings, label: 'Settings' }
        ].map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex items-center gap-3 px-4 py-3 rounded-sm font-mono text-[12px] uppercase tracking-[0.1em] transition-all ${
              activeTab === item.id 
                ? 'bg-accent/10 text-accent border border-accent/20' 
                : 'text-ink-dim hover:text-ink hover:bg-surface-hover border border-transparent'
            }`}
          >
            <item.icon size={16} />
            {item.label}
          </button>
        ))}
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-auto">
        <AnimatePresence mode="wait">
          {(activeTab === 'dashboard' || activeTab === 'orders') && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col gap-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                  <div key={i} className="border border-border bg-surface p-6 flex flex-col gap-2">
                    <span className="font-mono text-[10px] text-ink/60 uppercase tracking-widest">{stat.label}</span>
                    <span className="font-serif text-3xl">{stat.value}</span>
                    <span className="font-mono text-[10px] text-accent uppercase tracking-widest">{stat.change}</span>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="font-serif text-xl mb-4 border-b border-border pb-2">Recent Orders</h3>
                <div className="border border-border bg-surface overflow-x-auto">
                  <table className="w-full text-left font-sans text-sm">
                    <thead>
                      <tr className="border-b border-border font-mono text-[10px] uppercase tracking-widest text-ink/60">
                        <th className="p-4 font-normal">Order ID</th>
                        <th className="p-4 font-normal">Customer</th>
                        <th className="p-4 font-normal">Contact</th>
                        <th className="p-4 font-normal">Status</th>
                        <th className="p-4 font-normal">Date</th>
                        <th className="p-4 font-normal">Total</th>
                        <th className="p-4 font-normal">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {isLoadingOrders ? (
                        <tr><td colSpan={7} className="p-4 text-center text-ink-dim">Loading orders...</td></tr>
                      ) : orders.length === 0 ? (
                        <tr><td colSpan={7} className="p-4 text-center text-ink-dim">No orders found.</td></tr>
                      ) : (
                        orders.map((order, i) => (
                          <tr key={i} className="border-b border-border last:border-b-0 hover:bg-bg transition-colors">
                            <td className="p-4 font-mono text-[12px]">{order.orderId}</td>
                            <td className="p-4">
                              <div className="font-semibold">{order.customerName}</div>
                              <div className="text-[10px] text-ink-dim max-w-[150px] truncate" title={order.address}>{order.address}</div>
                            </td>
                            <td className="p-4 text-[12px] text-ink-dim">
                              <div>{order.email}</div>
                              <div>{order.phone}</div>
                            </td>
                            <td className="p-4">
                              <span className={`px-2 py-1 text-[10px] uppercase font-mono tracking-widest rounded-sm ${
                                order.status === 'Delivered' ? 'bg-green-500/10 text-green-500' :
                                order.status === 'Shipped' ? 'bg-blue-500/10 text-blue-500' :
                                'bg-orange-500/10 text-orange-500'
                              }`}>
                                {order.status}
                              </span>
                            </td>
                            <td className="p-4 text-ink-dim">{new Date(order.createdAt).toLocaleDateString()}</td>
                            <td className="p-4 font-mono">₹{order.total}</td>
                            <td className="p-4">
                              <select 
                                value={order.status}
                                onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                className="bg-bg border border-border text-[10px] uppercase font-mono p-1 focus:outline-none focus:border-accent"
                              >
                                <option value="Processing">Processing</option>
                                <option value="Shipped">Shipped</option>
                                <option value="Delivered">Delivered</option>
                              </select>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'products' && (
            <motion.div
              key="products"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col gap-6"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-serif text-xl">Product Catalogue</h3>
                <button className="bg-accent text-bg px-4 py-2 font-mono text-[10px] uppercase tracking-widest hover:brightness-110">
                  + Add Product
                </button>
              </div>

              <div className="border border-border bg-surface overflow-x-auto">
                <table className="w-full text-left font-sans text-sm">
                  <thead>
                    <tr className="border-b border-border font-mono text-[10px] uppercase tracking-widest text-ink/60">
                      <th className="p-4 font-normal">Product</th>
                      <th className="p-4 font-normal">Type</th>
                      <th className="p-4 font-normal">Gender</th>
                      <th className="p-4 font-normal text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.slice(0, 10).map((product, i) => (
                      <tr key={i} className="border-b border-border last:border-b-0 hover:bg-bg transition-colors">
                        <td className="p-4 flex items-center gap-3">
                          <img src={product.image} className="w-8 h-8 object-cover grayscale" alt="product" />
                          <span>{product.name}</span>
                        </td>
                        <td className="p-4 capitalize">{product.type.replace('_', ' ')}</td>
                        <td className="p-4">{product.gender || '-'}</td>
                        <td className="p-4 text-right">
                          <button className="p-2 text-ink-dim hover:text-ink transition-colors"><Edit3 size={14} /></button>
                          <button className="p-2 text-red-500/60 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="p-4 border-t border-border text-center font-mono text-[10px] text-ink-dim uppercase tracking-widest">
                  Showing 10 of {products.length} products
                </div>
              </div>
            </motion.div>
          )}

          {activeTab !== 'dashboard' && activeTab !== 'products' && (
            <motion.div
              key="wip"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center justify-center py-20 border border-dashed border-border text-ink-dim font-mono text-[12px] uppercase tracking-widest"
            >
              Module in development
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
