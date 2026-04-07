// Student Dashboard Component

import { useState } from 'react';
import { motion } from 'framer-motion';
import InternshipCarousel from './InternshipCarousel';
import { internshipsData1 } from './internshipsData1';

const StudentDashboard = ({ setCurrentPage, setSelectedInternship }) => {
    const [resumeScore, setResumeScore] = useState(75);

    const stats = [
        { label: 'Profile Views', value: '234', icon: '👁️' },
        { label: 'Applications', value: '12', icon: '📋' },
        { label: 'Saved', value: '8', icon: '❤️' },
        { label: 'Interviews', value: '3', icon: '🎯' }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="font-display font-bold text-4xl mb-2">Welcome back, Alex! 👋</h1>
                    <p className="text-gray-600 mb-8">Here's what's happening with your internship search</p>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                        {stats.map((stat, idx) => (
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

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                        <div className="md:col-span-2 bg-white rounded-xl p-8 shadow-lg">
                            <InternshipCarousel
                                internships={internshipsData1}
                                onCardClick={(internship) => {
                                    setSelectedInternship(internship);
                                    setCurrentPage('internship-details');
                                }}
                            />
                        </div>

                        <div className="space-y-6">
                            <div className="bg-white rounded-xl p-6 shadow-lg">
                                <h3 className="font-bold text-xl mb-4">Resume Score</h3>
                                <div className="relative pt-1">
                                    <div className="flex mb-2 items-center justify-between">
                                        <div>
                                            <span className="text-4xl font-bold gradient-text">{resumeScore}%</span>
                                        </div>
                                    </div>
                                    <div className="overflow-hidden h-4 mb-4 text-xs flex rounded-full bg-purple-100">
                                        <div
                                            style={{ width: `${resumeScore}%` }}
                                            className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-500"
                                        ></div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setCurrentPage('profile')}
                                    className="w-full py-3 bg-purple-100 text-purple-600 font-semibold rounded-lg hover:bg-purple-200 transition-all"
                                >
                                    Improve Score
                                </button>
                            </div>

                            <div className="bg-white rounded-xl p-6 shadow-lg">
                                <h3 className="font-bold text-xl mb-4">Skill Gap Analysis</h3>
                                <div className="space-y-3">
                                    {['React.js', 'TypeScript', 'Node.js'].map((skill, idx) => (
                                        <div key={idx} className="flex items-center justify-between">
                                            <span className="text-gray-700">{skill}</span>
                                            <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-xs">
                                                Learn
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default StudentDashboard;