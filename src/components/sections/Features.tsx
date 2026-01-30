import React from 'react';
import { Clock, Users, CreditCard, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
    {
        icon: Clock,
        title: '24/7 Patient Care',
        description: 'Always here to support your skin journey with round-the-clock guidance.',
    },
    {
        icon: Users,
        title: 'Expert Team',
        description: 'Board-certified dermatologists and licensed aestheticians dedicated to you.',
    },
    {
        icon: CreditCard,
        title: 'Financial Plans',
        description: 'Flexible payment options and membership plans to suit your budget.',
    },
    {
        icon: Leaf,
        title: 'Holistic Care',
        description: 'integrating medical expertise with wellness practices for total balance.',
    },
];

export const Features = () => {
    return (
        <section className="py-24 bg-sage-50">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="flex flex-col items-center text-center space-y-4"
                        >
                            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-sage-600 shadow-sm mb-2">
                                <feature.icon size={28} strokeWidth={1.5} />
                            </div>
                            <h3 className="text-xl font-serif font-medium text-slate-900">
                                {feature.title}
                            </h3>
                            <p className="text-sm text-slate-600 leading-relaxed max-w-xs">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
