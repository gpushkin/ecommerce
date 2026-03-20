import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import { getProducts, getCategories } from '../services/productService';

export default function Home() {
  const [featured,   setFeatured]   = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading,    setLoading]    = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [prodRes, catRes] = await Promise.all([
        getProducts({ featured: true }),
        getCategories()
      ]);
      setFeatured(prodRes.data.data || []);
      setCategories(catRes.data || []);
      setLoading(false);
    };
    fetchData();
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* ── HERO BANNER ── */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-700 text-white py-16 px-8 text-center">
        <h1 className="text-4xl font-bold mb-4">
          Welcome to <span className="text-yellow-400">ShopNow</span>
        </h1>
        <p className="text-gray-300 text-lg mb-8">
          Discover amazing products at unbeatable prices
        </p>
        <Link
          to="/products"
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-3 rounded-full text-lg"
        >
          Shop Now →
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* ── CATEGORIES ── */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {categories.map(cat => (
              <Link
                key={cat.id}
                to={`/products?category=${cat.id}`}
                className="bg-white rounded-lg shadow p-4 text-center hover:shadow-md transition hover:-translate-y-1"
              >
                <div className="text-3xl mb-2">
                  {cat.name === 'Electronics'   ? '📱' :
                   cat.name === 'Fashion'        ? '👗' :
                   cat.name === 'Home & Kitchen' ? '🏠' :
                   cat.name === 'Books'          ? '📚' :
                   cat.name === 'Sports'         ? '⚽' : '🛍️'}
                </div>
                <p className="text-sm font-medium">{cat.name}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {cat.products_count} items
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* ── PROMO BANNERS ── */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="bg-blue-600 text-white rounded-lg p-6 col-span-1 md:col-span-2">
            <p className="text-sm font-medium opacity-80">Limited Time Offer</p>
            <h3 className="text-2xl font-bold mt-1">Up to 50% Off</h3>
            <p className="text-sm opacity-80 mt-1 mb-4">On Electronics & Gadgets</p>
            <Link
              to="/products?category=1"
              className="bg-white text-blue-600 font-semibold px-4 py-2 rounded text-sm"
            >
              Shop Electronics
            </Link>
          </div>
          <div className="bg-green-600 text-white rounded-lg p-6">
            <p className="text-sm font-medium opacity-80">New Arrivals</p>
            <h3 className="text-2xl font-bold mt-1">Fresh Fashion</h3>
            <p className="text-sm opacity-80 mt-1 mb-4">Latest trends</p>
            <Link
              to="/products?category=2"
              className="bg-white text-green-600 font-semibold px-4 py-2 rounded text-sm"
            >
              Shop Fashion
            </Link>
          </div>
        </section>

        {/* ── FEATURED PRODUCTS ── */}
        <section className="mb-10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Featured Products</h2>
            <Link to="/products" className="text-blue-600 hover:underline text-sm">
              View All →
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg shadow p-4 animate-pulse">
                  <div className="bg-gray-200 h-48 rounded mb-3" />
                  <div className="bg-gray-200 h-4 rounded mb-2" />
                  <div className="bg-gray-200 h-4 rounded w-2/3" />
                </div>
              ))}
            </div>
          ) : featured.length === 0 ? (
            <div className="text-center py-10 text-gray-500">
              No featured products yet
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {featured.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>

        {/* ── WHY SHOP WITH US ── */}
        <section className="bg-white rounded-lg shadow p-6 mb-10">
          <h2 className="text-xl font-bold text-center mb-6">Why Shop With Us?</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: '🚚', title: 'Free Delivery',   desc: 'On orders above ₹499'   },
              { icon: '↩️', title: 'Easy Returns',    desc: '30 day return policy'    },
              { icon: '🔒', title: 'Secure Payments', desc: '100% secure checkout'    },
              { icon: '💬', title: '24/7 Support',    desc: 'Always here to help'     },
            ].map(item => (
              <div key={item.title}>
                <div className="text-4xl mb-2">{item.icon}</div>
                <h3 className="font-semibold text-sm">{item.title}</h3>
                <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── ALL PRODUCTS ── */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">All Products</h2>
            <Link to="/products" className="text-blue-600 hover:underline text-sm">
              View All →
            </Link>
          </div>
          {loading ? (
            <div className="text-center py-10">Loading...</div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {featured.slice(0, 8).map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>

      </div>

      {/* ── FOOTER ── */}
      <footer className="bg-gray-900 text-gray-400 mt-10 py-10 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-3">🛒 ShopNow</h3>
            <p className="text-sm">Your one stop shop for everything you need.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/"         className="hover:text-white">Home</Link></li>
              <li><Link to="/products" className="hover:text-white">Products</Link></li>
              <li><Link to="/orders"   className="hover:text-white">My Orders</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Categories</h4>
            <ul className="space-y-2 text-sm">
              {categories.slice(0, 4).map(cat => (
                <li key={cat.id}>
                  <Link
                    to={`/products?category=${cat.id}`}
                    className="hover:text-white"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>📧 support@shopnow.com</li>
              <li>📞 +91 98765 43210</li>
              <li>📍 Mumbai, India</li>
            </ul>
          </div>
        </div>
        <div className="text-center text-sm mt-8 border-t border-gray-700 pt-6">
          © 2026 ShopNow. All rights reserved.
        </div>
      </footer>
    </div>
  );
}