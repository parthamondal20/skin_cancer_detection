import React from 'react';
import { Link } from 'react-router-dom';
import { Activity } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="bg-sky-500 p-2 rounded-lg group-hover:bg-sky-600 transition-colors">
                            <Activity className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-semibold text-gray-900">SkinCare AI</span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className="text-gray-700 hover:text-sky-500 transition-colors font-medium">
                            Home
                        </Link>
                        <Link to="/history" className="text-gray-700 hover:text-sky-500 transition-colors font-medium">
                            History
                        </Link>
                        <a href="#about" className="text-gray-700 hover:text-sky-500 transition-colors font-medium">
                            About
                        </a>
                    </div>

                    {/* Auth Buttons (Placeholder) */}
                    <div className="flex items-center space-x-4">
                        <button className="text-gray-700 hover:text-sky-500 transition-colors font-medium">
                            Sign In
                        </button>
                        <button className="bg-sky-500 text-white px-4 py-2 rounded-lg hover:bg-sky-600 transition-colors font-medium">
                            Get Started
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
