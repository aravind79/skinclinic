import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const About = () => {
    return (
        <section className="py-24 bg-beige-50">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Image */}
                    <div className="w-full lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-sage-200 rounded-lg z-0" />
                            <img
                                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop"
                                alt="Clinic Interior"
                                className="relative z-10 w-full rounded-lg shadow-sm"
                            />
                        </motion.div>
                    </div>

                    {/* Content */}
                    <div className="w-full lg:w-1/2 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-4xl md:text-5xl font-serif text-slate-900 leading-tight mb-6">
                                Our Skin Story
                            </h2>
                            <p className="text-lg text-slate-600 leading-relaxed mb-6 font-light">
                                We believe that skincare is not just about aesthetics—it's about health, confidence, and self-care. founded by Dr. Sarah Mitchell, our clinic bridges the gap between holistic wellness and medical-grade dermatology.
                            </p>
                            <p className="text-slate-600 leading-relaxed mb-8">
                                Every treatment is tailored to your unique skin profile, ensuring that you walk out not just glowing, but deeply nourished and understood.
                            </p>

                            <Link
                                to="/about"
                                className="inline-flex items-center text-sage-600 font-medium hover:text-sage-700 transition-colors group"
                            >
                                Read Our Full Story
                                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};
