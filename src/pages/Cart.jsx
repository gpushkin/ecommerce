import { useEffect, useState } from 'react';
import { useSelector }         from 'react-redux';
import { Link, useNavigate }   from 'react-router-dom';
import { getCart, removeFromCart, updateCart } from '../services/cartService';

export default function Cart() {
  const { token }              = useSelector(state => state.auth);
  const navigate               = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [total,     setTotal]     = useState(0);
  const [loading,   setLoading]   = useState(true);

  useEffect(() => {
    if (!token) { navigate('/login'); return; }
    fetchCart();
  }, []);

  const fetchCart = async () => {
    const res = await getCart();
    setCartItems(res.data.items);
    setTotal(res.data.total);
    setLoading(false);
  };

  const handleRemove = async (id) => {
    await removeFromCart(id);
    fetchCart();
  };

  const handleQtyChange = async (id, qty) => {
    if (qty < 1) return;
    await updateCart(id, { quantity: qty });
    fetchCart();
  };

  if (loading) return <div className="text-center py-20">Loading cart...</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 mb-4">Your cart is empty</p>
          <Link to="/products" className="bg-yellow-400 px-6 py-2 rounded font-semibold">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="flex gap-6 flex-col lg:flex-row">
          {/* Cart Items */}
          <div className="flex-1 space-y-4">
            {cartItems.map(item => (
              <div key={item.id} className="bg-white p-4 rounded shadow flex gap-4">
                <img
                  src={item.product?.primary_image?.image_url || 'https://via.placeholder.com/100'}
                  alt={item.product?.name}
                  className="w-24 h-24 object-contain"
                />
                <div className="flex-1">
                  <h3 className="font-medium">{item.product?.name}</h3>
                  <p className="text-red-600 font-bold mt-1">
                    ${item.product?.sale_price || item.product?.price}
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => handleQtyChange(item.id, item.quantity - 1)}
                      className="w-7 h-7 border rounded font-bold"
                    >-</button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => handleQtyChange(item.id, item.quantity + 1)}
                      className="w-7 h-7 border rounded font-bold"
                    >+</button>
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="ml-4 text-red-500 text-sm hover:underline"
                    >Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-80">
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-lg font-bold mb-4">Order Summary</h2>
              <div className="flex justify-between mb-2">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Shipping</span>
                <span className="text-green-600">FREE</span>
              </div>
              <hr className="my-3" />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button
                onClick={() => navigate('/checkout')}
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 rounded mt-4"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}