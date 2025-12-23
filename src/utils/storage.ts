export const storage = {
   getAccessToken: () => localStorage.getItem('access_token'),
   getRefreshToken: () => localStorage.getItem('refresh_token'),
   getHash: () => localStorage.getItem('hash'),
   getId: () => localStorage.getItem('id'),
   setAccessToken: (accessToken: string) => localStorage.setItem('access_token', accessToken),
   setRefreshToken: (refreshToken: string) => localStorage.setItem('refresh_token', refreshToken),
   setHash: (hash: string) => localStorage.setItem('hash', hash),
   setId: (id: string) => localStorage.setItem('id', id),
   removeAccessToken: () => localStorage.removeItem('access_token'),
   removeRefreshToken: () => localStorage.removeItem('refresh_token'),
   removeHash: () => localStorage.removeItem('hash'),
   removeId: () => localStorage.removeItem('id'),
};
