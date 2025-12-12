import React from 'react'

const Hero = () => {
    return (
        <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
            <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center animate-fade-in-up">
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-6">
                        <span className="block text-slate-100">Advanced AI-Powered</span>
                        <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                            Skin Cancer Detection
                        </span>
                    </h1>
                    <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
                        Early detection saves lives. Get instant, accurate analysis of skin lesions using cutting-edge machine learning technology.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <a href="#upload" className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 font-semibold text-lg transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/30">
                            Analyze Now
                        </a>
                        <a href="#how-it-works" className="px-8 py-4 rounded-full bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 font-semibold text-lg transition-all hover:-translate-y-0.5">
                            Learn More
                        </a>
                    </div>
                </div>

                {/* Hero Image/Visual */}
                <div className="mt-16 relative">
                    <div className="bg-slate-700/70 backdrop-blur-lg border border-slate-600/50 rounded-3xl p-8 max-w-4xl mx-auto">
                        <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-2xl flex items-center justify-center relative overflow-hidden">
                            {/* Decorative Grid */}
                            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
                            <div className="relative z-10 text-center">
                                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center animate-pulse">
                                    <span className="text-5xl">🔬</span>
                                </div>
                                <p className="text-2xl font-semibold text-gray-300">AI-Powered Dermatological Analysis</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
