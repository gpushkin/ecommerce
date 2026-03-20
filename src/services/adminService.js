import api from './api';

// Dashboard
export const getDashboard     = ()         => api.get('/admin/dashboard');

// Products
export const getAdminProducts = ()         => api.get('/admin/products');
export const createProduct    = (data)     => api.post('/admin/products', data);
export const updateProduct    = (id, data) => api.put(`/admin/products/${id}`, data);
export const deleteProduct    = (id)       => api.delete(`/admin/products/${id}`);

// Orders
export const getAdminOrders   = ()         => api.get('/admin/orders');
export const updateOrderStatus= (id, data) => api.put(`/admin/orders/${id}`, data);

// Users
export const getAdminUsers    = ()         => api.get('/admin/users');
export const deleteUser       = (id)       => api.delete(`/admin/users/${id}`);