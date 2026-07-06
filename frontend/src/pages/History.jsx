import React, { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Clock, Trash2, AlertCircle, Loader2, ChevronDown, ChevronUp } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DeleteWarningModal from '../components/DeleteWarningModal';
import { useAuth } from '../context/AuthContext';
import { getHistory, deletePrediction, clearHistory } from '../api/api';

const History = () => {
    const { isAuthenticated, loading: authLoading } = useAuth();
    const [predictions, setPredictions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [expandedId, setExpandedId] = useState(null);
    
    // Custom Modal States
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [predictionToDelete, setPredictionToDelete] = useState(null);
    const [clearModalOpen, setClearModalOpen] = useState(false);
    
    const [deleting, setDeleting] = useState(null);
    const [clearing, setClearing] = useState(false);

    useEffect(() => {
        if (isAuthenticated) {
            fetchHistory();
        }
    }, [isAuthenticated]);

    const fetchHistory = async () => {
        try {
            setLoading(true);
            const response = await getHistory();
            if (response.success) {
                setPredictions(response.data.predictions);
            }
        } catch (err) {
            setError('Failed to load prediction history.');
        } finally {
            setLoading(false);
        }
    };

    const requestDelete = (id) => {
        setPredictionToDelete(id);
        setDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        if (!predictionToDelete) return;
        setDeleting(predictionToDelete);
        try {
            await deletePrediction(predictionToDelete);
            setPredictions((prev) => prev.filter((p) => p.id !== predictionToDelete));
            setDeleteModalOpen(false);
            setPredictionToDelete(null);
        } catch (err) {
            setError('Failed to delete prediction.');
        } finally {
            setDeleting(null);
        }
    };

    const requestClearAll = () => {
        setClearModalOpen(true);
    };

    const confirmClearAll = async () => {
        setClearing(true);
        try {
            await clearHistory();
            setPredictions([]);
            setClearModalOpen(false);
        } catch (err) {
            setError('Failed to clear history.');
        } finally {
            setClearing(false);
        }
    };

    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const getRiskBadgeClasses = (riskLevel) => {
        switch (riskLevel) {
            case 'high':
                return 'bg-red-100 text-red-700';
            case 'warning':
                return 'bg-yellow-100 text-yellow-700';
            default:
                return 'bg-green-100 text-green-700';
        }
    };

    if (authLoading) {
        return (
            <div className="min-h-screen bg-white flex flex-col justify-center items-center">
                <div className="w-10 h-10 border-4 border-sky-200 border-t-sky-500 rounded-full animate-spin" />
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white flex flex-col">
            <Navbar />

            <main className="flex-grow px-4 py-12">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-10">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">Analysis History</h1>
                            <p className="text-gray-500">
                                {predictions.length > 0
                                    ? `${predictions.length} past analysis ${predictions.length === 1 ? 'result' : 'results'}`
                                    : 'No analyses yet'}
                            </p>
                        </div>
                        {predictions.length > 0 && (
                            <button
                                onClick={requestClearAll}
                                disabled={clearing}
                                className="mt-4 sm:mt-0 flex items-center space-x-2 text-red-500 hover:text-red-600 border border-red-200 hover:border-red-300 px-4 py-2 rounded-lg transition-colors text-sm font-medium disabled:opacity-50"
                            >
                                {clearing ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <Trash2 className="w-4 h-4" />
                                )}
                                <span>Clear All</span>
                            </button>
                        )}
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="mb-6 p-4 rounded-lg flex items-center space-x-2 bg-red-50 border border-red-200">
                            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                            <span className="text-red-700 text-sm">{error}</span>
                        </div>
                    )}

                    {/* Loading State */}
                    {loading && (
                        <div className="flex flex-col items-center justify-center py-20">
                            <Loader2 className="w-10 h-10 text-sky-500 animate-spin mb-4" />
                            <p className="text-gray-500">Loading your history...</p>
                        </div>
                    )}

                    {/* Empty State */}
                    {!loading && predictions.length === 0 && (
                        <div className="text-center py-20 bg-white rounded-xl border border-gray-100 shadow-sm">
                            <Clock className="w-16 h-16 text-gray-300 mx-auto mb-6" />
                            <h2 className="text-xl font-semibold text-gray-700 mb-3">No Predictions Yet</h2>
                            <p className="text-gray-500 mb-8 max-w-md mx-auto">
                                Upload a dermoscopic image on the home page to get your first AI-powered skin analysis.
                            </p>
                            <Link
                                to="/"
                                className="inline-block bg-sky-500 text-white px-6 py-3 rounded-lg hover:bg-sky-600 transition-colors font-medium shadow-md"
                            >
                                Start Analysis
                            </Link>
                        </div>
                    )}

                    {/* Prediction Cards */}
                    {!loading && predictions.length > 0 && (
                        <div className="space-y-4">
                            {predictions.map((prediction) => (
                                <div
                                    key={prediction.id}
                                    className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                                >
                                    {/* Card Header */}
                                    <div
                                        className="p-5 cursor-pointer"
                                        onClick={() => setExpandedId(expandedId === prediction.id ? null : prediction.id)}
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-4 min-w-0">
                                                {/* Color indicator */}
                                                <div
                                                    className="w-3 h-12 rounded-full flex-shrink-0"
                                                    style={{ backgroundColor: prediction.color || '#0ea5e9' }}
                                                />
                                                <div className="min-w-0">
                                                    <h3 className="font-semibold text-gray-900 text-lg truncate">
                                                        {prediction.class_name}
                                                    </h3>
                                                    <p className="text-sm text-gray-500 truncate">
                                                        {prediction.image_name} • {formatDate(prediction.created_at)}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center space-x-3 flex-shrink-0 ml-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getRiskBadgeClasses(prediction.risk_level)}`}>
                                                    {prediction.risk}
                                                </span>
                                                <span className="text-lg font-bold" style={{ color: prediction.color || '#0ea5e9' }}>
                                                    {(prediction.confidence * 100).toFixed(1)}%
                                                </span>
                                                {expandedId === prediction.id ? (
                                                    <ChevronUp className="w-5 h-5 text-gray-400" />
                                                ) : (
                                                    <ChevronDown className="w-5 h-5 text-gray-400" />
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Expanded Details */}
                                    {expandedId === prediction.id && (
                                        <div className="px-5 pb-5 border-t border-gray-100 pt-5">
                                            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                                                {/* Left Column: Image preview */}
                                                {prediction.image_url && (
                                                    <div className="md:col-span-4 flex flex-col items-center">
                                                        <div className="w-full h-48 border border-gray-200 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center">
                                                            <img
                                                                src={prediction.image_url}
                                                                alt={prediction.class_name}
                                                                className="w-full h-full object-contain"
                                                            />
                                                        </div>
                                                        <p className="text-xs text-gray-400 mt-2 truncate w-full text-center">
                                                            {prediction.image_name}
                                                        </p>
                                                    </div>
                                                )}

                                                {/* Right Column: Detailed metrics */}
                                                <div className={prediction.image_url ? "md:col-span-8 space-y-4" : "col-span-12 space-y-4"}>
                                                    {/* Confidence Bar */}
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-600 mb-1">Confidence</p>
                                                        <div className="w-full bg-gray-100 rounded-full h-2.5">
                                                            <div
                                                                className="h-2.5 rounded-full transition-all duration-500"
                                                                style={{
                                                                    width: `${(prediction.confidence * 100).toFixed(1)}%`,
                                                                    backgroundColor: prediction.color || '#0ea5e9',
                                                                }}
                                                            />
                                                        </div>
                                                    </div>

                                                    {/* Description */}
                                                    {prediction.description && (
                                                        <div>
                                                            <p className="text-sm font-medium text-gray-600 mb-1">Description</p>
                                                            <p className="text-sm text-gray-700 leading-relaxed">{prediction.description}</p>
                                                        </div>
                                                    )}

                                                    {/* Recommended Action */}
                                                    {prediction.action && (
                                                        <div className="bg-sky-50 border border-sky-100 rounded-lg p-4">
                                                            <p className="text-sm font-medium text-sky-700 mb-1">Recommended Action</p>
                                                            <p className="text-sm text-sky-800">{prediction.action}</p>
                                                        </div>
                                                    )}

                                                    {/* All Predictions */}
                                                    {prediction.all_predictions && prediction.all_predictions.length > 0 && (
                                                        <div>
                                                            <p className="text-sm font-medium text-gray-600 mb-2">All Class Probabilities</p>
                                                            <div className="space-y-2">
                                                                {prediction.all_predictions.map((pred, idx) => {
                                                                    const prob = pred.probability !== undefined ? pred.probability : (pred.confidence !== undefined ? pred.confidence : 0);
                                                                    return (
                                                                        <div key={idx} className="flex items-center justify-between text-sm">
                                                                            <span className="text-gray-700">{pred.class_name}</span>
                                                                            <div className="flex items-center space-x-2 ml-4">
                                                                                <div className="w-32 bg-gray-100 rounded-full h-1.5">
                                                                                    <div
                                                                                        className="h-1.5 rounded-full"
                                                                                        style={{
                                                                                            width: `${(prob * 100).toFixed(1)}%`,
                                                                                            backgroundColor: pred.color || '#94a3b8',
                                                                                        }}
                                                                                    />
                                                                                </div>
                                                                                <span className="text-gray-500 w-14 text-right">
                                                                                    {(prob * 100).toFixed(1)}%
                                                                                </span>
                                                                            </div>
                                                                        </div>
                                                                    );
                                                                })}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Delete Button */}
                                            <div className="mt-4 pt-3 border-t border-gray-100 flex justify-end">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        requestDelete(prediction.id);
                                                    }}
                                                    disabled={deleting === prediction.id}
                                                    className="flex items-center space-x-1 text-sm text-red-500 hover:text-red-600 transition-colors disabled:opacity-50"
                                                >
                                                    {deleting === prediction.id ? (
                                                        <Loader2 className="w-4 h-4 animate-spin" />
                                                    ) : (
                                                        <Trash2 className="w-4 h-4" />
                                                    )}
                                                    <span>Delete</span>
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>

            <Footer />

            {/* Custom Delete Confirmation Modals */}
            <DeleteWarningModal
                isOpen={deleteModalOpen}
                onClose={() => {
                    setDeleteModalOpen(false);
                    setPredictionToDelete(null);
                }}
                onConfirm={confirmDelete}
                title="Delete Prediction"
                message="Are you sure you want to delete this skin analysis prediction record? This action cannot be undone."
                confirmText="Delete"
                loading={deleting !== null}
            />

            <DeleteWarningModal
                isOpen={clearModalOpen}
                onClose={() => setClearModalOpen(false)}
                onConfirm={confirmClearAll}
                title="Clear All History"
                message="Are you sure you want to permanently delete all prediction history records? This cannot be undone."
                confirmText="Clear All"
                loading={clearing}
            />
        </div>
    );
};

export default History;
