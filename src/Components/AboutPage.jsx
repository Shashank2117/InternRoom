// About Page Component

import { motion } from 'framer-motion';

const AboutPage = ({ currentPage, setCurrentPage, isScrolled, userType }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-24 pb-12">
            <div className="max-w-5xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="font-display font-bold text-5xl mb-6 text-center gradient-text">About InternRoom</h1>
                    <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
                        We're revolutionizing the way students discover and apply for internships using the power of AI.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                        {[
                            {
                                title: 'Our Mission',
                                content: 'To connect every student with their dream internship through intelligent matching and personalized recommendations.',
                                icon: '🎯'
                            },
                            {
                                title: 'AI-Powered Matching',
                                content: 'Our advanced algorithms analyze your skills, interests, and goals to find the perfect internships for you.',
                                icon: '🤖'
                            },
                            {
                                title: 'For Students',
                                content: 'Get instant resume feedback, skill gap analysis, and career guidance from our AI assistant.',
                                icon: '🎓'
                            },
                            {
                                title: 'For Companies',
                                content: 'Find the right talent quickly with our intelligent applicant screening and matching system.',
                                icon: '🏢'
                            }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white rounded-xl p-8 shadow-lg card-hover"
                            >
                                <div className="text-5xl mb-4">{item.icon}</div>
                                <h3 className="font-bold text-2xl mb-3">{item.title}</h3>
                                <p className="text-gray-600">{item.content}</p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-12 text-center text-white">
                        <h2 className="font-display font-bold text-3xl mb-4">Ready to Get Started?</h2>
                        <p className="text-xl mb-8 opacity-90">Join thousands of students finding their perfect internship</p>
                        <button className="px-8 py-4 bg-white text-purple-600 font-semibold rounded-xl hover:shadow-2xl transition-all btn-ripple"
                            onClick={() => setCurrentPage('login')}
                        >
                            Sign Up Now
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default AboutPage;