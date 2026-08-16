// frontend/src/services/api.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/products';

// Create a reusable Axios instance pointed at our backend
const api = axios.create({
  baseURL: API_BASE_URL,
});

export const getProducts = () => api.get('/');
export const getProductById = (id) => api.get(`/${id}`);
export const createProduct = (productData) => api.post('/', productData);
export const updateProduct = (id, productData) => api.put(`/${id}`, productData);
export const deleteProduct = (id) => api.delete(`/${id}`);

export default api;