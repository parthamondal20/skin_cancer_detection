import React from 'react'

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/5 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center animate-pulse">
                            <span className="text-2xl">🔬</span>
                        </div>
                        <span className="text-xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                            SkinAI
                        </span>
                    </div>
                    <div className="hidden md:flex items-center space-x-8">
                        <a href="#features" className="text-gray-300 hover:text-white transition-colors">Features</a>
                        <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">How It Works</a>
                        <a href="#upload" className="text-gray-300 hover:text-white transition-colors">Try Now</a>
                        <button className="px-6 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 font-medium transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30">
                            Get Started
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
