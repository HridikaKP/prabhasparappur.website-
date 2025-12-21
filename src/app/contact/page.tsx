export default function Contact() {
    return (
        <div className="max-w-2xl mx-auto px-6 py-20">
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-8 text-center">Get in Touch</h1>
            <p className="text-center text-neutral-600 mb-12 text-lg">
                Open for collaborations, commissions, or just a chat about art.
            </p>

            <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium text-neutral-900">Name</label>
                        <input
                            type="text"
                            id="name"
                            className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-colors"
                            placeholder="Jane Doe"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium text-neutral-900">Email</label>
                        <input
                            type="email"
                            id="email"
                            className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-colors"
                            placeholder="jane@example.com"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-neutral-900">Message</label>
                    <textarea
                        id="message"
                        rows={6}
                        className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-colors resize-none"
                        placeholder="Tell me about your project..."
                    />
                </div>

                <button
                    type="submit"
                    className="w-full py-4 bg-black text-white font-medium rounded-lg hover:bg-neutral-800 transition-colors"
                >
                    Send Message
                </button>
            </form>
        </div>
    );
}
