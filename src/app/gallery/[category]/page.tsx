import Link from 'next/link';
import Image from 'next/image';
import { projects } from '@/data/projects';
import { notFound } from 'next/navigation';

interface CategoryPageProps {
    params: Promise<{
        category: string;
    }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
    const { category } = await params;

    // Decode and format the category name
    const decodedCategory = decodeURIComponent(category).replace(/-/g, ' ');

    // Filter projects by category (case-insensitive)
    const categoryProjects = projects.filter(
        (project) => project.category.toLowerCase() === decodedCategory.toLowerCase()
    );

    // If no projects found, show 404
    if (categoryProjects.length === 0) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <div className="max-w-7xl mx-auto px-6 py-20">
                <Link
                    href="/gallery"
                    className="inline-flex items-center text-neutral-600 hover:text-black mb-8 group transition-colors"
                >
                    <svg
                        className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Gallery
                </Link>

                <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4 capitalize">
                    {decodedCategory}
                </h1>
                <p className="text-lg text-neutral-500">
                    {categoryProjects.length} {categoryProjects.length === 1 ? 'artwork' : 'artworks'} in this collection
                </p>
            </div>

            {/* Artworks Grid */}
            <div className="max-w-7xl mx-auto px-6 pb-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categoryProjects.map((project, index) => (
                        <Link
                            href={`/portfolio/${project.id}`}
                            key={project.id}
                            className="group block animate-fade-in"
                            style={{ animationDelay: `${index * 50}ms` }}
                        >
                            <div className="aspect-[4/5] bg-neutral-100 rounded-2xl overflow-hidden mb-4 relative shadow-md group-hover:shadow-2xl transition-all duration-500">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                {/* Quick View Icon */}
                                <div className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-75 group-hover:scale-100 shadow-lg">
                                    <svg className="w-5 h-5 text-neutral-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                </div>

                                {/* Info Overlay */}
                                <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                    <p className="text-xs font-medium opacity-90">{project.year}</p>
                                </div>
                            </div>

                            <div className="px-2">
                                <h3 className="text-xl font-serif font-semibold mb-1 group-hover:underline decoration-2 underline-offset-4 transition-all">
                                    {project.title}
                                </h3>
                                <p className="text-sm text-neutral-500 mb-2">{project.year}</p>
                                <p className="text-sm text-neutral-600 line-clamp-2">
                                    {project.description}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}

// Generate static params for all categories
export async function generateStaticParams() {
    const categories = new Set(projects.map(p => p.category.toLowerCase().replace(/\s+/g, '-')));

    return Array.from(categories).map((category) => ({
        category: category,
    }));
}
