import Image from 'next/image';

export default function About() {
    return (
        <div className="max-w-4xl mx-auto px-6 py-20">
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-12">About the Artist</h1>

            <div className="prose prose-lg prose-neutral max-w-none">
                {/* Artist Bio Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                    <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-neutral-100">
                        <Image
                            src="/artist.jpg"
                            alt="Prabhas Parappur"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                    <div className="flex flex-col justify-center">
                        <h2 className="text-3xl font-serif font-bold mb-4">Prabhas Parappur</h2>
                        <p className="text-lg text-neutral-600 mb-2">Self-Taught Artist</p>
                        <p className="text-sm text-neutral-500 mb-6">Official Name: Prabhakaran KP</p>

                        <div className="space-y-4 text-neutral-700">
                            <p>
                                I have been taking visual art (painting) for the last 10 years and began exhibiting my work over 8 years ago. Since childhood I was fond of paintings and later it grew into my passion.
                            </p>
                            <p>
                                I have been awarded with numerous accolades as a hardworking artist well-versed in different media. Watercolor is the most interested medium. Experienced artist with 10 years of related work experience seeking an opportunity to utilize my unique artistic style and passion for self-taught art.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-20 border-t border-neutral-200 pt-16">
                    <h2 className="text-3xl font-serif font-bold mb-8">Exhibitions & Awards</h2>

                    {/* Solo Exhibitions */}
                    <div className="mb-12">
                        <h3 className="text-2xl font-serif font-semibold mb-6">Solo Exhibitions</h3>
                        <ul className="space-y-3 text-neutral-700">
                            <li className="flex gap-4">
                                <span className="font-mono text-sm text-neutral-400 shrink-0 mt-1">2015</span>
                                <span>&quot;Touch The Nature&quot; Kerala Lalithakala Akademi Art Gallery Kottakkunnu Malappuram</span>
                            </li>
                            <li className="flex gap-4">
                                <span className="font-mono text-sm text-neutral-400 shrink-0 mt-1">2019</span>
                                <span>&quot;Touch The Nature 2&quot; Kerala Lalithakala Akademi Art Gallery Kozhikkode</span>
                            </li>
                        </ul>
                    </div>

                    {/* Honours and Awards */}
                    <div className="mb-12">
                        <h3 className="text-2xl font-serif font-semibold mb-6">Honours and Awards</h3>
                        <ul className="space-y-3 text-neutral-700 list-disc list-inside">
                            <li>International Watercolor Society Presents &quot;Hope2022&quot; Online Watercolor Competition Bangladesh Selected Artist</li>
                            <li>Iwsag Santiago First World Watercolor Contest 2022-23 &quot;Rural Marine Selection&quot;</li>
                        </ul>
                    </div>

                    {/* Participating Camps */}
                    <div className="mb-12">
                        <h3 className="text-2xl font-serif font-semibold mb-6">Participating Camps</h3>
                        <ul className="space-y-3 text-neutral-700 list-disc list-inside">
                            <li>Kerala Lalithakala Akademi Art camp &quot;Beyond The Huse of Malabar&quot;Manjeri 2015</li>

                            <li>Kerala Lalithakala Akademi &quot;Varnolsavam&quot; Artist Commune One Day Painters Camp Malappuram</li>
                            <li>Kerala Lalithakala Akademi &quot;Varakootam&quot; 4 Days Art Camp Manjeri 2018</li>
                            <li>&quot;Chootu&quot;Miniature painting Camp Tiruvali 2018</li>
                            <li>&quot;Kozhikodan Niracharth&quot; Art Camp Kozhikkode 2022</li>
                            <li>&quot;Himakom&quot; Kerala Chitrakalaparishath Art Camp Vengra 2021</li>
                            <li>KCS Panikar State Online Camp 2021 Kerala Chithrakala Parishath</li>
                            <li>Online Camp &quot;Artlife&quot;by Kerala Chithrakala Parishath</li>
                            <li>&quot;Mazhaye&quot;2022 Kerala Chithrakala Parishath Art Ernakulam</li>
                        </ul>
                    </div>

                    {/* Group Exhibition */}
                    <div className="mb-12">
                        <h3 className="text-2xl font-serif font-semibold mb-6">Group Exhibition</h3>
                        <ul className="space-y-3 text-neutral-700 list-disc list-inside">
                            <li>Group Exhibition Of Varakootam At Malappuram Kerala Lalithakala Akademi Art Gallery</li>
                            <li>Shahachithra Group Exhibition Kerala Lalithakala Akademi Art Gallery Kozhikkode</li>
                            <li>Kerala Chithrakala Parishath &quot;Daya 3&quot; Malappuram</li>
                            <li>Keralalathikala Kala Akademi Art Gallery Thrissur</li>
                            <li>Kerala Chithra Kalapanath &quot;Mazhaye&quot; State Exhibition David Hall Kochi</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-20 border-t border-neutral-200 pt-16">
                    
                    <h2 className="text-3xl font-serif font-bold mb-8">Skills & Mediums</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div>
                            <h3 className="text-xl font-medium mb-4">Primary Medium</h3>
                            <p className="text-neutral-700 mb-4">
                                Watercolor is my most interested and specialized medium, allowing me to capture the fluidity and transparency of light in my landscapes and nature studies.
                            </p>
                            <h3 className="text-xl font-medium mb-4 mt-6">Other Mediums</h3>
                            <ul className="space-y-2 text-neutral-600">
                                <li>Acrylic Painting</li>
                                <li>Mixed Media</li>
                                <li>Sketching</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-medium mb-4">Artistic Focus</h3>
                            <ul className="space-y-2 text-neutral-600">
                                <li>Landscape Painting</li>
                                <li>Nature Studies</li>
                                <li>Watercolor Techniques</li>
                                <li>Light & Atmosphere</li>
                                <li>Color Harmony</li>
                                <li>Composition</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
