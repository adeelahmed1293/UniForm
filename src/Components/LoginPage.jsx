import React, { useState } from 'react';
import { Menu, X, Upload, Send, FileText, BookOpen, GraduationCap, Bell } from 'lucide-react';
import { Link } from "react-router-dom";

// Login Page Component
const LoginPage = ({onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = () => {
    if (email && password) {
      onLogin();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <GraduationCap className="h-8 w-8 text-gray-800 mx-auto mb-3" />
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Sign in</h2>
          <p className="text-sm text-gray-600">Enter your credentials to continue</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400"
              placeholder="name@university.edu"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400"
              placeholder="Enter your password"
            />
          </div>

          <button
            onClick={handleSubmit}
            className="w-full py-2 bg-gray-900 text-white rounded text-sm font-medium hover:bg-gray-800"
          >
            Sign in
          </button>

          <div className="text-center pt-2">
            <span className="text-sm text-gray-600">Don't have an account? </span>
            <Link
  to="/signup"
  className="text-sm text-gray-900 font-medium hover:underline"
>
  Sign up
</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;