// Internship Carousel Component

import { useState, useRef } from 'react';
import InternshipCard from './InternshipCard';

const InternshipCarousel = ({ internships, onCardClick }) => {
    const scrollRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const scrollAmount = 400;
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    const handleScroll = () => {
        if (scrollRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
            setCanScrollLeft(scrollLeft > 0);
            setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
        }
    };

    return (
        <div className="relative">
            <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-bold text-3xl">
                    Recommended for you
                    <span className="block text-lg text-gray-500 font-normal">as per your preferences</span>
                </h2>

                <div className="flex gap-2">
                    <button
                        onClick={() => scroll('left')}
                        disabled={!canScrollLeft}
                        className={`p-3 rounded-full border-2 transition-all ${canScrollLeft
                                ? 'border-purple-600 text-purple-600 hover:bg-purple-50'
                                : 'border-gray-300 text-gray-300 cursor-not-allowed'
                            }`}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button
                        onClick={() => scroll('right')}
                        disabled={!canScrollRight}
                        className={`p-3 rounded-full border-2 transition-all ${canScrollRight
                                ? 'border-purple-600 text-purple-600 hover:bg-purple-50'
                                : 'border-gray-300 text-gray-300 cursor-not-allowed'
                            }`}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>

            <div
                ref={scrollRef}
                onScroll={handleScroll}
                className="flex gap-6 overflow-x-auto scroll-carousel pb-4"
            >
                {internships.map((internship) => (
                    <InternshipCard
                        key={internship.id}
                        internship={internship}
                        onClick={() => onCardClick(internship)}
                    />
                ))}
            </div>
        </div>
    );
};

export default InternshipCarousel;