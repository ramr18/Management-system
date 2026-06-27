import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (data: { email: string; password: string }) => api.post('/auth/login', data),
  register: (data: { email: string; password: string; name: string }) => api.post('/auth/register', data),
  getProfile: () => api.get('/auth/profile'),
};

export const productAPI = {
  getProducts: () => api.get('/products'),
  getProduct: (id: number) => api.get(`/products/${id}`),
  createProduct: (data: { name: string; sku: string; description?: string; price: number; stock: number }) => api.post('/products', data),
  updateProduct: (id: number, data: any) => api.put(`/products/${id}`, data),
  deleteProduct: (id: number) => api.delete(`/products/${id}`),
};

export const stockAPI = {
  addStock: (data: { productId: number; quantity: number; note?: string }) => api.post('/stock/add', data),
  adjustStock: (data: { productId: number; quantity: number; note?: string }) => api.post('/stock/adjust', data),
  getStockHistory: (productId?: number) => api.get('/stock/history', { params: { productId } }),
};

export const orderAPI = {
  getOrders: () => api.get('/orders'),
  getOrder: (id: number) => api.get(`/orders/${id}`),
  createOrder: (data: { items: { productId: number; quantity: number }[] }) => api.post('/orders', data),
  cancelOrder: (id: number) => api.post(`/orders/${id}/cancel`),
  updateOrderStatus: (id: number, status: string) => api.patch(`/orders/${id}/status`, { status }),
};

export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
};