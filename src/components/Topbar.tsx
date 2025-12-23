import React, { useEffect, useState } from 'react';
import { storage } from '../utils/storage';
import type { Client } from '../types/client';
import { getAdminsData } from '../api/toolbar';

export const Topbar: React.FC = () => {
  const [user, setUser] = useState<Client | null>();
  const id = storage.getId()
  console.log("id", id);

  useEffect(() => {
    getAdminsData().then(res => {
      setUser(res)
    }).catch(err => {
      console.log(err);
    })
  }, [])
  
  return (
    <div className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm">
      <h1 className="text-xl font-semibold text-slate-800">Overview</h1>
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold border-2 border-indigo-200">
            {user?.user_firstname?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div>
            <p className="text-sm font-medium text-slate-900">
              {user ? `${user.user_firstname} ${user.user_lastname}` : 'Loading...'}
            </p>
            <p className="text-xs text-slate-500">
              {user?.user_email || ''}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
