import api from './api';

export const getCart      = ()         => api.get('/cart');
export const addToCart    = (data)     => api.post('/cart', data);
export const updateCart   = (id, data) => api.put(`/cart/${id}`, data);
export const removeFromCart = (id)     => api.delete(`/cart/${id}`);
export const clearCart    = ()         => api.delete('/cart');
export const placeOrder   = (data)     => api.post('/orders', data);