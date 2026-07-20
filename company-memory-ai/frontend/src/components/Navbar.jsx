import React from 'react';
import { Search, Bell, User, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center space-x-3">
        <Cpu className="h-6 w-6 text-indigo-600" />
        <span className="font-semibold text-lg text-gray-800">Company Memory AI</span>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search memory graph..."
            className="pl-9 pr-4 py-1.5 text-sm bg-gray-100 border border-transparent rounded-lg focus:bg-white focus:border-indigo-500 focus:outline-none w-64 transition-all"
          />
        </div>
        <button className="p-2 text-gray-500 hover:text-gray-700 rounded-full hover:bg-gray-100">
          <Bell className="h-5 w-5" />
        </button>
        <Link to="/profile" className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-indigo-600">
          <div className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
            U
          </div>
          <span>User</span>
        </Link>
      </div>
    </header>
  );
}
