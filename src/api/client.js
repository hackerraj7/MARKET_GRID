import axios from 'axios';

export const GATEWAY_URL = 'http://localhost:8080';

const apiClient = axios.create({
  baseURL: GATEWAY_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to inject JWT Bearer token into outgoing requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('marketgrid_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

// Endpoints mapped to Spring Boot Gateway routes
export const authApi = {
  login: (credentials) => apiClient.post('/users/login', credentials),
  signup: (userData) => apiClient.post('/users/signup', userData),
  getUserByEmail: (email) => apiClient.get(`/users/by-email?email=${encodeURIComponent(email)}`),
};

export const productApi = {
  getAll: () => apiClient.get('/products'),
  getById: (id) => apiClient.get(`/products/${id}`),
  create: (product) => apiClient.post('/products', product),
  update: (id, product) => apiClient.put(`/products/${id}`, product),
  delete: (id) => apiClient.delete(`/products/${id}`),
  updateStock: (id, quantity) => apiClient.put(`/products/${id}/stock`, { quantity }),
  getByVendor: (vendorId) => apiClient.get(`/products/vendor/${vendorId}`),
};

export const vendorApi = {
  getAll: () => apiClient.get('/vendors'),
  getById: (id) => apiClient.get(`/vendors/${id}`),
  getByEmail: (email) => apiClient.get(`/vendors/by-email?email=${encodeURIComponent(email)}`),
  create: (vendor) => apiClient.post('/vendors', vendor),
  delete: (id) => apiClient.delete(`/vendors/${id}`),
};

export const orderApi = {
  create: (order) => apiClient.post('/orders', order), // { productId, quantity }
  getById: (id) => apiClient.get(`/orders/${id}`),
  getMyOrders: () => apiClient.get('/orders'),
};

export default apiClient;
