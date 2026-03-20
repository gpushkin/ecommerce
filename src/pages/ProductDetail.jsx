import { useEffect, useState }  from 'react';
import { useParams, Link }      from 'react-router-dom';
import { useDispatch }          from 'react-redux';
import { addToCart }            from '../store/cartSlice';
import { getProduct }           from '../services/productService';

export default function ProductDetail() {
  const { slug }              = useParams();
  const dispatch              = useDispatch();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty,     setQty]     = useState(1);
  const [added,   setAdded]   = useState(false);

  useEffect(() => {
    getProduct(slug).then(res => {
      setProduct(res.data);
      setLoading(false);
    });
  }, [slug]);

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, qty }));
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-pulse">
      <div className="flex gap-8">
        <div className="bg-gray-200 w-96 h-96 rounded" />
        <div className="flex-1 space-y-4">
          <div className="bg-gray-200 h-8 rounded w-3/4" />
          <div className="bg-gray-200 h-6 rounded w-1/4" />
          <div className="bg-gray-200 h-32 rounded" />
        </div>
      </div>
    </div>
  );

  if (!product) return (
    <div className="text-center py-20">Product not found</div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">

      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 mb-6">
        <Link to="/"         className="hover:underline">Home</Link> &gt;
        <Link to="/products" className="hover:underline mx-1">Products</Link> &gt;
        <span className="text-gray-800 ml-1">{product.name}</span>
      </div>

      <div className="flex flex-col md:flex-row gap-8">

        {/* Product Image */}
        <div className="md:w-1/2">
          <div className="bg-white rounded-lg shadow p-6">
            <img
              src={product.primary_image?.image_url || 'https://via.placeholder.com/400'}
              alt={product.name}
              className="w-full h-96 object-contain"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="md:w-1/2">
          <h1 className="text-2xl font-bold mb-2">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-yellow-400">
              {'★'.repeat(Math.round(product.rating))}
              {'☆'.repeat(5 - Math.round(product.rating))}
            </span>
            <span className="text-gray-500 text-sm">({product.rating})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl font-bold text-red-600">
              ₹{product.sale_price || product.price}
            </span>
            {product.sale_price && (
              <>
                <span className="text-gray-400 line-through text-lg">
                  ₹{product.price}
                </span>
                <span className="bg-red-100 text-red-600 text-sm px-2 py-1 rounded">
                  {Math.round((1 - product.sale_price / product.price) * 100)}% OFF
                </span>
              </>
            )}
          </div>

          {/* Stock */}
          <div className="mb-4">
            {product.stock > 0 ? (
              <span className="text-green-600 font-medium">
                ✅ In Stock ({product.stock} available)
              </span>
            ) : (
              <span className="text-red-600 font-medium">❌ Out of Stock</span>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Brand & Category */}
          <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
            <div>
              <span className="text-gray-500">Brand:</span>
              <span className="font-medium ml-2">{product.brand || 'N/A'}</span>
            </div>
            <div>
              <span className="text-gray-500">Category:</span>
              <span className="font-medium ml-2">{product.category?.name}</span>
            </div>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm font-medium">Quantity:</span>
            <div className="flex items-center border rounded">
              <button
                onClick={() => setQty(q => Math.max(1, q - 1))}
                className="px-3 py-1 hover:bg-gray-100 text-lg"
              >-</button>
              <span className="px-4 py-1 border-x">{qty}</span>
              <button
                onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                className="px-3 py-1 hover:bg-gray-100 text-lg"
              >+</button>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`flex-1 font-semibold py-3 rounded transition
                ${added
                  ? 'bg-green-500 text-white'
                  : 'bg-yellow-400 hover:bg-yellow-500 text-black'}`}
            >
              {added ? '✅ Added to Cart!' : '🛒 Add to Cart'}
            </button>
            <Link
              to="/cart"
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded text-center"
            >
              Buy Now
            </Link>
          </div>

          {/* Delivery Info */}
          <div className="mt-6 bg-gray-50 rounded p-4 text-sm space-y-2">
            <p>🚚 <strong>Free delivery</strong> on orders above ₹499</p>
            <p>↩️ <strong>30 day</strong> easy return policy</p>
            <p>🔒 <strong>Secure</strong> payment guaranteed</p>
          </div>
        </div>
      </div>
    </div>
  );
}