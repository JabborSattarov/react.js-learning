import api from './axios';
import type { Category, CreateCategoryDto, CreateSubCategoryDto } from '../types/category';

export const categoryApi = {
   getAll: async (): Promise<Category[]> => {
      const response = await api.get('/category/all'); // backend path was /category/all
      return response.data;
   },

   create: async (data: CreateCategoryDto): Promise<any> => {
      const response = await api.post('/category/create', data);
      return response.data;
   },

   delete: async (id: string): Promise<any> => {
      const response = await api.delete(`/category/delete/${id}`);
      return response.data;
   },

   // Subcategories
   createSubCategory: async (categoryId: string, data: CreateSubCategoryDto): Promise<any> => {
      // Backend: @Post("create/:id") in SubCategoryController ("sub_category")
      const response = await api.post(`/sub_category/create/${categoryId}`, data);
      return response.data;
   }
};
