import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice';
import { useState } from 'react';

export default function Navbar() {
  const { user }    = useSelector(state => state.auth);
  const { items }   = useSelector(state => state.cart);
  const dispatch    = useDispatch();
  const navigate    = useNavigate();
  const [search, setSearch] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/products?search=${search}`);
  };

  return (
    <nav className="bg-gray-900 text-white">
      {/* Top bar */}
      <div className="bg-gray-800 px-4 py-2 flex items-center gap-4">
        {/* Logo */}
        <Link to="/" className="text-yellow-400 text-2xl font-bold mr-4">
          🛒 ShopNow
        </Link>

        {/* Search */}
        <div className="flex flex-1">
          <input
            type="text"
            placeholder="Search products..."
            className="flex-1 px-4 py-2 text-black rounded-l"
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch(e)}
          />
          <button
            onClick={handleSearch}
            className="bg-yellow-400 px-4 py-2 rounded-r text-black font-bold hover:bg-yellow-500"
          >
            🔍
          </button>
        </div>

        {/* Right links */}
        <div className="flex items-center gap-4 ml-4">
          {user ? (
            <>
              <span className="text-sm">Hello, {user.name}</span>
              <button
                onClick={() => dispatch(logout())}
                className="text-sm hover:text-yellow-400"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="text-sm hover:text-yellow-400">
              Sign In
            </Link>
          )}

          <Link to="/cart" className="relative">
            🛒
            {items.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {items.length}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Categories bar */}
      <div className="flex gap-6 px-6 py-2 text-sm">
        <Link to="/products"                    className="hover:text-yellow-400">All Products</Link>
        <Link to="/products?category=1"         className="hover:text-yellow-400">Electronics</Link>
        <Link to="/products?category=2"         className="hover:text-yellow-400">Fashion</Link>
        <Link to="/products?category=3"         className="hover:text-yellow-400">Home & Kitchen</Link>
        <Link to="/products?category=4"         className="hover:text-yellow-400">Books</Link>
      </div>
    </nav>
  );
}