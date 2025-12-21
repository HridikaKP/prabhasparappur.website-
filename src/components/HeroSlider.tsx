'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const slides = [
    // Placeholder images - You can replace these with your own slider images later
    "/photos/0e770605-dfd6-4046-a566-29ca2919cb03.jpg",
    "/photos/0fa8981d-3771-461a-a8b2-d81075bc30ee.jpg",
    "/photos/3267dfce-853c-4240-b23a-b04966877183.jpg",
    "/photos/3b41b1c2-1e0f-41ac-a0e8-b76702f7b143.jpg",
];

export default function HeroSlider() {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000); // Change slide every 5 seconds

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative h-screen w-full overflow-hidden">
            {/* Background Slides */}
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'
                        }`}
                >
                    <Image
                        src={slide}
                        alt={`Slide ${index + 1}`}
                        fill
                        className="object-cover"
                        priority={index === 0}
                    />
                    {/* Dark Overlay for better text readability */}
                    <div className="absolute inset-0 bg-black/40" />
                </div>
            ))}

            {/* Content Overlay */}
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6 text-white z-10">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 tracking-tight drop-shadow-lg animate-fade-in-up">
                    Prabhas Parappur
                </h1>
                <h2 className="text-2xl md:text-4xl font-serif font-bold mb-6 tracking-tight drop-shadow-md animate-fade-in-up delay-100">
                    Visual Storyteller
                </h2>
                <p className="text-lg md:text-xl text-neutral-200 max-w-2xl mb-10 font-light leading-relaxed drop-shadow-md animate-fade-in-up delay-200">
                    Self-taught artist exploring the boundaries of imagination through digital and traditional media.
                </p>
                <div className="flex gap-4 animate-fade-in-up delay-300">
                    <Link
                        href="/portfolio"
                        className="px-8 py-3 bg-white text-black rounded-full font-medium hover:bg-neutral-200 transition-colors"
                    >
                        View Work
                    </Link>
                    <Link
                        href="/about"
                        className="px-8 py-3 border border-white text-white rounded-full font-medium hover:bg-white/10 transition-colors"
                    >
                        About Me
                    </Link>
                </div>
            </div>

            {/* Slide Indicators */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-10">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}
