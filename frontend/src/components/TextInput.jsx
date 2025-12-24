import React, { useState } from 'react';
import { FileText } from 'lucide-react';

const TextInput = ({ onTextSubmit }) => {
    const [text, setText] = useState('');
    const maxLength = 500;

    const handleSubmit = () => {
        if (text.trim() && onTextSubmit) {
            onTextSubmit(text);
        }
    };

    return (
        <div className="w-full">
            <div className="relative">
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    maxLength={maxLength}
                    placeholder="Describe your symptoms in detail... For example: location, size, color, shape, any changes noticed, duration, etc."
                    className="w-full h-64 p-4 border-2 border-gray-300 rounded-lg focus:border-sky-500 focus:outline-none resize-none text-gray-700 placeholder-gray-400"
                />
                <div className="absolute bottom-3 right-3 text-sm text-gray-400">
                    {text.length}/{maxLength}
                </div>
            </div>

            <div className="mt-4 bg-sky-50 border border-sky-200 rounded-lg p-4">
                <div className="flex items-start space-x-2">
                    <FileText className="w-5 h-5 text-sky-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-gray-700">
                        <p className="font-medium text-sky-700 mb-1">Include these details:</p>
                        <ul className="list-disc list-inside space-y-1 text-gray-600">
                            <li>Location on body</li>
                            <li>Size and shape</li>
                            <li>Color and texture</li>
                            <li>Any recent changes</li>
                            <li>How long you've noticed it</li>
                        </ul>
                    </div>
                </div>
            </div>

            <button
                onClick={handleSubmit}
                disabled={!text.trim()}
                className={`w-full mt-6 px-6 py-3 rounded-lg font-medium transition-colors ${text.trim()
                        ? 'bg-sky-500 text-white hover:bg-sky-600'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
            >
                Analyze Symptoms
            </button>
        </div>
    );
};

export default TextInput;
