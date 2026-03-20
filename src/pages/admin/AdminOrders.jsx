import { useEffect, useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { getAdminOrders, updateOrderStatus } from '../../services/adminService';

export default function AdminOrders() {
  const [orders,  setOrders]  = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminOrders().then(res => {
      setOrders(res.data.data);
      setLoading(false);
    });
  }, []);

  const handleStatusChange = async (id, status) => {
    await updateOrderStatus(id, { status });
    setOrders(orders.map(o => o.id === id ? {...o, status} : o));
  };

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold mb-6">Orders</h1>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              {['Order ID', 'Customer', 'Total', 'Payment', 'Status', 'Update Status'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-gray-500 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="6" className="text-center py-10">Loading...</td></tr>
            ) : orders.map(order => (
              <tr key={order.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-3">#{order.id}</td>
                <td className="px-4 py-3">{order.user?.name}</td>
                <td className="px-4 py-3">₹{order.total}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded text-xs
                    ${order.payment_status === 'paid'
                      ? 'bg-green-100 text-green-600'
                      : 'bg-red-100 text-red-600'}`}>
                    {order.payment_status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="px-2 py-1 rounded text-xs bg-blue-100 text-blue-600">
                    {order.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <select
                    value={order.status}
                    onChange={e => handleStatusChange(order.id, e.target.value)}
                    className="border rounded px-2 py-1 text-xs"
                  >
                    {['pending','processing','shipped','delivered','cancelled'].map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}