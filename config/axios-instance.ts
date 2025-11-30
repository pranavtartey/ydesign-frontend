import { getAuthToken } from '@/store/local-storage/local-storage';
import axios from 'axios';

const baseURL = process.env.NEXT_PUBLIC_API_URL;

export const api = axios.create({ baseURL, timeout: 30000 });
export const publicApi = axios.create({ baseURL, timeout: 30000 });

api.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
