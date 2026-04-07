// Hero Section Component

import { motion } from "framer-motion";

const HeroSection = ({ setCurrentPage }) => {
    return (
        <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-0">
            <div className="max-w-7xl mx-auto px-6 py-20 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-block mb-4 px-4 py-2 bg-purple-100 rounded-full">
                        <span className="text-purple-600 font-medium">🚀 AI-Powered Platform</span>
                    </div>

                    <h1 className="font-display font-bold text-6xl md:text-7xl mb-6 leading-tight">
                        Find Your Perfect<br />
                        <span className="gradient-text">Internship with AI</span>
                    </h1>

                    <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                        Upload your resume and let AI recommend the best internships for you.
                        Get personalized matches based on your skills and interests.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => setCurrentPage('login')}
                            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-2xl transition-all btn-ripple"
                        >
                            Get Started Free
                        </button>
                        <button
                            onClick={() => setCurrentPage('chatbot')}
                            className="px-8 py-4 border-2 border-purple-600 text-purple-600 font-semibold rounded-xl hover:bg-purple-200 transition-all"
                        >
                            AI Career Help
                        </button>
                    </div>

                    <div className="mt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
                        {[
                            { number: '10K+', label: 'Internships' },
                            { number: '50K+', label: 'Students' },
                            { number: '95%', label: 'Success Rate' }
                        ].map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 * idx, duration: 0.6 }}
                                className="text-center"
                            >
                                <div className="font-display font-bold text-4xl gradient-text">{stat.number}</div>
                                <div className="text-gray-600 mt-2">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <div className="mt-20 animate-float">
                    <div className="bg-white rounded-2xl shadow-2xl shadow-black p-6 max-w-4xl mx-auto">
                        <h2 className="text-2xl font-bold mb-4">Dashboard</h2>

                        <div className="grid grid-cols-3 gap-4">
                            <div className="p-4 bg-blue-200 rounded-xl border border-black">
                                <p className="text-lg font-semibold">Applications</p>
                                <p className="text-2xl font-bold">12</p>
                            </div>

                            <div className="p-4 bg-purple-200 rounded-xl border border-black">
                                <p className="text-lg font-semibold">Interviews</p>
                                <p className="text-2xl font-bold">5</p>
                            </div>

                            <div className="p-4 bg-green-200 rounded-xl border border-black">
                                <p className="text-lg font-semibold">Offers</p>
                                <p className="text-2xl font-bold">2</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;

{/* <img
                        src="data:image/svg+xml,%3Csvg width='800' height='400' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='800' height='400' fill='%23f0f0f0' rx='20'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='24' fill='%23999' text-anchor='middle' dy='.3em'%3EDashboard Preview%3C/text%3E%3C/svg%3E"
                        alt="Dashboard Preview"
                        className="rounded-2xl shadow-2xl"
                    /> */}