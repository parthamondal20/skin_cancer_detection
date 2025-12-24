import React, { useState } from 'react';
import { Upload, FileText } from 'lucide-react';
import ImageUpload from './ImageUpload';
import TextInput from './TextInput';

const InputSelector = () => {
    const [activeTab, setActiveTab] = useState('image');

    const handleImageSelect = (file) => {
        console.log('Image selected:', file);
        // Future: Send to backend for analysis
    };

    const handleTextSubmit = (text) => {
        console.log('Text submitted:', text);
        // Future: Send to backend for analysis
    };

    return (
        <section id="analyze-section" className="py-20 px-4 bg-white">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Get Your Analysis
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Choose how you'd like to share your information
                    </p>
                </div>

                {/* Tab Selector */}
                <div className="flex justify-center mb-8">
                    <div className="inline-flex bg-gray-100 rounded-lg p-1">
                        <button
                            onClick={() => setActiveTab('image')}
                            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${activeTab === 'image'
                                    ? 'bg-white text-sky-500 shadow-sm'
                                    : 'text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            <Upload className="w-5 h-5" />
                            <span>Upload Image</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('text')}
                            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${activeTab === 'text'
                                    ? 'bg-white text-sky-500 shadow-sm'
                                    : 'text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            <FileText className="w-5 h-5" />
                            <span>Describe Symptoms</span>
                        </button>
                    </div>
                </div>

                {/* Content Area */}
                <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
                    {activeTab === 'image' ? (
                        <ImageUpload onImageSelect={handleImageSelect} />
                    ) : (
                        <TextInput onTextSubmit={handleTextSubmit} />
                    )}
                </div>

                {/* Trust Indicators */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                        <div className="bg-sky-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                            <svg className="w-6 h-6 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-1">AI-Powered</h3>
                        <p className="text-sm text-gray-600">Advanced machine learning algorithms</p>
                    </div>

                    <div className="text-center">
                        <div className="bg-sky-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                            <svg className="w-6 h-6 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-1">Secure & Private</h3>
                        <p className="text-sm text-gray-600">Your data is encrypted and protected</p>
                    </div>

                    <div className="text-center">
                        <div className="bg-sky-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                            <svg className="w-6 h-6 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-1">Fast Results</h3>
                        <p className="text-sm text-gray-600">Get insights in seconds</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InputSelector;
