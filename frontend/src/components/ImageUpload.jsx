import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { Upload, X, Loader2 } from 'lucide-react';

const ImageUpload = ({ onImageSelect, onAnalyze, isLoading }) => {
    const [preview, setPreview] = useState(null);
    const [error, setError] = useState('');

    const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
        setError('');

        if (rejectedFiles.length > 0) {
            setError('Please upload a valid image file (JPG, PNG, or WEBP) under 5MB');
            return;
        }

        const file = acceptedFiles[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
                if (onImageSelect) {
                    onImageSelect(file);
                }
            };
            reader.readAsDataURL(file);
        }
    }, [onImageSelect]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.jpeg', '.jpg', '.png', '.webp']
        },
        maxSize: 5242880, // 5MB
        multiple: false
    });

    const clearImage = () => {
        setPreview(null);
        setError('');
        if (onImageSelect) {
            onImageSelect(null);
        }
    };

    return (
        <div className="w-full">
            {!preview ? (
                <div
                    {...getRootProps()}
                    className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-all ${isDragActive
                            ? 'border-sky-500 bg-sky-50'
                            : 'border-gray-300 hover:border-sky-400 hover:bg-gray-50'
                        }`}
                >
                    <input {...getInputProps()} />
                    <Upload className={`w-16 h-16 mx-auto mb-4 ${isDragActive ? 'text-sky-500' : 'text-gray-400'}`} />

                    {isDragActive ? (
                        <p className="text-lg text-sky-600 font-medium">Drop the image here...</p>
                    ) : (
                        <>
                            <p className="text-lg text-gray-700 mb-2 font-medium">
                                Drag & drop an image here
                            </p>
                            <p className="text-sm text-gray-500 mb-4">or click to browse</p>
                            <p className="text-xs text-gray-400">Supports: JPG, PNG, WEBP (max 5MB)</p>
                        </>
                    )}
                </div>
            ) : (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative"
                >
                    <div className="border-2 border-gray-200 rounded-lg p-4 bg-gray-50">
                        <img
                            src={preview}
                            alt="Preview"
                            className="w-full h-64 object-contain rounded-lg"
                        />
                    </div>
                    <button
                        onClick={clearImage}
                        disabled={isLoading}
                        className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors shadow-lg disabled:opacity-50"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </motion.div>
            )}

            {error && (
                <p className="text-red-500 text-sm mt-2">{error}</p>
            )}

            {preview && (
                <button
                    onClick={onAnalyze}
                    disabled={isLoading}
                    className="w-full mt-6 bg-sky-500 text-white px-6 py-3 rounded-lg hover:bg-sky-600 transition-colors font-medium flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                            Uploading...
                        </>
                    ) : (
                        'Analyze Image'
                    )}
                </button>
            )}
        </div>
    );
};

export default ImageUpload;

