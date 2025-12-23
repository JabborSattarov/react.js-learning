export interface LoginRequest {
   user_login: string;
   user_password: string;
}

export interface LoginResponse {
   message: string;
   status: number;
   access_token: string;
   refresh_token?: string;
   hash: string;
   id:string
}
export interface TokensInterface {
   access_token: string,
   refresh_token: string
   hash: string,
   id?: string
}