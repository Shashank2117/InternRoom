// Company Dashboard Component

import { useState } from 'react';
import { motion } from 'framer-motion';

const CompanyDashboard = () => {
    const [showPostForm, setShowPostForm] = useState(false);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h1 className="font-display font-bold text-4xl mb-2">Company Dashboard</h1>
                            <p className="text-gray-600">Manage your internship postings and applicants</p>
                        </div>
                        <button
                            onClick={() => setShowPostForm(true)}
                            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all btn-ripple"
                        >
                            Post New Internship
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                        {[
                            { label: 'Active Postings', value: '8', icon: '📋' },
                            { label: 'Total Applications', value: '234', icon: '📨' },
                            { label: 'Shortlisted', value: '45', icon: '⭐' },
                            { label: 'Hired', value: '12', icon: '✅' }
                        ].map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white rounded-xl p-6 shadow-lg card-hover"
                            >
                                <div className="text-3xl mb-2">{stat.icon}</div>
                                <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                                <div className="text-gray-600 mt-1">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>

                    {showPostForm && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white rounded-xl p-8 shadow-xl mb-8"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="font-bold text-2xl">Post New Internship</h2>
                                <button onClick={() => setShowPostForm(false)} className="text-gray-500 hover:text-gray-700">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Frontend Developer"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Work From Home"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Salary Range</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. ₹ 20,000 - 35,000"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. 6 Months"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                                    <textarea
                                        rows="4"
                                        placeholder="Describe the role and responsibilities..."
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    ></textarea>
                                </div>
                            </div>

                            <div className="flex gap-4 mt-6">
                                <button className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all btn-ripple">
                                    Post Internship
                                </button>
                                <button
                                    onClick={() => setShowPostForm(false)}
                                    className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-all"
                                >
                                    Cancel
                                </button>
                            </div>
                        </motion.div>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default CompanyDashboard;    