import React from 'react';
import { Link } from 'react-router-dom';

export function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-150 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-md p-8 border border-gray-200">
        <h1 className="text-2xl font-bold text-center text-gray-900 mb-2 select-none">
          Register
        </h1>
        <p className="text-center text-gray-500 text-sm mb-6 select-none">
          Create your Company Memory Recovery account
        </p>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              disabled
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              placeholder="developer@company.com"
              className="w-full px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              disabled
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              disabled
            />
          </div>
          
          <Link
            to="/dashboard"
            className="w-full inline-block text-center py-2.5 px-4 bg-[#0066fe] hover:bg-[#0058e0] text-white font-semibold rounded-lg transition-colors text-xs uppercase tracking-wider shadow-sm"
          >
            Create Account
          </Link>
        </form>

        <div className="mt-6 text-center text-xs text-gray-500 select-none">
          Already have an account?{' '}
          <Link to="/login" className="text-[#0066fe] hover:underline font-bold">
            Login here
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
