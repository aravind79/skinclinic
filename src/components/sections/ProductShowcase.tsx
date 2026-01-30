import React from 'react';
import { motion } from 'framer-motion';

const products = [
    {
        name: 'Milky Jelly',
        price: '£69.99',
        image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=1760&auto=format&fit=crop', // Woman Face / Product
        bgColor: 'bg-blue-50'
    },
    {
        name: 'Toner Solution',
        price: '£69.99',
        image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=1887&auto=format&fit=crop', // Distinct Bottle
        bgColor: 'bg-yellow-50'
    },
    {
        name: 'Milky Primer',
        price: '£69.99',
        image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1887&auto=format&fit=crop', // Cream/Texture
        bgColor: 'bg-pink-50'
    },
    {
        name: 'Hydro C Face Oil',
        price: '£99.99',
        image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?fm=jpg&q=60&w=3000&auto=format&fit=crop', // Clear/White Oil Bottle
        bgColor: 'bg-stone-50'
    },
    {
        name: 'Clear Soap',
        price: '£69.99',
        image: 'https://images.unsplash.com/photo-1584305574219-59849682fdc1?fm=jpg&q=60&w=3000&auto=format&fit=crop', // Soap bar explicit
        bgColor: 'bg-orange-50'
    }
];

export const ProductShowcase = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl font-serif text-slate-900 mb-12 hidden">Featured Products</h2>
                {/* Title hidden to match screenshot style which seems to just show products? 
            Or maybe it's "Beauty Finds"? Staying minimal based on screenshot 2. */}

                <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide">
                    {products.map((product, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="min-w-[280px] md:min-w-[320px] snap-center"
                        >
                            <div className={`h-[400px] w-full ${product.bgColor} rounded-[2.5rem] overflow-hidden mb-4 relative group`}>
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                            <div className="flex justify-between items-center px-2">
                                <h3 className="font-medium text-slate-900 text-lg">{product.name}</h3>
                                <span className="text-slate-600 font-medium">{product.price}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
