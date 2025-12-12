import React, { useState } from 'react'

const UploadSection = () => {
    const [selectedFile, setSelectedFile] = useState(null)
    const [isDragging, setIsDragging] = useState(false)

    const handleFileChange = (e) => {
        const file = e.target.files[0]
        if (file && file.type.startsWith('image/')) {
            setSelectedFile(file)
        }
    }

    const handleDragOver = (e) => {
        e.preventDefault()
        setIsDragging(true)
    }

    const handleDragLeave = (e) => {
        e.preventDefault()
        setIsDragging(false)
    }

    const handleDrop = (e) => {
        e.preventDefault()
        setIsDragging(false)

        const file = e.dataTransfer.files[0]
        if (file && file.type.startsWith('image/')) {
            setSelectedFile(file)
        }
    }

    return (
        <section id="upload" className="py-20 md:py-28 px-4 md:px-8 bg-gradient-to-b from-slate-800 to-slate-900">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12 animate-fade-in-up">
                    <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                        Try <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">SkinAI</span> Now
                    </h2>
                    <p className="text-xl text-gray-300">
                        Upload an image to get instant AI-powered analysis
                    </p>
                </div>

                <div className="bg-slate-700/70 backdrop-blur-lg border border-slate-600/50 rounded-3xl p-8 sm:p-12 animate-fade-in-up">
                    <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${isDragging
                                ? 'border-blue-500 bg-blue-500/10'
                                : 'border-gray-600 hover:border-gray-500'
                            }`}
                    >
                        {selectedFile ? (
                            <div className="space-y-4">
                                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                                    <span className="text-4xl">✓</span>
                                </div>
                                <p className="text-xl font-semibold">{selectedFile.name}</p>
                                <p className="text-gray-400">File selected successfully</p>
                                <div className="flex gap-4 justify-center mt-6">
                                    <button className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 font-semibold transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30">
                                        Analyze Image
                                    </button>
                                    <button
                                        onClick={() => setSelectedFile(null)}
                                        className="px-8 py-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 font-semibold transition-all hover:-translate-y-0.5"
                                    >
                                        Change Image
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center animate-pulse">
                                    <span className="text-4xl">📁</span>
                                </div>
                                <p className="text-xl font-semibold">Drag and drop your image here</p>
                                <p className="text-gray-400">or</p>
                                <label className="inline-block">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="hidden"
                                    />
                                    <span className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 font-semibold inline-block cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30">
                                        Browse Files
                                    </span>
                                </label>
                                <p className="text-sm text-gray-500 mt-4">Supported formats: JPG, PNG, JPEG</p>
                            </div>
                        )}
                    </div>

                    {/* Disclaimer */}
                    <div className="mt-8 p-6 rounded-xl bg-yellow-500/10 border border-yellow-500/30">
                        <p className="text-sm text-gray-300 text-center">
                            <span className="font-semibold text-yellow-500">⚠️ Medical Disclaimer:</span> This tool is for educational purposes only and should not replace professional medical advice. Always consult with a qualified dermatologist for proper diagnosis and treatment.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default UploadSection
