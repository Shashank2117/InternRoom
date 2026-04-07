// <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js"></script>
// <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js"></script>
// <script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.23.5/babel.min.js"></script>
// <script src="https://cdn.tailwindcss.com"></script>
// <script src="https://cdnjs.cloudflare.com/ajax/libs/framer-motion/10.16.4/framer-motion.js"></script>
// <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">

//  <script type="text/babel"> 



import Navbar from "./Components/Navbar";
import AboutPage from "./Components/AboutPage";
import ChatbotPage from "./Components/ChatbotPage";
import HeroSection from "./Components/HeroSection";
import InternshipCarousel from "./Components/InternshipCarousel";
import InternshipDetailsPage from "./Components/InternshipDetailsPage";
import InternshipsPage from "./Components/InternshipsPage";
import LoginPage from "./Components/LoginPage";
import ProfilePage from "./Components/ProfilePage";
import StudentDashboard from "./Components/StudentDashboard";
import CompanyDashboard from "./Components/CompanyDashboard";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";


// Main App Component
const App = () => {
    const [currentPage, setCurrentPage] = useState('home');
    const [isScrolled, setIsScrolled] = useState(false);
    const [userType, setUserType] = useState(null);
    const [selectedInternship, setSelectedInternship] = useState(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return <HeroSection setCurrentPage={setCurrentPage} />;
            case 'login':
                return <LoginPage setCurrentPage={setCurrentPage} setUserType={setUserType} />;
            case 'dashboard':
                return <StudentDashboard setCurrentPage={setCurrentPage} setSelectedInternship={setSelectedInternship} />;
            case 'company-dashboard':
                return <CompanyDashboard setCurrentPage={setCurrentPage} />;
            case 'internships':
                return <InternshipsPage setCurrentPage={setCurrentPage} setSelectedInternship={setSelectedInternship} />;
            case 'internship-details':
                return <InternshipDetailsPage internship={selectedInternship} setCurrentPage={setCurrentPage} />;
            case 'chatbot':
                return <ChatbotPage setCurrentPage={setCurrentPage} />;
            case 'profile':
                return <ProfilePage setCurrentPage={setCurrentPage} />;
            case 'about':
                return <AboutPage setCurrentPage={setCurrentPage} />;
            default:
                return <HeroSection setCurrentPage={setCurrentPage} />;
        }
    };

    return (
        <div>
            <Navbar
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                isScrolled={isScrolled}
                userType={userType}
            />
            {renderPage()}
        </div>
    );
};

export default App;