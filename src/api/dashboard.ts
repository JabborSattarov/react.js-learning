import { storage } from "../utils/storage";
import api from "./axios";

export async function getAllClientsLenght() {
   return await api.get('/client/get/all', {
      headers: {
         a_token: storage.getAccessToken(),
         hash: storage.getHash(),
      }
   })
}
export async function getAllCategoriesLenght() {
   return await api.get('/category/all', {
      headers: {
         a_token: storage.getAccessToken(),
         hash: storage.getHash(),
      }
   })
      
}