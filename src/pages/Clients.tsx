import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Plus, Trash2, Search, Mail, Phone } from 'lucide-react';
import { clientApi } from '../api/client';
import type { Client, CreateClientDto } from '../types/client';
import { Modal } from '../components/Modal';
import clsx from 'clsx';

export const Clients: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<CreateClientDto>();


  useEffect(() => {
    clientApi.getAll().then(data => setClients(data))
  }, []);

  const onSubmit = async (data: CreateClientDto) => {
    try {
      await clientApi.create(data);
      reset();
      setIsModalOpen(false);
    } catch (error) {
      console.error('Failed to create client', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this client?')) {
      try {
        await clientApi.delete(id);
      } catch (error) {
        console.error('Failed to delete client', error);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Clients</h2>
          <p className="text-slate-500 mt-1">Manage your customer base</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm active:scale-95"
        >
          <Plus className="w-5 h-5" />
          <span>Add Client</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center space-x-3">
          {/* <Search className="w-5 h-5 text-slate-400" /> */}
          {/* <input
            type="text"
            placeholder="Search clients..."
            className="flex-1 bg-transparent focus:outline-none text-slate-600 placeholder-slate-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          /> */}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
                {clients.map((client) => (
                    <tr key={client.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm">
                                    {client.user_firstname?.[0]}{client.user_lastname?.[0]}
                                </div>
                                <div>
                                    <p className="font-medium text-slate-800">{client.user_firstname} {client.user_lastname}</p>
                                    <p className="text-xs text-slate-400">Created recently</p>
                                </div>
                            </div>
                        </td>
                        <td className="px-6 py-4">
                            <div className="flex flex-col space-y-1">
                                <div className="flex items-center text-sm text-slate-600">
                                    <Mail className="w-3 h-3 mr-2 text-slate-400" />
                                    {client.user_email}
                                </div>
                                <div className="flex items-center text-sm text-slate-600">
                                    <Phone className="w-3 h-3 mr-2 text-slate-400" />
                                    {client.user_phone}
                                </div>
                            </div>
                        </td>
                        <td className="px-6 py-4">
                            <span className={clsx(
                                'px-2 py-1 rounded-full text-xs font-semibold',
                                client.role === 'admin' ? 'bg-purple-100 text-purple-600' :
                                client.role === 'manager' ? 'bg-blue-100 text-blue-600' :
                                'bg-green-100 text-green-600'
                            )}>
                                {client.role.toUpperCase()}
                            </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                            <button
                                onClick={() => handleDelete(client.id)}
                                className="text-red-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Client">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
              <input
                {...register('user_firstname', { required: 'Required' })}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
              {errors.user_firstname && <span className="text-red-500 text-xs">{errors.user_firstname.message}</span>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
              <input
                {...register('user_lastname', { required: 'Required' })}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input
              type="email"
              {...register('user_email', { required: 'Required' })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
            <input
              {...register('user_phone', { required: 'Required' })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
            <select
              {...register('role')}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              defaultValue="user"
            >
              <option value="user">User</option>
              <option value="manager">Manager</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors"
            >
              {isSubmitting ? 'Creating...' : 'Create Client'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
