import axios from 'axios';
import { storage } from '../utils/storage';
import { refreshToken } from './refresh';

const api = axios.create({
   baseURL: 'http://localhost:9000', // Default, can be changed later
   headers: {
      'Content-Type': 'application/json',
   },
});

api.interceptors.request.use(
   (config) => {
      const access_token = storage.getAccessToken();
      const refresh_token = storage.getRefreshToken();
      const hash = storage.getHash();
      if (access_token && refresh_token && hash) {
         config.headers.a_token = `${access_token}`;
         config.headers.r_token = `${refresh_token}`;
         config.headers.hash = `${hash}`;
      }
      return config;
   },
   (error) => {
      return Promise.reject(error);
   }
);

api.interceptors.response.use(
   (response) => response,
   (error) => {
      if (error.response?.status === 401) {
         refreshToken()
      }
      return Promise.reject(error);
   }
);

export default api;
