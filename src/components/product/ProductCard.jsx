import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/cartSlice';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col">
      {/* Image */}
      <Link to={`/products/${product.slug}`}>
        <img
          src={product.primary_image?.image_url || 'https://via.placeholder.com/300'}
          alt={product.name}
          className="w-full h-48 object-contain mb-3"
        />
      </Link>

      {/* Name */}
      <Link to={`/products/${product.slug}`}>
        <h3 className="font-medium text-sm hover:text-blue-600 line-clamp-2 mb-1">
          {product.name}
        </h3>
      </Link>

      {/* Rating */}
      <div className="text-yellow-400 text-sm mb-1">
        {'★'.repeat(Math.round(product.rating))}
        {'☆'.repeat(5 - Math.round(product.rating))}
        <span className="text-gray-500 ml-1">({product.rating})</span>
      </div>

      {/* Price */}
      <div className="mt-auto">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-lg font-bold text-red-600">
            ${product.sale_price || product.price}
          </span>
          {product.sale_price && (
            <span className="text-gray-400 line-through text-sm">
              ${product.price}
            </span>
          )}
        </div>

        <button
          onClick={() => dispatch(addToCart(product))}
          className="w-full bg-yellow-400 hover:bg-yellow-500 text-black text-sm font-semibold py-2 rounded"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}