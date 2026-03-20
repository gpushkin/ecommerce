import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar        from './components/common/Navbar';
import AdminRoute    from './components/common/AdminRoute';
import Home          from './pages/Home';
import Login         from './pages/Login';
import Register      from './pages/Register';
import ProductList   from './pages/ProductList';
import Cart          from './pages/Cart';
import Checkout      from './pages/Checkout';
import Orders        from './pages/Orders';
import Dashboard     from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminOrders   from './pages/admin/AdminOrders';
import ProductDetail from './pages/ProductDetail';


function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={
          <><Navbar /><Home /></>
        }/>
        <Route path="/login" element={
          <><Navbar /><Login /></>
        }/>
        <Route path="/register" element={
          <><Navbar /><Register /></>
        }/>
        <Route path="/products" element={
          <><Navbar /><ProductList /></>
        }/>
        <Route path="/cart" element={
          <><Navbar /><Cart /></>
        }/>
        <Route path="/checkout" element={
          <><Navbar /><Checkout /></>
        }/>
        <Route path="/orders" element={
          <><Navbar /><Orders /></>
        }/>

        {/* Admin Routes */}
        <Route path="/admin" element={
          <AdminRoute><Dashboard /></AdminRoute>
        }/>
        <Route path="/admin/products" element={
          <AdminRoute><AdminProducts /></AdminRoute>
        }/>
        <Route path="/admin/orders" element={
          <AdminRoute><AdminOrders /></AdminRoute>
        }/>
        <Route path="/products/:slug" element={
  <><Navbar /><ProductDetail /></>
  }/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;