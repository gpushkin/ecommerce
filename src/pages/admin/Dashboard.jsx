import { useEffect, useState }  from 'react';
import AdminLayout               from '../../components/admin/AdminLayout';
import { getDashboard }          from '../../services/adminService';

export default function Dashboard() {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard().then(res => {
      setData(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return (
    <AdminLayout>
      <div className="text-center py-20">Loading...</div>
    </AdminLayout>
  );

  const { stats, recent_orders } = data;

  const statCards = [
    { label: 'Total Orders',   value: stats.total_orders,   bg: 'bg-blue-500',   icon: '🛒' },
    { label: 'Total Products', value: stats.total_products, bg: 'bg-green-500',  icon: '📦' },
    { label: 'Total Users',    value: stats.total_users,    bg: 'bg-purple-500', icon: '👥' },
    { label: 'Total Revenue',  value: `₹${stats.total_revenue}`, bg: 'bg-yellow-500', icon: '💰' },
    { label: 'Pending Orders', value: stats.pending_orders, bg: 'bg-red-500',    icon: '⏳' },
    { label: 'Low Stock',      value: stats.low_stock,      bg: 'bg-orange-500', icon: '⚠️' },
  ];

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {statCards.map(card => (
          <div key={card.label} className={`${card.bg} text-white p-5 rounded-lg shadow`}>
            <div className="text-3xl mb-2">{card.icon}</div>
            <div className="text-2xl font-bold">{card.value}</div>
            <div className="text-sm opacity-80">{card.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-bold mb-4">Recent Orders</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left text-gray-500">
              <th className="pb-3">Order ID</th>
              <th className="pb-3">Customer</th>
              <th className="pb-3">Total</th>
              <th className="pb-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {recent_orders.map(order => (
              <tr key={order.id} className="border-b hover:bg-gray-50">
                <td className="py-3">#{order.id}</td>
                <td className="py-3">{order.user?.name}</td>
                <td className="py-3">₹{order.total}</td>
                <td className="py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium
                    ${order.status === 'delivered'  ? 'bg-green-100 text-green-700'  :
                      order.status === 'pending'    ? 'bg-yellow-100 text-yellow-700':
                      order.status === 'processing' ? 'bg-blue-100 text-blue-700'   :
                      order.status === 'shipped'    ? 'bg-purple-100 text-purple-700':
                      'bg-red-100 text-red-700'}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}