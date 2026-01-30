import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-sage-100/50 pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-serif font-semibold text-slate-900">Skin & Beauty</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            Revealing your natural radiance through holistic care and advanced medical treatments.
                        </p>
                    </div>

                    {/* Contact */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-serif font-medium text-slate-900">Contact Us</h4>
                        <div className="space-y-2 text-sm text-slate-600">
                            <p>123 Wellness Avenue</p>
                            <p>Beverly Hills, CA 90210</p>
                            <p>hello@skinclinic.com</p>
                            <p>+1 (555) 123-4567</p>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-serif font-medium text-slate-900">Explore</h4>
                        <div className="flex flex-col space-y-2 text-sm">
                            <Link to="/clinic" className="text-slate-600 hover:text-sage-600 transition-colors">Our Clinic</Link>
                            <Link to="/about" className="text-slate-600 hover:text-sage-600 transition-colors">About Us</Link>
                            <Link to="/services" className="text-slate-600 hover:text-sage-600 transition-colors">Treatments</Link>
                            <Link to="/shop" className="text-slate-600 hover:text-sage-600 transition-colors">Shop Products</Link>
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-serif font-medium text-slate-900">Stay Updated</h4>
                        <p className="text-sm text-slate-600">Subscribe for beauty tips and exclusive offers.</p>
                        <form className="flex">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 bg-white border border-sage-200 px-4 py-2 text-sm focus:outline-none focus:border-sage-500 rounded-l-md"
                            />
                            <button className="bg-sage-600 text-white px-4 py-2 text-sm font-medium hover:bg-sage-700 transition-colors rounded-r-md">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-sage-200 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <p className="text-xs text-slate-500">
                        &copy; {new Date().getFullYear()} Skin & Beauty Clinic. All rights reserved.
                    </p>
                    <div className="flex space-x-6">
                        <a href="#" className="text-slate-400 hover:text-sage-600 transition-colors"><Instagram size={18} /></a>
                        <a href="#" className="text-slate-400 hover:text-sage-600 transition-colors"><Facebook size={18} /></a>
                        <a href="#" className="text-slate-400 hover:text-sage-600 transition-colors"><Twitter size={18} /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
