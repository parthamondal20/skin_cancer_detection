import React from 'react'

const HowItWorks = () => {
    const steps = [
        {
            number: '01',
            title: 'Upload Image',
            description: 'Take a clear photo of the skin lesion or upload an existing image from your device.'
        },
        {
            number: '02',
            title: 'AI Analysis',
            description: 'Our advanced AI analyzes the image using deep learning algorithms trained on extensive medical datasets.'
        },
        {
            number: '03',
            title: 'Get Results',
            description: 'Receive detailed analysis with risk assessment, classification, and recommended actions within seconds.'
        }
    ]

    return (
        <section id="how-it-works" className="py-20 md:py-28 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16 animate-fade-in-up">
                    <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                        How <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">It Works</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        Three simple steps to get your skin analysis. Fast, accurate, and reliable.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    {/* Connection Lines (desktop only) */}
                    <div className="hidden md:block absolute top-24 left-1/3 right-1/3 h-1 bg-gradient-to-r from-blue-500 to-purple-600 -translate-x-1/2"></div>

                    {steps.map((step, index) => (
                        <div
                            key={index}
                            className="relative animate-fade-in-up"
                            style={{ animationDelay: `${index * 0.2}s` }}
                        >
                            <div className="bg-slate-700/70 backdrop-blur-lg border border-slate-600/50 rounded-2xl p-8 text-center h-full flex flex-col items-center">
                                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-6 text-3xl font-bold relative z-10">
                                    {step.number}
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                                <p className="text-gray-300 leading-relaxed">{step.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default HowItWorks
