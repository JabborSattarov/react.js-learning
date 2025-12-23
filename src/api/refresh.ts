// import type { RefreshTokenResponse } from "../types/refresh"
import api from "./axios"
import { storage } from "../utils/storage"

export function refreshToken() {
   const access_token = storage.getAccessToken()
   const refresh_token = storage.getRefreshToken()
   const hash = storage.getHash()
   // const refreshed = {};
   console.log(refresh_token);
   console.log(hash);
   
   api.post("/refresh", {
      headers: {
         "Content-Type": "application/RefreshTokenResponsejson",
         "a_token": `${access_token}`,
         "hash": `${hash}`,
      }
   }).then(res => {
      console.log("response in refresh", res);
      if (res.status === 201) {
         storage.setAccessToken(res.data.access_token)
         storage.setHash(res.data.hash)
         return res.data
      }  
   }
   )
   .catch(err=> err)
}