// Internship Details Page Component

import { useState } from 'react';
import { motion } from 'framer-motion';

const InternshipDetailsPage = ({ internship, setCurrentPage }) => {
    const [showSuccess, setShowSuccess] = useState(false);

    const handleApply = () => {
        setShowSuccess(true);
        setTimeout(() => {
            setShowSuccess(false);
            setCurrentPage('dashboard');
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-24 pb-12">
            <div className="max-w-5xl mx-auto px-6">
                <button
                    onClick={() => setCurrentPage('dashboard')}
                    className="flex items-center gap-2 text-purple-600 mb-6 hover:underline"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Dashboard
                </button>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl shadow-xl p-8"
                >
                    {internship.activelyHiring && (
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-600 rounded-full mb-6">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                            Actively hiring
                        </div>
                    )}

                    <h1 className="font-display font-bold text-4xl mb-2">{internship.title}</h1>
                    <p className="text-xl text-gray-600 mb-8">{internship.company}</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-xl">
                            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            </svg>
                            <div>
                                <div className="text-sm text-gray-600">Location</div>
                                <div className="font-semibold">{internship.location}</div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-xl">
                            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <div>
                                <div className="text-sm text-gray-600">Salary</div>
                                <div className="font-semibold">{internship.salary}</div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-xl">
                            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <div>
                                <div className="text-sm text-gray-600">Duration</div>
                                <div className="font-semibold">{internship.duration}</div>
                            </div>
                        </div>
                    </div>

                    <div className="mb-8">
                        <h2 className="font-bold text-2xl mb-4">About the Role</h2>
                        <p className="text-gray-700 leading-relaxed">{internship.description}</p>
                    </div>

                    <div className="mb-8">
                        <h2 className="font-bold text-2xl mb-4">Required Skills</h2>
                        <div className="flex flex-wrap gap-3">
                            {internship.skills.map((skill, idx) => (
                                <span
                                    key={idx}
                                    className="px-4 py-2 bg-purple-100 text-purple-600 rounded-full font-medium"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <button
                            onClick={handleApply}
                            className="flex-1 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-2xl transition-all btn-ripple"
                        >
                            Apply Now
                        </button>
                        <button className="px-6 py-4 border-2 border-purple-600 text-purple-600 font-semibold rounded-xl hover:bg-purple-50 transition-all">
                            Save
                        </button>
                    </div>
                </motion.div>

                {showSuccess && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
                    >
                        <div className="bg-white rounded-2xl p-8 text-center max-w-md">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-2xl mb-2">Application Submitted!</h3>
                            <p className="text-gray-600">We'll notify you when the company reviews your application.</p>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default InternshipDetailsPage;