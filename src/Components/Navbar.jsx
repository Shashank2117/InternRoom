import React, { useState } from 'react';

const Navbar = ({ currentPage, setCurrentPage, isScrolled, userType }) => {
    const [showNotifications, setShowNotifications] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const notifications = [
        { id: 1, text: "New internship matches your profile", time: "2h ago" },
        { id: 2, text: "Application received for Frontend Developer", time: "5h ago" },
        { id: 3, text: "Complete your profile to get better matches", time: "1d ago" }
    ];

    const pages = ['home', 'internships', 'about', 'profile'];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-light shadow-lg' : 'glass'}`}>
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* LOGO */}
                <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                        <span className="text-white font-bold text-xl">IR</span>
                    </div>
                    <span className="font-display font-bold text-xl gradient-text">InternRoom</span>
                </div>

                {/* DESKTOP MENU */}
                <div className="hidden md:flex items-center space-x-8">
                    {pages.map(page => (
                        <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`font-medium capitalize transition-all ${
                                currentPage === page
                                    ? 'text-purple-600'
                                    : 'text-gray-700 hover:text-purple-600'
                            }`}
                        >
                            {page}
                        </button>
                    ))}
                </div>

                {/* RIGHT SIDE */}
                <div className="flex items-center space-x-4">

                    {/* DESKTOP ONLY FEATURES */}
                    {userType && (
                        <div className="hidden md:flex items-center space-x-4">

                            {/* CHATBOT */}
                            <button
                                onClick={() => setCurrentPage('chatbot')}
                                className="p-2 rounded-lg hover:bg-purple-100"
                            >
                                💬
                            </button>

                            {/* NOTIFICATIONS */}
                            <div className="relative">
                                <button
                                    onClick={() => setShowNotifications(!showNotifications)}
                                    className="p-2 rounded-lg hover:bg-purple-100 relative"
                                >
                                    🔔
                                </button>

                                {showNotifications && (
                                    <div className="bg-white absolute right-0 mt-2 w-80 rounded-xl shadow-xl p-4">
                                        <h3 className="font-semibold text-lg mb-3">Notifications</h3>
                                        {notifications.map(notif => (
                                            <div key={notif.id} className="p-3 bg-gray-100 rounded-xl mb-2">
                                                <p className="text-sm text-gray-800">{notif.text}</p>
                                                <span className="text-xs text-gray-500">{notif.time}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* DASHBOARD */}
                            <button
                                onClick={() =>
                                    setCurrentPage(userType === 'student' ? 'dashboard' : 'company-dashboard')
                                }
                                className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium"
                            >
                                Dashboard
                            </button>
                        </div>
                    )}

                    {!userType && (
                        <div className="hidden md:block">
                            <button
                                onClick={() => setCurrentPage('login')}
                                className="px-6 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium"
                            >
                                Get Started
                            </button>
                        </div>
                    )}

                    {/* MOBILE HAMBURGER */}
                    <button
                        className="md:hidden p-2 rounded-lg hover:bg-gray-200"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        ☰
                    </button>
                </div>
            </div>

            {/* MOBILE MENU */}
            {menuOpen && (
                <div className="md:hidden bg-white shadow-lg px-6 py-4">

                    {pages.map(page => (
                        <button
                            key={page}
                            onClick={() => {
                                setCurrentPage(page);
                                setMenuOpen(false);
                            }}
                            className="block w-full text-left py-2 capitalize text-gray-700 hover:text-purple-600"
                        >
                            {page}
                        </button>
                    ))}

                    {userType && (
                        <>
                            <button
                                onClick={() => {
                                    setCurrentPage('chatbot');
                                    setMenuOpen(false);
                                }}
                                className="block w-full text-left py-2"
                            >
                                Chatbot
                            </button>

                            <button
                                onClick={() => {
                                    setCurrentPage(userType === 'student' ? 'dashboard' : 'company-dashboard');
                                    setMenuOpen(false);
                                }}
                                className="block w-full text-left py-2 text-purple-600 font-semibold"
                            >
                                Dashboard
                            </button>
                        </>
                    )}

                    {!userType && (
                        <button
                            onClick={() => {
                                setCurrentPage('login');
                                setMenuOpen(false);
                            }}
                            className="w-full mt-3 py-2 bg-purple-600 text-white rounded-lg"
                        >
                            Get Started
                        </button>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;