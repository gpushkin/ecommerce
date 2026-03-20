import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-10">

      {/* Back to top */}
      <div
        className="bg-gray-700 text-center py-3 cursor-pointer hover:bg-gray-600"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        Back to top
      </div>

      {/* Links */}
      <div className="grid grid-cols-4 gap-8 px-10 py-8 text-sm">
        <div>
          <h4 className="font-bold mb-3 text-white">Get to Know Us</h4>
          <ul className="space-y-2 text-gray-400">
            <li><Link to="/" className="hover:text-white">About Us</Link></li>
            <li><Link to="/" className="hover:text-white">Careers</Link></li>
            <li><Link to="/" className="hover:text-white">Press Releases</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-3 text-white">Make Money With Us</h4>
          <ul className="space-y-2 text-gray-400">
            <li><Link to="/" className="hover:text-white">Sell Products</Link></li>
            <li><Link to="/" className="hover:text-white">Become Affiliate</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-3 text-white">Let Us Help You</h4>
          <ul className="space-y-2 text-gray-400">
            <li><Link to="/" className="hover:text-white">Your Account</Link></li>
            <li><Link to="/" className="hover:text-white">Your Orders</Link></li>
            <li><Link to="/" className="hover:text-white">Returns</Link></li>
            <li><Link to="/" className="hover:text-white">Help</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-3 text-white">Connect With Us</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#" className="hover:text-white">Facebook</a></li>
            <li><a href="#" className="hover:text-white">Twitter</a></li>
            <li><a href="#" className="hover:text-white">Instagram</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 text-center py-4 text-gray-400 text-sm">
        © 2026 ShopZone. All rights reserved.
      </div>

    </footer>
  );
}