import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const ContactSection = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission logic here
        console.log('Form submitted:', formData);
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({ name: '', email: '', phone: '', message: '' });
    };

    return (
        <section className="py-24 bg-clinic-bg" id="contact">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Left Side: Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl font-serif text-slate-900 mb-6">Get in Touch</h2>
                        <p className="text-slate-600 mb-10">
                            Have questions or want to book a consultation? We're here to help you on your skin journey.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Name *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-clinic-teal/20 focus:border-clinic-teal transition-all"
                                        placeholder="Jane Doe"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-clinic-teal/20 focus:border-clinic-teal transition-all"
                                        placeholder="jane@example.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Phone</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-clinic-teal/20 focus:border-clinic-teal transition-all"
                                    placeholder="+1 (555) 000-0000"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows={4}
                                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-clinic-teal/20 focus:border-clinic-teal transition-all resize-none"
                                    placeholder="How can we help you?"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-clinic-teal text-white font-medium py-4 rounded-lg hover:bg-clinic-teal/90 transition-colors shadow-sm"
                            >
                                Send Message
                            </button>
                        </form>
                    </motion.div>

                    {/* Right Side: Map & Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-10"
                    >
                        {/* Map */}
                        <div className="w-full h-[300px] bg-slate-100 rounded-2xl overflow-hidden shadow-sm">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387190.2798902705!2d-74.2598687258925!3d40.697670067823786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2suk!4v1645564756836!5m2!1sen!2suk"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                                title="Clinic Location"
                            ></iframe>
                        </div>

                        {/* Info Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
                                <div className="p-3 bg-clinic-pill rounded-full text-clinic-teal">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <h3 className="font-serif text-lg text-slate-900 mb-1">Visit Us</h3>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        123 Skin Avenue<br />
                                        New York, NY 10012
                                    </p>
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
                                <div className="p-3 bg-clinic-pill rounded-full text-clinic-teal">
                                    <Clock size={20} />
                                </div>
                                <div>
                                    <h3 className="font-serif text-lg text-slate-900 mb-1">Opening Hours</h3>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        Mon - Fri: 9am - 7pm<br />
                                        Sat: 10am - 5pm
                                    </p>
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
                                <div className="p-3 bg-clinic-pill rounded-full text-clinic-teal">
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <h3 className="font-serif text-lg text-slate-900 mb-1">Call Us</h3>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        +1 (555) 123-4567<br />
                                        +1 (555) 987-6543
                                    </p>
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
                                <div className="p-3 bg-clinic-pill rounded-full text-clinic-teal">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <h3 className="font-serif text-lg text-slate-900 mb-1">Email Us</h3>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        hello@skinclinic.com<br />
                                        support@skinclinic.com
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
