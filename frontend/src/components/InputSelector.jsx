import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ImageUpload from './ImageUpload';
import { uploadImageForAnalysis } from '../api/api';
import { useAuth } from '../context/AuthContext';

const InputSelector = () => {
    const { isAuthenticated } = useAuth();
    const [selectedFile, setSelectedFile] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');

    const handleImageSelect = (file) => {
        setSelectedFile(file);
        setResult(null);
        setError('');
    };

    const handleAnalyze = async () => {
        if (!selectedFile) return;

        setIsLoading(true);
        setError('');
        setResult(null);

        try {
            const response = await uploadImageForAnalysis(selectedFile);
            setResult(response);
        } catch (err) {
            const message =
                err.response?.data?.message ||
                'Failed to upload image. Make sure the backend server is running.';
            setError(message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section id="analyze-section" className="py-20 px-4 bg-white">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Get Your Analysis
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Upload a dermoscopic image for AI-powered analysis
                    </p>
                </div>

                {/* Image Upload Area / Login Prompt */}
                <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200 relative overflow-hidden">
                    {isAuthenticated ? (
                        <ImageUpload
                            onImageSelect={handleImageSelect}
                            onAnalyze={handleAnalyze}
                            isLoading={isLoading}
                        />
                    ) : (
                        <div className="text-center py-12 px-4 flex flex-col items-center">
                            <div className="bg-sky-50 p-4 rounded-full text-sky-500 mb-6 shadow-inner">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">Sign In to Analyze</h3>
                            <p className="text-gray-600 max-w-md mb-8">
                                Securely upload your dermoscopic skin images and track your diagnostic history. Sign in or create a free account to get started.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-sm">
                                <Link
                                    to="/login"
                                    className="bg-sky-500 text-white px-6 py-3 rounded-lg hover:bg-sky-600 transition-colors font-medium text-center shadow-md flex-1"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to="/register"
                                    className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium text-center flex-1"
                                >
                                    Create Account
                                </Link>
                            </div>
                        </div>
                    )}
                </div>

                {/* Error Message */}
                {error && (
                    <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-sm">
                        <p className="font-medium">Analysis Failed</p>
                        <p>{error}</p>
                    </div>
                )}

                {/* Prediction Results */}
                {result && result.success && result.data?.prediction && (
                    <div className="mt-8 space-y-6">
                        {/* Top Prediction Card */}
                        <div
                            className="rounded-xl p-6 shadow-lg border-l-4"
                            style={{
                                borderLeftColor: result.data.prediction.color,
                                background: `linear-gradient(135deg, ${result.data.prediction.color}08, ${result.data.prediction.color}15)`,
                            }}
                        >
                            <div className="flex items-start justify-between flex-wrap gap-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900">
                                        {result.data.prediction.class_name}
                                    </h3>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Code: {result.data.prediction.class_code}
                                    </p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span
                                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                            result.data.prediction.risk_level === 'high'
                                                ? 'bg-red-100 text-red-700'
                                                : result.data.prediction.risk_level === 'warning'
                                                ? 'bg-yellow-100 text-yellow-700'
                                                : 'bg-green-100 text-green-700'
                                        }`}
                                    >
                                        {result.data.prediction.risk}
                                    </span>
                                    <span className="text-2xl font-bold" style={{ color: result.data.prediction.color }}>
                                        {(result.data.prediction.confidence * 100).toFixed(1)}%
                                    </span>
                                </div>
                            </div>

                            {/* Confidence Bar */}
                            <div className="mt-4 bg-gray-200 rounded-full h-3 overflow-hidden">
                                <div
                                    className="h-full rounded-full transition-all duration-700"
                                    style={{
                                        width: `${result.data.prediction.confidence * 100}%`,
                                        backgroundColor: result.data.prediction.color,
                                    }}
                                />
                            </div>

                            {/* Description */}
                            <p className="mt-4 text-gray-700 leading-relaxed">
                                {result.data.prediction.description}
                            </p>

                            {/* Recommended Action */}
                            <div className="mt-4 bg-white bg-opacity-60 rounded-lg p-3 border border-gray-200">
                                <p className="text-sm font-medium text-gray-900">🩺 Recommended Action</p>
                                <p className="text-sm text-gray-700 mt-1">
                                    {result.data.prediction.action}
                                </p>
                            </div>
                        </div>

                        {/* All Predictions Breakdown */}
                        {result.data.allPredictions && (
                            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                                <h4 className="font-semibold text-gray-900 mb-4">📊 All Class Probabilities</h4>
                                <div className="space-y-3">
                                    {result.data.allPredictions.map((pred) => (
                                        <div key={pred.class_code} className="flex items-center gap-3">
                                            <span className="text-sm font-mono text-gray-500 w-14">
                                                {pred.class_code}
                                            </span>
                                            <div className="flex-1 bg-gray-200 rounded-full h-6 overflow-hidden">
                                                <div
                                                    className="h-full rounded-full flex items-center px-2 text-xs text-white font-medium transition-all duration-500"
                                                    style={{
                                                        width: `${Math.max(pred.probability * 100, 3)}%`,
                                                        backgroundColor: pred.color,
                                                    }}
                                                >
                                                    {(pred.probability * 100).toFixed(1)}%
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Medical Disclaimer */}
                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-amber-800 text-sm">
                            <p className="font-medium">⚕️ Medical Disclaimer</p>
                            <p className="mt-1">
                                This tool is for educational purposes only. It is NOT a substitute for professional
                                medical advice. Always consult a qualified dermatologist for skin concerns.
                            </p>
                        </div>
                    </div>
                )}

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

