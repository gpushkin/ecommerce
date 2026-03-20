import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import { getProducts, getCategories } from '../services/productService';

export default function ProductList() {
  const [products,   setProducts]   = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [searchParams]              = useSearchParams();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const params = {
        search:   searchParams.get('search')   || '',
        category: searchParams.get('category') || '',
        sort:     searchParams.get('sort')     || '',
      };
      const [prodRes, catRes] = await Promise.all([
        getProducts(params),
        getCategories()
      ]);
      setProducts(prodRes.data.data);
      setCategories(catRes.data);
      setLoading(false);
    };
    fetchData();
  }, [searchParams]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 flex gap-6">
      {/* Sidebar Filters */}
      <aside className="w-56 shrink-0">
        <h3 className="font-bold text-lg mb-3">Categories</h3>
        <ul className="space-y-2">
          {categories.map(cat => (
            <li key={cat.id}>
                <a
                  href={`/products?category=${cat.id}`}
                  className="text-blue-600 hover:underline text-sm"
                >
                  {cat.name} ({cat.products_count})
                </a>
            </li>
          ))}
        </ul>

        <h3 className="font-bold text-lg mt-6 mb-3">Sort By</h3>
        <ul className="space-y-2 text-sm">
          {[
            { label: 'Price: Low to High', value: 'price_asc'  },
            { label: 'Price: High to Low', value: 'price_desc' },
            { label: 'Top Rated',          value: 'rating'     },
          ].map(opt => (
            <li key={opt.value}>
              <a href={`/products?sort=${opt.value}`} className="text-blue-600 hover:underline">
                {opt.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>

      {/* Products Grid */}
      <main className="flex-1">
        {loading ? (
          <div className="text-center py-20 text-gray-500">Loading products...</div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 text-gray-500">No products found</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}