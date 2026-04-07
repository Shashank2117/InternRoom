// Internships Listing Page Component

import { useState } from 'react';
import { motion } from 'framer-motion';
import InternshipCard from './InternshipCard';
import { internshipsData1 } from './internshipsData1';

const InternshipsPage = ({ setCurrentPage, setSelectedInternship }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedFilter, setSelectedFilter] = useState('all');

    const filteredInternships = internshipsData1.filter(internship => {
        const matchesSearch = internship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            internship.company.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = selectedFilter === 'all' ||
            (selectedFilter === 'remote' && internship.location === 'Work From Home') ||
            (selectedFilter === 'active' && internship.activelyHiring);
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-12 pb-12">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="font-display font-bold text-4xl mb-8">Browse Internships</h1>

                    <div className="bg-white rounded-xl p-6 shadow-lg mb-8">
                        <div className="flex flex-col md:flex-row gap-4">
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search internships..."
                                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setSelectedFilter('all')}
                                    className={`px-6 py-3 rounded-lg font-medium transition-all ${selectedFilter === 'all'
                                            ? 'bg-purple-600 text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                >
                                    All
                                </button>
                                <button
                                    onClick={() => setSelectedFilter('remote')}
                                    className={`px-6 py-3 rounded-lg font-medium transition-all ${selectedFilter === 'remote'
                                            ? 'bg-purple-600 text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                >
                                    Remote
                                </button>
                                <button
                                    onClick={() => setSelectedFilter('active')}
                                    className={`px-6 py-3 rounded-lg font-medium transition-all ${selectedFilter === 'active'
                                            ? 'bg-purple-600 text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                >
                                    Active Hiring
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredInternships.map((internship, idx) => (
                            <motion.div
                                key={internship.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <InternshipCard
                                    internship={internship}
                                    onClick={() => {
                                        setSelectedInternship(internship);
                                        setCurrentPage('internship-details');
                                    }}
                                />
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default InternshipsPage;