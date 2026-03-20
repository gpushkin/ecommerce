import { useEffect, useState } from 'react';
import { useSelector }         from 'react-redux';
import { useNavigate }         from 'react-router-dom';
import api                     from '../services/api';

export default function Orders() {
  const { token }            = useSelector(state => state.auth);
  const navigate             = useNavigate();
  const [orders,  setOrders] = useState([]);
  const [loading, setLoading]= useState(true);

  useEffect(() => {
    if (!token) { navigate('/login'); return; }
    api.get('/orders').then(res => {
      setOrders(res.data);
      setLoading(false);
    });
  }, []);

  const statusColor = {
    pending:    'bg-yellow-100 text-yellow-700',
    processing: 'bg-blue-100 text-blue-700',
    shipped:    'bg-purple-100 text-purple-700',
    delivered:  'bg-green-100 text-green-700',
    cancelled:  'bg-red-100 text-red-700',
  };

  if (loading) return <div className="text-center py-20">Loading orders...</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-20 text-gray-500">No orders yet</div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.id} className="bg-white p-6 rounded shadow">
              <div className="flex justify-between items-center mb-3">
                <span className="font-bold">Order #{order.id}</span>
                <span className={`text-sm px-3 py-1 rounded-full ${statusColor[order.status]}`}>
                  {order.status}
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-2">
                📍 {order.shipping_address}
              </p>
              <div className="space-y-2">
                {order.items?.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>{item.product?.name} × {item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <hr className="my-3"/>
              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span>${order.total}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}