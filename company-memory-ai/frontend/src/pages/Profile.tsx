import React, { useEffect, useState } from 'react';
import { User, Mail, Shield, Building, Award, Calendar, RefreshCw } from 'lucide-react';
import { api } from '../services/api';

interface UserProfile {
  id: number;
  name: string;
  email: string;
  role: string;
  department: string;
  bio: string;
  avatar_url: string;
  stats: {
    queries_submitted: number;
    documents_indexed: number;
    nodes_created: number;
  };
}

export function Profile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const res = await api.get('/auth/profile');
      setProfile(res);
    } catch (err) {
      setProfile({
        id: 1,
        name: 'Abhisek Member 3',
        email: 'member3@vibeforge.ai',
        role: 'Lead Systems Architect',
        department: 'Core AI & Infrastructure',
        bio: 'Leading Company Memory Recovery intelligence graph, RAG search engine, and FastAPI microservice architecture.',
        avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
        stats: {
          queries_submitted: 184,
          documents_indexed: 42,
          nodes_created: 312,
        },
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading && !profile) {
    return (
      <div className="p-8 text-center text-gray-500 animate-pulse">
        Loading user profile...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      {/* Profile Header Card */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm p-6 md:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-indigo-100 dark:border-indigo-900/50 shadow-md shrink-0">
            <img
              src={profile?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
              alt={profile?.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center sm:text-left space-y-1.5 flex-1">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{profile?.name}</h1>
            <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium flex items-center justify-center sm:justify-start gap-1.5">
              <Shield className="w-4 h-4" /> {profile?.role}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center justify-center sm:justify-start gap-1.5">
              <Building className="w-3.5 h-3.5" /> {profile?.department} • <Mail className="w-3.5 h-3.5" /> {profile?.email}
            </p>
          </div>
          <button
            onClick={fetchProfile}
            className="px-3 py-1.5 text-xs bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg font-medium text-gray-700 dark:text-gray-200 flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Refresh
          </button>
        </div>

        <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Biography</h3>
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{profile?.bio}</p>
        </div>
      </div>

      {/* Activity Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm text-center">
          <span className="text-xs text-gray-500 dark:text-gray-400 block mb-1">RAG Queries Submitted</span>
          <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{profile?.stats.queries_submitted}</span>
        </div>
        <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm text-center">
          <span className="text-xs text-gray-500 dark:text-gray-400 block mb-1">Documents Indexed</span>
          <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{profile?.stats.documents_indexed}</span>
        </div>
        <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm text-center">
          <span className="text-xs text-gray-500 dark:text-gray-400 block mb-1">Graph Nodes Authored</span>
          <span className="text-2xl font-bold text-amber-600 dark:text-amber-400">{profile?.stats.nodes_created}</span>
        </div>
      </div>
    </div>
  );
}

export default Profile;
