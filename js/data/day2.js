// Day 2 Data - Traditional Tokyo
// March 16, 2025

const day2Data = {
    // Basic day information
    day: 'Day 2',
    date: 'March 16, 2025',
    location: 'Traditional Tokyo',
    timeRange: '8:00 - 20:00',
    
    // Weather information
    weather: {
        temp: '12°C - 18°C (54°F - 64°F)',
        conditions: 'Partly cloudy, light breeze',
        packing: 'Light jacket, comfortable walking shoes'
    },
    
    // Overview highlights for main timeline
    highlights: [
        'Senso-ji Temple morning visit',
        'Asakusa district exploration',
        'Tokyo National Museum',
        'Ueno Park cherry blossoms'
    ],
    
    // Detailed description
    description: 'Your second day explores traditional Tokyo! Visit the ancient Senso-ji Temple, wander through historic Asakusa district, discover Japanese art at the National Museum, and enjoy cherry blossoms in Ueno Park.',
    
    // Detailed activities for the day page
    activities: [
        {
            time: '8:00',
            title: 'Morning at Senso-ji Temple',
            description: 'Tokyo\'s oldest temple with traditional atmosphere',
            details: [
                'Location: Asakusa district',
                'Significance: Tokyo\'s oldest temple (645 AD)',
                'Experience: Traditional temple rituals and incense'
            ],
            resources: [
                '🏛️ Visit main temple hall',
                '🎋 Walk through Nakamise shopping street',
                '💰 Make offerings and wishes',
                '📸 Photography opportunities'
            ]
        },
        {
            time: '10:00',
            title: 'Asakusa District Exploration',
            description: 'Historic Tokyo neighborhood',
            details: [
                'Area: Traditional Tokyo district',
                'Activities: Shopping, street food, culture',
                'Duration: 2 hours of exploration'
            ],
            resources: [
                '🛒 Traditional craft shopping',
                '🍡 Street food tasting',
                '🏮 Traditional architecture',
                '📚 Local history and culture'
            ]
        }
        // Add more activities as needed
    ],
    
    // Reservations and bookings
    reservations: [],
    
    // Essential links organized by category
    links: [
        {
            category: '🏛️ Temples & Culture',
            links: [
                { name: 'Senso-ji Temple Info', url: 'https://www.senso-ji.jp/en/' },
                { name: 'Tokyo National Museum', url: 'https://www.tnm.jp/?lang=en' },
                { name: 'Ueno Park Guide', url: 'https://www.tokyo-park.or.jp/park/format/index038.html' }
            ]
        }
    ],
    
    // Important notes and tips
    notes: [
        'Start early to avoid crowds at popular temples',
        'Bring cash for temple offerings and street food',
        'Cherry blossom season - check bloom status'
    ],
    
    // Cultural tips for the day
    culturalTips: [
        'Bow before entering temple grounds',
        'Purify hands and mouth at temple fountains',
        'Photography may be restricted in some temple areas'
    ],
    
    // Photo opportunities
    photoOps: [
        { emoji: '⛩️', title: 'Senso-ji Temple' },
        { emoji: '🌸', title: 'Cherry Blossoms' },
        { emoji: '🏮', title: 'Traditional Architecture' },
        { emoji: '🍡', title: 'Street Food' }
    ],
    
    // Detail page reference
    detailPage: 'pages/day2.html'
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = day2Data;
} else {
    window.day2Data = day2Data;
}
