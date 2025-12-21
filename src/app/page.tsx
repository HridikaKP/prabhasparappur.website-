import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import { projects } from "@/data/projects";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <HeroSlider />

      {/* About Section */}
      <section className="py-20 px-6 bg-neutral-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square bg-neutral-200 rounded-lg overflow-hidden">
            <Image
              src="/artist.jpg"
              alt="Prabhas Parappur"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8">About the Artist</h2>
            <div className="prose prose-lg prose-neutral mb-8">
              <p className="text-neutral-700 mb-4">
                I have been taking visual art (painting) for the last 10 years and began exhibiting my work over 8 years ago. Since childhood I was fond of paintings and later it grew into my passion.
              </p>
              <p className="text-neutral-700">
                I have been awarded with numerous accolades as a hardworking artist well-versed in different media. Watercolor is my most interested medium. As an experienced artist with 10 years of related work experience, I seek opportunities to utilize my unique artistic style and passion for self-taught art.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-block px-8 py-3 border border-black rounded-full hover:bg-black hover:text-white transition-colors"
            >
              Read Full Bio
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Work Preview */}
      <section className="max-w-7xl mx-auto px-6 w-full">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-serif">Selected Works</h2>
          <Link href="/gallery" className="text-sm underline underline-offset-4">View All</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.slice(0, 3).map((project) => (
            <Link href="/gallery" key={project.id} className="group block">
              <div className="aspect-[4/5] bg-neutral-200 rounded-lg overflow-hidden mb-4 relative">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-serif font-medium group-hover:underline decoration-1 underline-offset-4">
                {project.title}
              </h3>
              <p className="text-sm text-neutral-500">{project.category}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
