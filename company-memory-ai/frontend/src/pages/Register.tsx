import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

export function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50/50 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
        <h1 className="text-2xl font-extrabold text-center text-gray-900 mb-2 select-none tracking-tight">
          Register
        </h1>
        <p className="text-center text-gray-500 text-xs mb-6 select-none font-semibold uppercase tracking-wider">
          Create your OmniMemory account
        </p>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <Input
            label="Full Name"
            type="text"
            placeholder="John Doe"
            disabled
          />
          <Input
            label="Email Address"
            type="email"
            placeholder="developer@company.com"
            disabled
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            disabled
          />
          
          <div className="pt-2">
            <Link to="/dashboard" className="w-full block">
              <Button fullWidth>
                Create Account
              </Button>
            </Link>
          </div>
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
