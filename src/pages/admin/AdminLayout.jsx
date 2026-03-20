import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch }                    from 'react-redux';
import { logout }                         from '../../store/authSlice';

export default function AdminLayout({ children }) {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const links = [
    { path: '/admin',          label: '📊 Dashboard' },
    { path: '/admin/products', label: '📦 Products'  },
    { path: '/admin/orders',   label: '🛒 Orders'    },
    { path: '/admin/users',    label: '👥 Users'     },
  ];

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-60 bg-gray-900 text-white flex flex-col">
        <div className="p-5 border-b border-gray-700">
          <h1 className="text-yellow-400 text-xl font-bold">🛒 ShopNow</h1>
          <p className="text-gray-400 text-xs mt-1">Admin Panel</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {links.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center px-4 py-3 rounded text-sm font-medium transition
                ${location.pathname === link.path
                  ? 'bg-yellow-400 text-black'
                  : 'text-gray-300 hover:bg-gray-700'}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="w-full text-left text-sm text-gray-400 hover:text-white px-4 py-2"
          >
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        {children}
      </main>
    </div>
  );
}