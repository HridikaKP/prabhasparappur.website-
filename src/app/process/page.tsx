import Image from 'next/image';

export default function Process() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-20">
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Workshops & Demonstrations</h1>
            <p className="text-xl text-neutral-600 mb-16 max-w-3xl">
                Sharing knowledge and inspiring the next generation of artists through interactive workshops and live painting demonstrations.
            </p>

            {/* Workshop Session 1 */}
            <div className="mb-20">
                <div className="mb-8">
                    <h2 className="text-3xl font-serif font-bold mb-3">Gallery Workshop & Demonstration</h2>
                    <p className="text-neutral-600">
                        Interactive art education session featuring live watercolor painting demonstration and student engagement at the gallery.
                    </p>
                </div>

                {/* Image Grid for this session - 6 images */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {/* Image 1 */}
                    <div className="group relative aspect-[4/3] bg-neutral-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                        <Image
                            src="/workshops/demo1.jpg"
                            alt="Live watercolor painting demonstration"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                            <p className="text-sm text-white/90">Live painting demonstration</p>
                        </div>
                    </div>

                    {/* Image 2 */}
                    <div className="group relative aspect-[4/3] bg-neutral-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                        <Image
                            src="/workshops/demo2.jpg"
                            alt="Students attending workshop in gallery"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                            <p className="text-sm text-white/90">Students attending the session</p>
                        </div>
                    </div>

                    {/* Image 3 */}
                    <div className="group relative aspect-[4/3] bg-neutral-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                        <Image
                            src="/workshops/demo3.jpg"
                            alt="Teaching watercolor techniques"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                            <p className="text-sm text-white/90">Explaining techniques and concepts</p>
                        </div>
                    </div>

                    {/* Image 4 */}
                    <div className="group relative aspect-[4/3] bg-neutral-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                        <Image
                            src="/workshops/demo4.jpg"
                            alt="Interactive discussion with students"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                            <p className="text-sm text-white/90">Interactive Q&A session</p>
                        </div>
                    </div>

                    {/* Image 5 - Bengaluru Art Symphony */}
                    <div className="group relative aspect-[4/3] bg-neutral-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                        <Image
                            src="/workshops/bengaluru-art-symphony.jpg"
                            alt="Bengaluru Art Symphony participating artists"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                            <p className="text-sm text-white/90">Workshop Demonstration & Classes</p>
                        </div>
                    </div>

                    {/* Image 6 - Exhibition Display */}
                    <div className="group relative aspect-[4/3] bg-neutral-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                        <Image
                            src="/workshops/demo6.jpg"
                            alt="Exhibition display with artworks"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                            <p className="text-sm text-white/90">Exhibition artwork display</p>
                        </div>
                    </div>
                </div>

                {/* Session Details - Enhanced */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="group relative bg-gradient-to-br from-neutral-50 to-white p-8 rounded-2xl border border-neutral-200 hover:border-neutral-300 transition-all duration-300 hover:shadow-xl">
                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-500 to-blue-600 rounded-l-2xl"></div>
                        <div className="mb-3">
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <h4 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-2">Session Type</h4>
                        </div>
                        <p className="text-lg font-semibold text-neutral-800">Live Demonstration & Workshop</p>
                    </div>

                    <div className="group relative bg-gradient-to-br from-neutral-50 to-white p-8 rounded-2xl border border-neutral-200 hover:border-neutral-300 transition-all duration-300 hover:shadow-xl">
                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-500 to-purple-600 rounded-l-2xl"></div>
                        <div className="mb-3">
                            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                                </svg>
                            </div>
                            <h4 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-2">Focus</h4>
                        </div>
                        <p className="text-lg font-semibold text-neutral-800">Watercolor Techniques & Landscape Painting</p>
                    </div>

                    <div className="group relative bg-gradient-to-br from-neutral-50 to-white p-8 rounded-2xl border border-neutral-200 hover:border-neutral-300 transition-all duration-300 hover:shadow-xl">
                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-amber-500 to-amber-600 rounded-l-2xl"></div>
                        <div className="mb-3">
                            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <h4 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-2">Audience</h4>
                        </div>
                        <p className="text-lg font-semibold text-neutral-800">Students & Art Enthusiasts</p>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className="border-t border-neutral-200 my-20"></div>

            {/* About Workshops Section */}
            <div className="mb-20">
                <h2 className="text-3xl font-serif font-bold mb-8">Teaching & Sharing Knowledge</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Workshop Focus</h3>
                        <p className="text-neutral-700 mb-6">
                            I conduct interactive workshops and live demonstrations focused on watercolor painting techniques,
                            landscape composition, and artistic expression. These sessions are designed to inspire and educate
                            artists of all skill levels.
                        </p>
                        <ul className="space-y-2 text-neutral-600">
                            <li className="flex items-start gap-2">
                                <span className="text-black mt-1">•</span>
                                <span>Watercolor techniques and color theory</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-black mt-1">•</span>
                                <span>Landscape painting and composition</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-black mt-1">•</span>
                                <span>Live painting demonstrations</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-black mt-1">•</span>
                                <span>Interactive Q&A sessions</span>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Available Programs</h3>
                        <p className="text-neutral-700 mb-6">
                            I offer various educational programs for schools, art institutions, and community groups.
                            Each session is tailored to the audience&apos;s skill level and interests.
                        </p>
                        <div className="bg-neutral-50 p-6 rounded-lg">
                            <h4 className="font-semibold mb-3">Interested in a Workshop?</h4>
                            <p className="text-sm text-neutral-600 mb-4">
                                Contact me to discuss organizing a workshop or demonstration for your institution or group.
                            </p>
                            <a
                                href="/contact"
                                className="inline-block px-6 py-3 bg-black text-white rounded-full hover:bg-neutral-800 transition-colors"
                            >
                                Get in Touch
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
