const connections = [
    {
        name: "Instagram",
        handle: "@prabhasparappur",
        description: "Follow for the latest paintings, studio glimpses, and reels.",
        cta: "Follow on Instagram",
        href: "https://www.instagram.com/prabhasparappur?igsh=MXQxZG15dWo2Y3l1eg==",
        accentBar: "from-pink-500 via-rose-500 to-amber-500",
        iconBg: "bg-gradient-to-br from-pink-500 via-rose-500 to-amber-500 text-white",
        hoverBorder: "hover:border-pink-300",
        ctaColor: "text-rose-600",
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
        ),
    },
    {
        name: "WhatsApp",
        handle: "+91 98956 83095",
        description: "Message directly for commissions, workshops, or quick inquiries.",
        cta: "Chat on WhatsApp",
        href: "https://wa.me/919895683095",
        accentBar: "from-green-500 to-emerald-600",
        iconBg: "bg-gradient-to-br from-green-500 to-emerald-600 text-white",
        hoverBorder: "hover:border-emerald-300",
        ctaColor: "text-emerald-600",
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
            >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
        ),
    },
    {
        name: "Facebook",
        handle: "Prabhas Parappur",
        description: "Connect for exhibition announcements, events, and updates.",
        cta: "Connect on Facebook",
        href: "https://www.facebook.com/share/1HSTS9ZsG6/",
        accentBar: "from-blue-600 to-blue-700",
        iconBg: "bg-gradient-to-br from-blue-600 to-blue-700 text-white",
        hoverBorder: "hover:border-blue-300",
        ctaColor: "text-blue-600",
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
        ),
    },
];

export default function Contact() {
    return (
        <div className="max-w-5xl mx-auto px-6 py-20">
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-center">Get in Touch</h1>
            <p className="text-center text-neutral-600 mb-14 text-lg max-w-2xl mx-auto">
                Open for collaborations, commissions, or just a chat about art. Connect directly through any of the channels below.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {connections.map((item) => (
                    <a
                        key={item.name}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group relative overflow-hidden bg-white p-8 rounded-2xl border border-neutral-200 ${item.hoverBorder} shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center`}
                    >
                        <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${item.accentBar}`} />

                        <div className={`w-16 h-16 rounded-2xl ${item.iconBg} flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                            {item.icon}
                        </div>

                        <h2 className="text-2xl font-serif font-bold text-neutral-900 mb-1">{item.name}</h2>
                        <p className="text-sm font-medium text-neutral-500 mb-4">{item.handle}</p>
                        <p className="text-sm text-neutral-600 mb-6 flex-grow">{item.description}</p>

                        <span className={`inline-flex items-center gap-2 text-sm font-semibold ${item.ctaColor}`}>
                            {item.cta}
                            <svg
                                className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </span>
                    </a>
                ))}
            </div>
        </div>
    );
}
