
import api from "./axios";
import { storage } from "../utils/storage";
// import { refreshToken } from "./refresh";

export async function getAdminsData () {
   const response = await api.get(`/client/get/${storage.getId()}`, {
      headers: {
         a_token: storage.getAccessToken(),
         hash: storage.getHash(),
      }
   })
   // if (response.status == 401) {
   //    refreshToken()
   //    // return getAdminsData()
   // }
   return response.data.data
}