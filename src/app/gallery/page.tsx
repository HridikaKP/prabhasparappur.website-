'use client';
import Link from 'next/link';
import Image from 'next/image';
import { projects } from '@/data/projects';
import { useState, useMemo } from 'react';

// Group projects by category
const getProjectsByCategory = () => {
    const categories: { [key: string]: typeof projects } = {};

    projects.forEach((project) => {
        if (!categories[project.category]) {
            categories[project.category] = [];
        }
        categories[project.category].push(project);
    });

    return categories;
};

export default function Gallery() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFilter, setSelectedFilter] = useState<string>('all');
    const categorizedProjects = getProjectsByCategory();
    const allCategories = Object.keys(categorizedProjects);

    // Filter categories based on search and filter
    const filteredCategories = useMemo(() => {
        let filtered = { ...categorizedProjects };

        // Apply category filter
        if (selectedFilter !== 'all') {
            filtered = { [selectedFilter]: categorizedProjects[selectedFilter] };
        }

        // Apply search query
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            const searchFiltered: typeof categorizedProjects = {};

            Object.entries(filtered).forEach(([category, categoryProjects]) => {
                const matchingProjects = categoryProjects.filter(
                    (project) =>
                        project.title.toLowerCase().includes(query) ||
                        project.category.toLowerCase().includes(query) ||
                        project.description.toLowerCase().includes(query)
                );

                if (matchingProjects.length > 0 || category.toLowerCase().includes(query)) {
                    searchFiltered[category] = categoryProjects;
                }
            });

            return searchFiltered;
        }

        return filtered;
    }, [searchQuery, selectedFilter, categorizedProjects]);

    const resultCount = Object.values(filteredCategories).reduce((acc, arr) => acc + arr.length, 0);

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <div className="max-w-7xl mx-auto px-6 py-20">
                <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4 animate-fade-in">Gallery</h1>
                <p className="text-lg text-neutral-500 max-w-2xl animate-fade-in" style={{ animationDelay: '100ms' }}>
                    Explore my artistic journey through different mediums and subjects. Each collection represents a unique exploration of light, color, and emotion.
                </p>
            </div>

            {/* Search and Filter Section */}
            <div className="max-w-7xl mx-auto px-6 pb-12 animate-fade-in" style={{ animationDelay: '200ms' }}>
                {/* Search Bar */}
                <div className="mb-8">
                    <div className="relative max-w-xl">
                        <input
                            type="text"
                            placeholder="Search artworks, categories, or descriptions..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full px-6 py-4 pr-12 border-2 border-neutral-200 rounded-full focus:border-black focus:outline-none transition-colors text-neutral-900 placeholder:text-neutral-400"
                        />
                        <svg
                            className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap gap-3">
                    <button
                        onClick={() => setSelectedFilter('all')}
                        className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${selectedFilter === 'all'
                            ? 'bg-black text-white shadow-lg scale-105'
                            : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                            }`}
                    >
                        All Categories
                    </button>
                    {allCategories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedFilter(category)}
                            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 capitalize ${selectedFilter === category
                                ? 'bg-black text-white shadow-lg scale-105'
                                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Results Count */}
                <p className="mt-6 text-sm text-neutral-500">
                    Showing {Object.keys(filteredCategories).length} {Object.keys(filteredCategories).length === 1 ? 'category' : 'categories'} · {resultCount} {resultCount === 1 ? 'artwork' : 'artworks'}
                </p>
            </div>

            {/* Category Grid */}
            <div className="max-w-7xl mx-auto px-6 pb-20">
                {Object.keys(filteredCategories).length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {Object.entries(filteredCategories).map(([category, categoryProjects], index) => {
                            const thumbnailImage = categoryProjects[0]?.image || '/placeholder.jpg';

                            return (
                                <Link
                                    href={`/gallery/${encodeURIComponent(category.toLowerCase().replace(/\s+/g, '-'))}`}
                                    key={category}
                                    className="group block animate-fade-in"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <div className="relative aspect-[4/3] bg-neutral-100 rounded-2xl overflow-hidden mb-4 shadow-md group-hover:shadow-2xl transition-all duration-500">
                                        <Image
                                            src={thumbnailImage}
                                            alt={category}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                                        />
                                        {/* Gradient Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

                                        {/* Category Info Overlay */}
                                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                            <h2 className="text-2xl font-serif font-bold mb-1 capitalize">
                                                {category}
                                            </h2>
                                            <p className="text-sm text-white/90">
                                            </p>
                                        </div>

                                        {/* Explore Icon */}
                                        <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-75 group-hover:scale-100">
                                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Category Title Below */}
                                    <div className="px-2">
                                        <h3 className="text-xl font-serif font-semibold mb-1 capitalize group-hover:underline decoration-2 underline-offset-4 transition-all">
                                            {category}
                                        </h3>
                                        <p className="text-sm text-neutral-500">
                                        </p>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">🎨</div>
                        <h3 className="text-2xl font-serif font-semibold mb-2">No results found</h3>
                        <p className="text-neutral-500 mb-6">Try adjusting your search or filter</p>
                        <button
                            onClick={() => {
                                setSearchQuery('');
                                setSelectedFilter('all');
                            }}
                            className="px-6 py-3 bg-black text-white rounded-full hover:bg-neutral-800 transition-colors"
                        >
                            Clear Filters
                        </button>
                    </div>
                )}
            </div>

            {/* View All Works Link */}

        </div>
    );
}
