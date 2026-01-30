import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, ScanLine, Sun, Droplets } from 'lucide-react';
import { BeforeAfterSlider } from '../ui/BeforeAfterSlider';

export const SkinAnalysis = () => {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

                    {/* Left Side: Image Composition */}
                    <div className="w-full lg:w-1/2 relative">
                        <div className="grid grid-cols-2 gap-4">
                            {/* Main Face Image */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="col-span-1 row-span-2"
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop"
                                    alt="Skin Analysis"
                                    className="w-full h-[400px] object-cover rounded-2xl shadow-sm"
                                />
                            </motion.div>

                            {/* Badge 1 - Hydration */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2, duration: 0.6 }}
                                className="col-span-1 bg-clinic-pill p-3 rounded-lg flex items-center gap-2 self-end shadow-sm"
                            >
                                <Droplets size={16} className="text-slate-600" />
                                <span className="text-xs font-medium text-slate-700">Checks Skin Hydration Levels</span>
                            </motion.div>

                            {/* Split Face / Analysis Image */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3, duration: 0.6 }}
                                className="col-span-1 row-span-2"
                            >
                                <BeforeAfterSlider
                                    baseImage="https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=2073&auto=format&fit=crop"
                                    altText="Texture Analysis"
                                    className="w-full h-[400px] rounded-2xl shadow-sm"
                                />
                            </motion.div>
                        </div>

                        {/* Additional Floating Badges absolute positioned contextually if needed, but grid is cleaner for responsive */}
                        <div className="absolute top-1/2 -left-4 -translate-y-1/2 space-y-4 hidden xl:block">
                            <div className="bg-clinic-pill/90 backdrop-blur-sm p-4 rounded-xl flex items-center gap-3 shadow-sm w-64 transform -rotate-2">
                                <ScanLine size={20} className="text-slate-600" />
                                <span className="text-sm text-slate-700">Visible Skin Texture & Pores</span>
                            </div>
                            <div className="bg-clinic-pill/90 backdrop-blur-sm p-4 rounded-xl flex items-center gap-3 shadow-sm w-64 transform rotate-2 ml-4">
                                <Sun size={20} className="text-slate-600" />
                                <span className="text-sm text-slate-700">Detects Early Sun Damage</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Content */}
                    <div className="w-full lg:w-1/2 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-4xl md:text-5xl font-serif text-slate-900 leading-tight mb-6">
                                Skin Analysis Test
                            </h2>
                            <p className="text-lg text-slate-600 leading-relaxed mb-8 font-light">
                                Our Advanced Skin Analysis Test provides a detailed insight into your skin's health, identifying concerns and helping you choose the most effective treatments.
                            </p>

                            <div className="space-y-4 mb-10">
                                {[
                                    "Measures moisture content to prevent dryness",
                                    "Identifies roughness, congestion, and pore size",
                                    "Detects early signs of hyperpigmentation"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <div className="mt-1 w-5 h-5 rounded-full border border-slate-300 flex items-center justify-center flex-shrink-0">
                                            <Check size={12} className="text-slate-600" />
                                        </div>
                                        <p className="text-slate-700">{item}</p>
                                    </div>
                                ))}
                            </div>

                            <button className="bg-clinic-teal text-white px-8 py-4 rounded-[4px] text-sm font-medium hover:bg-clinic-teal/90 transition-all duration-300 flex items-center gap-2 group">
                                Book Skin Test Now
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};
