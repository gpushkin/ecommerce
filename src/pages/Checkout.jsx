import { useState }          from 'react';
import { useNavigate }       from 'react-router-dom';
import { useSelector }       from 'react-redux';
import { placeOrder }        from '../services/cartService';

export default function Checkout() {
  const navigate           = useNavigate();
  const { user }           = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [form, setForm]    = useState({
    full_name:      user?.name || '',
    address:        '',
    city:           '',
    state:          '',
    zip:            '',
    payment_method: 'cod',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const shippingAddress = `${form.full_name}, ${form.address}, ${form.city}, ${form.state} ${form.zip}`;

    try {
      await placeOrder({
        shipping_address: shippingAddress,
        payment_method:   form.payment_method,
      });
      navigate('/orders');
    } catch (err) {
      alert('Order failed. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>

      <div className="bg-white p-6 rounded shadow space-y-4">
        <h2 className="text-lg font-semibold">Shipping Address</h2>

        {[
          { label: 'Full Name',    key: 'full_name' },
          { label: 'Address',      key: 'address'   },
          { label: 'City',         key: 'city'      },
          { label: 'State',        key: 'state'     },
          { label: 'ZIP Code',     key: 'zip'       },
        ].map(field => (
          <div key={field.key}>
            <label className="block text-sm font-medium mb-1">{field.label}</label>
            <input
              type="text"
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              value={form[field.key]}
              onChange={e => setForm({...form, [field.key]: e.target.value})}
            />
          </div>
        ))}

        <h2 className="text-lg font-semibold pt-2">Payment Method</h2>
        <div className="space-y-2">
          {[
            { label: '💵 Cash on Delivery', value: 'cod'    },
            { label: '💳 Credit/Debit Card', value: 'stripe' },
          ].map(opt => (
            <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="payment"
                value={opt.value}
                checked={form.payment_method === opt.value}
                onChange={() => setForm({...form, payment_method: opt.value})}
              />
              {opt.label}
            </label>
          ))}
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 rounded mt-4"
        >
          {loading ? 'Placing Order...' : 'Place Order'}
        </button>
      </div>
    </div>
  );
}