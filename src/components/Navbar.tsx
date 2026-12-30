'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();
    const [prevPathname, setPrevPathname] = useState(pathname);

    // Close mobile menu when route changes
    if (prevPathname !== pathname) {
        setPrevPathname(pathname);
        setIsMobileMenuOpen(false);
    }

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMobileMenuOpen]);

    return (
        <>
            <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
                <div className="max-w-7xl mx-auto px-6 h-28 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-4 relative z-50 group">
                        {/* Circular Logo - Larger */}
                        <div className="relative w-29 h-29 rounded-full overflow-hidden ring-2 ring-neutral-200 group-hover:ring-black transition-all duration-300">
                            <Image
                                src="/logo.jpg"
                                alt="Prabhas Parappur Logo"
                                fill
                                className="object-cover"
                            />
                        </div>
                        {/* Artist Name */}
                        <span className="text-2xl md:text-3xl font-serif font-bold tracking-tight">
                            Prabhas Parappur
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        <NavLink href="/portfolio" active={pathname === '/portfolio'}>Portfolio</NavLink>
                        <NavLink href="/gallery" active={pathname.startsWith('/gallery')}>Gallery</NavLink>

                        <NavLink href="/process" active={pathname === '/process'}>Workshops</NavLink>
                        <NavLink href="/contact" active={pathname === '/contact'}>Contact</NavLink>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden relative z-50 p-2 focus:outline-none"
                        aria-label="Toggle menu"
                    >
                        <div className="w-6 h-5 flex flex-col justify-between">
                            <span
                                className={`w-full h-0.5 bg-neutral-900 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                                    }`}
                            />
                            <span
                                className={`w-full h-0.5 bg-neutral-900 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''
                                    }`}
                            />
                            <span
                                className={`w-full h-0.5 bg-neutral-900 transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                                    }`}
                            />
                        </div>
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Mobile Menu Panel */}
            <div
                className={`fixed top-0 right-0 h-full w-[80%] max-w-sm bg-white z-40 md:hidden transform transition-transform duration-300 ease-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <div className="flex flex-col pt-28 px-8 space-y-6">
                    <MobileNavLink href="/portfolio" active={pathname === '/portfolio'}>
                        Portfolio
                    </MobileNavLink>
                    <MobileNavLink href="/gallery" active={pathname.startsWith('/gallery')}>
                        Gallery
                    </MobileNavLink>

                    <MobileNavLink href="/process" active={pathname === '/process'}>
                        Workshops
                    </MobileNavLink>
                    <MobileNavLink href="/contact" active={pathname === '/contact'}>
                        Contact
                    </MobileNavLink>
                </div>
            </div>
        </>
    );
}

function NavLink({ href, children, active }: { href: string; children: React.ReactNode; active: boolean }) {
    return (
        <Link
            href={href}
            className={`text-sm font-medium transition-colors tracking-wide uppercase relative group ${active ? 'text-black' : 'text-neutral-600 hover:text-black'
                }`}
        >
            {children}
            <span
                className={`absolute -bottom-1 left-0 h-0.5 bg-black transition-all duration-300 ${active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
            />
        </Link>
    );
}

function MobileNavLink({ href, children, active }: { href: string; children: React.ReactNode; active: boolean }) {
    return (
        <Link
            href={href}
            className={`text-2xl font-serif font-semibold transition-colors ${active ? 'text-black' : 'text-neutral-400 hover:text-black'
                }`}
        >
            {children}
        </Link>
    );
}
