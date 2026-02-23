export function JsonLd() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Dentist",
        "name": "Lumina Dental Clinic",
        "alternateName": "Lumina Dental",
        "image": "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop",
        "@id": "https://luminadental.com",
        "url": "https://luminadental.com",
        "telephone": "(555) 123-4567",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "123 Healing Way, Suite 100",
            "addressLocality": "Beverly Hills",
            "addressRegion": "CA",
            "postalCode": "90210",
            "addressCountry": "US"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 34.0736,
            "longitude": -118.4004
        },
        "openingHoursSpecification": [
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday"
                ],
                "opens": "09:00",
                "closes": "18:00"
            },
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": "Saturday",
                "opens": "10:00",
                "closes": "16:00"
            }
        ],
        "sameAs": [
            "https://facebook.com/luminadental",
            "https://instagram.com/luminadental",
            "https://twitter.com/luminadental"
        ]
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
