import api from './axios';
import type { CreateClientDto, Client } from '../types/client';
import { storage } from '../utils/storage';

export const clientApi = {
   getAll: async (): Promise<Client[]> => {
      return await api.get('/client/get/all', {
         headers: {
            a_token: storage.getAccessToken(),
            hash: storage.getHash(),
         }
      });
   },

   create: async (data: CreateClientDto): Promise<any> => {
      return await api.post('/client/create', data);
   },

   delete: async (id: string): Promise<any> => {
      return await api.delete(`/client/delete/${id}`);

   },

   getOne: async (id: string): Promise<Client> => {
      const access_token = storage.getAccessToken();
      const hash = storage.getHash();

      const response = await api.get(`/client/get/${id}`, {
         headers: {
            'a_token': `${access_token}`,
            'hash': `${hash}`,
         }
      });
      return response.data;
   }
};
