import React, { useState, useEffect } from 'react'

const Statistics = () => {
    const [animatedStats, setAnimatedStats] = useState({ accuracy: 0, scans: 0, users: 0 })

    // Animated counter for statistics
    useEffect(() => {
        const targets = { accuracy: 98, scans: 50000, users: 10000 }
        const duration = 2000
        const steps = 60
        const interval = duration / steps

        let currentStep = 0
        const timer = setInterval(() => {
            currentStep++
            const progress = currentStep / steps

            setAnimatedStats({
                accuracy: Math.floor(targets.accuracy * progress),
                scans: Math.floor(targets.scans * progress),
                users: Math.floor(targets.users * progress)
            })

            if (currentStep >= steps) {
                clearInterval(timer)
                setAnimatedStats(targets)
            }
        }, interval)

        return () => clearInterval(timer)
    }, [])

    return (
        <section className="py-20 md:py-28 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="bg-slate-700/70 backdrop-blur-lg border border-slate-600/50 rounded-3xl p-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="animate-fade-in-up">
                            <div className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent mb-2">
                                {animatedStats.accuracy}%
                            </div>
                            <p className="text-xl text-gray-300">Accuracy Rate</p>
                        </div>
                        <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                            <div className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent mb-2">
                                {animatedStats.scans.toLocaleString()}+
                            </div>
                            <p className="text-xl text-gray-300">Scans Completed</p>
                        </div>
                        <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                            <div className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent mb-2">
                                {animatedStats.users.toLocaleString()}+
                            </div>
                            <p className="text-xl text-gray-300">Happy Users</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Statistics
