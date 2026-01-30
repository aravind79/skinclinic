import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { AnimatePresence, motion } from 'framer-motion';

// Navigation Links
const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Clinic', path: '/clinic' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
];

export const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location.pathname]);

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 py-4 transition-all duration-300 font-sans",
                    isScrolled || isMobileMenuOpen ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-6"
                )}
            >
                <div className="container mx-auto px-6 flex items-center justify-between gap-4">

                    {/* Left Pill: Logo */}
                    <div className="bg-clinic-pill rounded-full px-6 py-3 flex items-center gap-3 min-w-fit">
                        <div className="text-slate-700">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="stroke-current stroke-[1.5]">
                                <path d="M12 3V21M3 12H21M7 7L17 17M7 17L17 7" strokeLinecap="round" strokeLinejoin="round" />
                                <circle cx="12" cy="12" r="3" className="fill-transparent" />
                            </svg>
                        </div>
                        <Link to="/" className="text-lg font-normal text-slate-800 leading-tight">
                            Clinic <br /> <span className="text-slate-600">Beauty</span>
                        </Link>
                    </div>

                    {/* Center Pill: Desktop Navigation */}
                    <nav className="bg-clinic-pill rounded-full px-2 py-2 hidden md:flex items-center gap-1">
                        {navLinks.map((link) => {
                            const isActive = location.pathname === link.path;
                            return (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={cn(
                                        "px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
                                        isActive
                                            ? "bg-clinic-cream text-slate-900 shadow-sm"
                                            : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            )
                        })}
                    </nav>

                    {/* Right Section: Beauty Finds, Cart & Mobile Toggle */}
                    <div className="flex items-center gap-3">
                        {/* Search Pill (Hidden on very small screens if needed, but keeping for now) */}
                        <div className="hidden sm:flex bg-clinic-cream rounded-full pl-6 pr-2 py-1.5 items-center gap-2 group cursor-pointer border border-transparent hover:border-clinic-pill transition-colors">
                            <span className="text-sm text-slate-700">Beauty Finds</span>
                            <button className="p-2 rounded-full hover:bg-white/50 transition-colors">
                                <Search size={18} className="text-slate-600" />
                            </button>
                        </div>

                        {/* Cart Button */}
                        <button className="bg-clinic-pill p-3.5 rounded-full hover:bg-clinic-cream transition-colors relative hidden sm:block">
                            <ShoppingBag size={20} className="text-slate-700" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-clinic-teal rounded-full opacity-0 hover:opacity-100 transition-opacity"></span>
                        </button>

                        {/* Mobile Menu Toggle */}
                        <button
                            className="bg-clinic-pill p-3.5 rounded-full hover:bg-clinic-cream transition-colors md:hidden relative z-50 pointer-events-auto"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? (
                                <X size={20} className="text-slate-900" />
                            ) : (
                                <Menu size={20} className="text-slate-900" />
                            )}
                        </button>
                    </div>

                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-40 bg-white pt-32 px-6 pb-6 md:hidden flex flex-col gap-6 overflow-y-auto"
                    >
                        <nav className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="text-2xl font-serif text-slate-900 py-2 border-b border-slate-100"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>
                        <div className="mt-auto space-y-4">
                            <div className="bg-clinic-pill p-4 rounded-2xl flex items-center justify-between">
                                <span className="text-slate-700 font-medium">Beauty Finds</span>
                                <Search size={20} className="text-slate-600" />
                            </div>
                            <button className="w-full bg-slate-900 text-white py-4 rounded-full text-lg font-medium flex items-center justify-center gap-2">
                                <ShoppingBag size={20} />
                                View Cart
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
