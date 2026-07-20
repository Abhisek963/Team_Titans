import React from 'react';

export default function Profile() {
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-2xl font-bold text-gray-900">User Profile</h1>
        <p className="text-gray-500 text-sm mt-1">Manage your user information and security credentials.</p>
      </div>

      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm max-w-lg space-y-4">
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase">Full Name</label>
          <p className="text-sm font-medium text-gray-800 mt-1">Dev User Placeholder</p>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase">Email Address</label>
          <p className="text-sm font-medium text-gray-800 mt-1">dev.user@company.com</p>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase">Role</label>
          <p className="text-sm font-medium text-gray-800 mt-1">Senior Engineer / Contributor</p>
        </div>
      </div>
    </div>
  );
}
