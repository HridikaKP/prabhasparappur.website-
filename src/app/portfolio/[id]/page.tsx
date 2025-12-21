import Link from 'next/link';
import Image from 'next/image';
import { projects } from '@/data/projects';
import { notFound } from 'next/navigation';

export default async function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const project = projects.find(p => p.id === parseInt(id));

    if (!project) {
        notFound();
    }

    return (
        <div className="max-w-7xl mx-auto px-6 py-20">
            <Link href="/gallery" className="text-sm text-neutral-500 hover:text-black mb-8 inline-block">
                ← Back to Gallery
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="aspect-[4/5] bg-neutral-200 rounded-lg overflow-hidden relative">
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                <div>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{project.title}</h1>
                    <div className="flex gap-4 text-sm text-neutral-500 mb-8">
                        <span>{project.category}</span>
                        <span>•</span>
                        <span>{project.year}</span>
                    </div>

                    <div className="prose prose-neutral mb-8">
                        <p>{project.description}</p>
                    </div>

                    <div className="mb-8">
                        <h3 className="text-sm font-bold uppercase tracking-wide mb-3">Tools Used</h3>
                        <div className="flex gap-2">
                            {project.tools.map(tool => (
                                <span key={tool} className="px-3 py-1 bg-neutral-100 text-sm rounded-full">
                                    {tool}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export async function generateStaticParams() {
    return projects.map((project) => ({
        id: project.id.toString(),
    }));
}
