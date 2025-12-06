import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, GraduationCap } from 'lucide-react';

const Navbar = ({ isAuthenticated, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-gray-700" />
            <span className="text-xl font-semibold text-gray-800">UniForm</span>
          </Link>

          <div className="hidden md:flex items-center gap-2">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/"
                  className="px-4 py-2 text-base text-gray-600 hover:text-gray-900"
                >
                  Home
                </Link>
                <Link
                  to="/login"
                  className="px-4 py-2 text-base text-gray-600 hover:text-gray-900"
                >
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  className="ml-2 px-5 py-2 text-base bg-gray-800 text-white rounded hover:bg-gray-900"
                >
                  Get started
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/home"
                  className="px-4 py-2 text-base text-gray-600 hover:text-gray-900"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-base text-gray-600 hover:text-gray-900"
                >
                  Sign out
                </button>
              </>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-3 space-y-2">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-left px-3 py-2.5 text-base text-gray-600"
                >
                  Home
                </Link>
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-left px-3 py-2.5 text-base text-gray-600"
                >
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-left px-3 py-2.5 text-base text-gray-600"
                >
                  Get started
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/home"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-left px-3 py-2.5 text-base text-gray-600"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                  className="block w-full text-left px-3 py-2.5 text-base text-gray-600"
                >
                  Sign out
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;