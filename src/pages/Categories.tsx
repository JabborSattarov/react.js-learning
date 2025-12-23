import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Plus, Trash2, Folder, Layers } from 'lucide-react';
import { categoryApi } from '../api/category';
import type { Category, CreateCategoryDto, CreateSubCategoryDto } from '../types/category';
import { Modal } from '../components/Modal';

export const Categories: React.FC = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
    const [isSubCategoryModalOpen, setIsSubCategoryModalOpen] = useState(false);
    const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

    // Form for Category
    const { register: registerCat, handleSubmit: handleSubmitCat, reset: resetCat } = useForm<CreateCategoryDto>();
    // Form for SubCategory
    const { register: registerSub, handleSubmit: handleSubmitSub, reset: resetSub } = useForm<CreateSubCategoryDto>();

    const fetchCategories = async () => {
        try {
            const data = await categoryApi.getAll();
             // Adjust based on response. Might need to be data.data
            setCategories(Array.isArray(data) ? data : (data as any).data || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const onCategorySubmit = async (data: CreateCategoryDto) => {
        try {
            await categoryApi.create(data);
            resetCat();
            setIsCategoryModalOpen(false);
            fetchCategories();
        } catch (e) {
            console.error(e);
        }
    };

    const onDeleteCategory = async (id: string) => {
        if(confirm("Are you sure?")) {
            try {
                await categoryApi.delete(id);
                fetchCategories();
            } catch (e) {
               console.error(e);
            }
        }
    };

    const  openSubModal = (catId: string) => {
        setSelectedCategoryId(catId);
        setIsSubCategoryModalOpen(true);
    };

    const onSubCategorySubmit = async (data: CreateSubCategoryDto) => {
        if (!selectedCategoryId) return;
        try {
            await categoryApi.createSubCategory(selectedCategoryId, data);
            resetSub();
            setIsSubCategoryModalOpen(false);
            fetchCategories(); // Hopefully backend returns updated structure or we need to refresh
        } catch (e) {
             console.error(e);
        }
    };

    return (
        <div className="space-y-6">
             <div className="flex items-center justify-between">
                <div>
                <h2 className="text-2xl font-bold text-slate-800">Categories</h2>
                <p className="text-slate-500 mt-1">Organize your items</p>
                </div>
                <button
                onClick={() => setIsCategoryModalOpen(true)}
                className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
                >
                <Plus className="w-5 h-5" />
                <span>Add Category</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? <p>Loading...</p> : categories.map(cat => (
                    <div key={cat.id} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                                    <Folder className="w-6 h-6" />
                                </div>
                                <h3 className="font-bold text-slate-800 text-lg">{cat.category_name}</h3>
                            </div>
                           <button onClick={() => onDeleteCategory(cat.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                               <Trash2 className="w-4 h-4" />
                           </button>
                        </div>
                        
                        <div className="space-y-2">
                             {/* Assuming subcategories might be here, if not we just show add button */}
                             {cat.subcategories && cat.subcategories.length > 0 ? (
                                 cat.subcategories.map(sub => (
                                     <div key={sub.id} className="flex items-center text-sm text-slate-600 pl-2 border-l-2 border-slate-200">
                                         <Layers className="w-3 h-3 mr-2 text-slate-400" />
                                         {sub.subcategory_name}
                                     </div>
                                 ))
                             ) : (
                                 <p className="text-sm text-slate-400 italic">No subcategories</p>
                             )}
                        </div>

                         <button 
                            onClick={() => openSubModal(cat.id)}
                            className="mt-4 w-full py-2 border border-dashed border-slate-300 rounded-lg text-sm text-slate-500 hover:bg-slate-50 hover:text-indigo-600 hover:border-indigo-300 transition-all flex items-center justify-center"
                        >
                            <Plus className="w-4 h-4 mr-1" /> Add Subcategory
                        </button>
                    </div>
                ))}
            </div>

            {/* Category Modal */}
            <Modal isOpen={isCategoryModalOpen} onClose={() => setIsCategoryModalOpen(false)} title="New Category">
                 <form onSubmit={handleSubmitCat(onCategorySubmit)} className="space-y-4">
                     <div>
                         <label className="block text-sm font-medium text-slate-700">Category Name</label>
                         <input {...registerCat('category_name', {required: true})} className="w-full border border-slate-300 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                     </div>
                     <button className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">Create</button>
                 </form>
            </Modal>

            {/* SubCategory Modal */}
             <Modal isOpen={isSubCategoryModalOpen} onClose={() => setIsSubCategoryModalOpen(false)} title="New Subcategory">
                 <form onSubmit={handleSubmitSub(onSubCategorySubmit)} className="space-y-4">
                     <div>
                         <label className="block text-sm font-medium text-slate-700">Subcategory Name</label>
                         <input {...registerSub('subcategory_name', {required: true})} className="w-full border border-slate-300 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                     </div>
                     <button className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">Create</button>
                 </form>
            </Modal>
        </div>
    );
};
