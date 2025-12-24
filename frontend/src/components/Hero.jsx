import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    const scrollToAnalyze = () => {
        document.getElementById('analyze-section')?.scrollIntoView({
            behavior: 'smooth'
        });
    };

    return (
        <section className="bg-gradient-to-b from-sky-50 to-white py-20 px-4">
            <div className="max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                        Early Detection,
                        <span className="text-sky-500"> Better Outcomes</span>
                    </h1>

                    <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
                        AI-powered skin cancer detection to help identify potential concerns early.
                        Upload an image or describe your symptoms to get started.
                    </p>

                    <button
                        onClick={scrollToAnalyze}
                        className="inline-flex items-center space-x-2 bg-sky-500 text-white px-8 py-4 rounded-lg hover:bg-sky-600 transition-all transform hover:scale-105 font-medium text-lg shadow-lg hover:shadow-xl"
                    >
                        <span>Start Analysis</span>
                        <ArrowRight className="w-5 h-5" />
                    </button>

                    <p className="text-sm text-gray-500 mt-6">
                        * This tool is for informational purposes only and does not replace professional medical advice
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
