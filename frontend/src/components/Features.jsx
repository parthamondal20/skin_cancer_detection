import React from 'react'

const Features = () => {
    const features = [
        {
            icon: '🧠',
            title: 'AI-Powered Analysis',
            description: 'Advanced neural networks trained on millions of dermatological images for accurate detection.'
        },
        {
            icon: '⚡',
            title: 'Instant Results',
            description: 'Get comprehensive analysis in seconds, not days. Fast and efficient diagnosis at your fingertips.'
        },
        {
            icon: '🎯',
            title: '98% Accuracy',
            description: 'Clinical-grade accuracy validated by dermatologists. Trusted by healthcare professionals worldwide.'
        },
        {
            icon: '🔒',
            title: 'Secure & Private',
            description: 'Your medical data is encrypted and protected. HIPAA-compliant security standards.'
        },
        {
            icon: '📱',
            title: 'Mobile Friendly',
            description: 'Access from any device, anywhere. Responsive design for seamless experience.'
        },
        {
            icon: '📊',
            title: 'Detailed Reports',
            description: 'Comprehensive analysis with risk assessment and recommended next steps.'
        }
    ]

    return (
        <section id="features" className="py-20 md:py-28 px-4 md:px-8 bg-gradient-to-b from-slate-900 to-slate-800">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16 animate-fade-in-up">
                    <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                        Why Choose <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">SkinAI</span>?
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        Powered by state-of-the-art AI technology, delivering clinical-grade accuracy you can trust.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-slate-700/70 backdrop-blur-lg border border-slate-600/50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/30 animate-fade-in-up"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="text-5xl mb-4">{feature.icon}</div>
                            <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Features
