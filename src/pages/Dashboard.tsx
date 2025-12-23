import React, { useEffect, useState } from 'react';
import { Users, FolderTree, Package, TrendingUp } from 'lucide-react';
import { getAllCategoriesLenght, getAllClientsLenght } from '../api/dashboard';


const StatCard: React.FC<{ title: string; value: string; icon: React.ElementType; color: string }> = ({
  title,
  value,
  icon: Icon,
  color,
}) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
    </div>
    <div className="mt-4 flex items-center text-sm text-green-600">
      <TrendingUp className="w-4 h-4 mr-1" />
      <span className="font-medium">+2.5%</span>
      <span className="text-slate-400 ml-1">from last month</span>
    </div>
  </div>
);

export const Dashboard: React.FC = () => {


  const [clients, setClients] = useState<number>(0);
  const [categories, setCategories] = useState<number>(0);
  useEffect(() => {
    getAllClientsLenght().then(data => setClients(data.data.data.length))
    getAllCategoriesLenght().then(data => setCategories(data.data.data.length))
  }, [])
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Dashboard Overview</h2>
        <p className="text-slate-500 mt-1">Welcome back, here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Clients" value={`${clients}`} icon={Users} color="bg-blue-500" />
        <StatCard title="Categories" value={`${categories}`} icon={FolderTree} color="bg-purple-500" />
        <StatCard title="Total Items" value="8,540" icon={Package} color="bg-emerald-500" />
      </div>

      {/* Placeholder for recent activity or charts */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Recent Activity</h3>
        <div className="h-48 flex items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-lg">
          Activity Chart Placeholder
        </div>
      </div>
    </div>
  );
};
