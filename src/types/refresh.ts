export interface RefreshTokenPayload {
   refresh_token: string;
   hash: string;
}
export interface RefreshTokenResponse {
   access_token: string;
   refresh_token: string;
   hash: string;
}