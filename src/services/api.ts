import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Category {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive';
}

export interface Product {
  id: string;
  code: string;
  name: string;
  category: string;
  price: number;
  image: string;
  status: 'active' | 'inactive';
}

export interface ApiResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface QueryParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}

export const categoriesApi = {
  getAll: (params?: QueryParams): Promise<ApiResponse<Category>> =>
    apiClient.get('/categories', { params }).then(res => res.data),
  
  create: (data: Omit<Category, 'id'>): Promise<Category> =>
    apiClient.post('/categories', data).then(res => res.data),
  
  update: (id: string, data: Omit<Category, 'id'>): Promise<Category> =>
    apiClient.put(`/categories/${id}`, data).then(res => res.data),
  
  delete: (id: string): Promise<void> =>
    apiClient.delete(`/categories/${id}`).then(() => {}),
};

export const productsApi = {
  getAll: (params?: QueryParams): Promise<ApiResponse<Product>> =>
    apiClient.get('/products', { params }).then(res => res.data),
  
  create: (data: Omit<Product, 'id'>): Promise<Product> =>
    apiClient.post('/products', data).then(res => res.data),
  
  update: (id: string, data: Omit<Product, 'id'>): Promise<Product> =>
    apiClient.put(`/products/${id}`, data).then(res => res.data),
  
  delete: (id: string): Promise<void> =>
    apiClient.delete(`/products/${id}`).then(() => {}),
};

export default apiClient;