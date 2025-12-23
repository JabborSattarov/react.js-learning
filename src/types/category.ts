export interface Category {
   id: string;
   category_name: string;
   subcategories?: SubCategory[]; // Assuming backend returns them populated or separate
}

export interface SubCategory {
   id: string;
   subcategory_name: string;
   category_id?: string;
}

export interface CreateCategoryDto {
   category_name: string;
}

export interface CreateSubCategoryDto {
   subcategory_name: string;
}
