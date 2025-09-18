import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-xl font-bold text-indigo-600">
            NeliumDesk
          </Link>
          <nav>
            <ul className="flex space-x-6">
              <li><Link to="/dashboard" className="text-gray-700 hover:text-indigo-600">Dashboard</Link></li>
              <li><Link to="/tickets" className="text-gray-700 hover:text-indigo-600">Tickets</Link></li>
              <li><Link to="/login" className="text-gray-700 hover:text-indigo-600">Login</Link></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;