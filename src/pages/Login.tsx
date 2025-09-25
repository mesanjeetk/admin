import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import Button from '../components/Button';

const Login: React.FC = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For demo purposes, we'll just navigate to the dashboard
    // In a real app, you would perform authentication here
    navigate('/');
  };

  return (
    <div>
      <h2 className="font-retro text-2xl font-bold mb-6 text-center">Sign in to Dashboard</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={credentials.email}
            onChange={handleChange}
            className="block w-full px-3 py-2 border-3 border-black rounded-md shadow-retro-sm focus:outline-none focus:ring-2 focus:ring-primary-500 sm:text-sm"
            placeholder="admin@example.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            value={credentials.password}
            onChange={handleChange}
            className="block w-full px-3 py-2 border-3 border-black rounded-md shadow-retro-sm focus:outline-none focus:ring-2 focus:ring-primary-500 sm:text-sm"
            placeholder="••••••••••••"
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <input
              id="remember-me"
              name="remember-me"
              type="checkbox"
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-2 border-black rounded"
            />
            <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
              Remember me
            </label>
          </div>

          <a href="#" className="text-primary-600 hover:text-primary-800 text-sm font-medium">
            Forgot password?
          </a>
        </div>

        <Button 
          type="submit" 
          variant="primary" 
          fullWidth 
          icon={<LogIn size={18} />}
        >
          Sign in
        </Button>
      </form>
      
      <div className="mt-8 text-center">
        <p className="text-sm text-gray-600">
          For demo purposes, you can use any credentials
        </p>
      </div>
    </div>
  );
};

export default Login;