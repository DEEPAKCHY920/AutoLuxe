import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Users, Mail, Phone, Calendar, ShieldCheck } from 'lucide-react';

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('/api/stats/dashboard');
        if (response.data.success) {
          setUsers(response.data.recentUsers);
        }
      } catch (err) {
        console.error(err);
        toast.error('Failed to load registered users');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  return (
    <div className="space-y-6 transition-colors duration-300">
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Registered Users</h1>
        <p className="text-sm text-gray-500">Profiles of registered users and administrators.</p>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-gray-150 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm transition-colors duration-300">
        {loading ? (
          <div className="py-20 text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent mx-auto" />
            <span className="text-xs text-gray-500 mt-2 block">Loading users records...</span>
          </div>
        ) : users.length > 0 ? (
          <table className="w-full border-collapse text-left text-sm min-w-[700px]">
            <thead>
              <tr className="border-b dark:border-slate-800 bg-gray-50 dark:bg-slate-955 font-bold text-gray-450 uppercase text-[10px] tracking-wider">
                <th className="p-4">Avatar</th>
                <th className="p-4">Full Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Role</th>
                <th className="p-4">Joined Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
              {users.map((u) => (
                <tr key={u._id} className="hover:bg-gray-50/50 dark:hover:bg-slate-850/30">
                  <td className="p-4 shrink-0">
                    <img src={u.avatar} alt={u.name} className="h-10 w-10 rounded-full object-cover bg-gray-150 border dark:border-slate-800" />
                  </td>
                  <td className="p-4 font-bold text-gray-900 dark:text-white">{u.name}</td>
                  <td className="p-4 font-semibold text-blue-600 dark:text-blue-400">{u.email}</td>
                  <td className="p-4 text-xs text-gray-500">{u.phone || 'N/A'}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                      u.role === 'admin' ? 'bg-purple-500/10 text-purple-600' : 'bg-blue-500/10 text-blue-600'
                    }`}>
                      {u.role === 'admin' && <ShieldCheck className="h-3 w-3" />}
                      <span>{u.role}</span>
                    </span>
                  </td>
                  <td className="p-4 text-xs text-gray-450">{new Date(u.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="py-20 text-center text-gray-500">No users found.</div>
        )}
      </div>
    </div>
  );
};

export default UsersList;
