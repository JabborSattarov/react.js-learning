export interface Client {
   id: string; // Assuming ID is returned
   user_firstname: string;
   user_lastname: string;
   user_email: string;
   user_phone: string;
   role: 'user' | 'admin' | 'manager';
   user_created_at?: string;
}

export interface CreateClientDto {
   user_firstname: string;
   user_lastname: string;
   user_email: string;
   user_phone: string;
   role: 'user' | 'admin' | 'manager';
}

export interface ClientResponse {
   message?: string;
   // Adjust based on actual backend response structure
   data?: Client[];
}
