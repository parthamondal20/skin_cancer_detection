import React from 'react';
import { Shield, Mail, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-50 border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Medical Disclaimer */}
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 mb-8">
                    <div className="flex items-start space-x-3">
                        <Shield className="w-6 h-6 text-amber-600 mt-0.5 flex-shrink-0" />
                        <div className="text-sm text-gray-700">
                            <p className="font-semibold text-amber-900 mb-2">Medical Disclaimer</p>
                            <p>
                                This tool is designed for educational and informational purposes only.
                                It does not provide medical advice, diagnosis, or treatment. Always consult
                                with a qualified healthcare provider for proper medical evaluation and care.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* About */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">About SkinCare AI</h3>
                        <p className="text-gray-600 text-sm">
                            Leveraging artificial intelligence to help with early detection of skin concerns.
                            Our mission is to make healthcare more accessible.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#privacy" className="text-gray-600 hover:text-sky-500 transition-colors">
                                    Privacy Policy
                                </a>
                            </li>
                            <li>
                                <a href="#terms" className="text-gray-600 hover:text-sky-500 transition-colors">
                                    Terms of Service
                                </a>
                            </li>
                            <li>
                                <a href="#faq" className="text-gray-600 hover:text-sky-500 transition-colors">
                                    FAQ
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Get in Touch</h3>
                        <div className="flex items-center space-x-2 text-gray-600 text-sm">
                            <Mail className="w-4 h-4" />
                            <a href="mailto:support@skincareai.com" className="hover:text-sky-500 transition-colors">
                                support@skincareai.com
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="pt-8 border-t border-gray-200 text-center">
                    <p className="text-gray-600 text-sm flex items-center justify-center space-x-2">
                        <span>© 2024 SkinCare AI. Made with</span>
                        <Heart className="w-4 h-4 text-red-500 fill-current" />
                        <span>for better health</span>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
