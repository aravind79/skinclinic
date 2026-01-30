import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
    {
        name: 'Eliza S.',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop',
        text: "This is the space to share a review from one of the business's clients or customers. This is the space to share a review from one of the business's clients or customers."
    },
    {
        name: 'Emi R.',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888&auto=format&fit=crop',
        text: "This is the space to share a review from one of the business's clients or customers. This is the space to share a review from one of the business's clients or customers."
    },
    {
        name: 'Laura M.',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop',
        text: "This is the space to share a review from one of the business's clients or customers. This is the space to share a review from one of the business's clients or customers."
    },
    {
        name: 'Sarah K.',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop',
        text: "This is the space to share a review from one of the business's clients or customers. This is the space to share a review from one of the business's clients or customers."
    }
];

export const Reviews = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16 space-y-2">
                    <h2 className="text-4xl md:text-5xl font-serif text-slate-900">Explore Our Reviews</h2>
                    <div className="flex items-center justify-center gap-2">
                        <div className="flex">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={16} className="fill-clinic-teal text-clinic-teal" />
                            ))}
                        </div>
                        <span className="text-slate-600 text-sm font-medium">Excellent Rating</span>
                    </div>
                </div>

                <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="min-w-[300px] md:min-w-[380px] snap-center bg-clinic-pill p-8 rounded-lg flex flex-col justify-between min-h-[320px]"
                        >
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <img
                                        src={review.image}
                                        alt={review.name}
                                        className="w-16 h-16 rounded-full object-cover grayscale"
                                    />
                                    <h3 className="text-xl font-bold text-slate-900">{review.name}</h3>
                                </div>
                                <p className="text-slate-700 leading-relaxed text-sm">
                                    {review.text}
                                </p>
                            </div>

                            <div className="flex justify-end mt-6">
                                <div className="flex gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={18} className="fill-clinic-teal text-clinic-teal" />
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
