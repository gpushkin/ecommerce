import api from './api';

export const getProducts  = (params) => api.get('/products', { params });
export const getProduct   = (slug)   => api.get(`/products/${slug}`);
export const getFeatured  = ()       => api.get('/products/featured');
export const getCategories= ()       => api.get('/categories');