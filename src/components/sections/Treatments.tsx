import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const treatments = [
    {
        category: 'Clinical Facials',
        title: 'Radiant Glow Facial',
        price: '$120',
        image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1000',
        description: 'A customized treatment to restore hydration and luminosity.',
    },
    {
        category: 'Clinical Facials',
        title: 'Deep Pore Cleanse',
        price: '$95',
        image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=1000',
    },
    {
        id: 2,
        category: 'Skin Rejuvenation',
        title: 'LED Light Therapy',
        price: '£85',
        description: 'Non-invasive treatment using LED light to boost collagen and treat acne.',
        image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000',
    },
    {
        id: 3,
        category: 'Body Treatments',
        title: 'Full Body Massage',
        price: '£120',
        description: 'Relaxing massage therapy to relieve tension and improve circulation.',
        image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1000',
    },
    {
        id: 4,
        category: 'Clinical Facials',
        title: 'Chemical Peel',
        price: '£150',
        description: 'Exfoliating treatment to improve skin texture and reduce Hyperpigmentation.',
        image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=1000',
    },
    {
        id: 5,
        category: 'Skin Rejuvenation',
        title: 'Microneedling',
        price: '£200',
        description: 'Collagen induction therapy for scarring, fine lines, and texture.',
        image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=1000',
    },
    {
        id: 6,
        category: 'Body Treatments',
        title: 'Body Scrub & Wrap',
        price: '£110',
        description: 'Exfoliating body scrub followed by a hydrating wrap for soft skin.',
        image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=1000',
    },
];

const categories = ['All', 'Clinical Facials', 'Skin Rejuvenation', 'Body Treatments'];

export const Treatments = () => {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredTreatments = activeCategory === 'All'
        ? treatments
        : treatments.filter(t => t.category === activeCategory);

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-4xl font-serif text-slate-900">Curated Treatments</h2>
                    <p className="text-slate-600 max-w-xl mx-auto">
                        Discover our range of scientifically advanced and holistically grounded treatments designed for visible results.
                    </p>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === category
                                ? 'bg-sage-600 text-white shadow-md'
                                : 'bg-beige-100 text-slate-600 hover:bg-beige-200'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence>
                        {filteredTreatments.map((treatment) => (
                            <motion.div
                                layout
                                key={treatment.title}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="group cursor-pointer"
                            >
                                <div className="relative overflow-hidden mb-4 rounded-lg shadow-sm">
                                    <img
                                        src={treatment.image}
                                        alt={treatment.title}
                                        className="w-full h-80 object-cover transform group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-slate-900 shadow-sm">
                                        {treatment.price}
                                    </div>
                                </div>
                                <h3 className="text-xl font-serif font-medium text-slate-900 group-hover:text-sage-600 transition-colors">
                                    {treatment.title}
                                </h3>
                                <p className="text-sm text-slate-500 mt-2">
                                    {treatment.description}
                                </p>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};
