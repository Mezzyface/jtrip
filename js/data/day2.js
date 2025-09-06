// Day 2 Data - Tokyo Shrines → Mount Fuji
// Thursday, November 28, 2025

window.day2Data = {
    // Basic day information
    day: 'Day 2',
    date: 'Thursday, November 27, 2025',
    location: 'Tokyo Shrines → Mount Fuji (Kawaguchiko)',
    timeRange: '07:00 - 15:56',
    
    // Weather information
    weather: {
        temp: '50°F - 63°F (10°C - 17°C)',
        conditions: 'Cool autumn weather',
        packing: 'Light jacket, comfortable walking shoes, layers for temple visits'
    },
    
    // Overview highlights for main timeline
    highlights: [
        'Goshuin collection at 5 Tokyo shrines',
        'Meiji Shrine morning visit',
        'Harajuku area exploration',
        'Critical train departure to Mount Fuji'
    ],
    
    // Detailed description
    description: 'Shrine-hopping adventure through Tokyo for goshuin collection, then departing for Mount Fuji area. Multiple beautiful shrines in Harajuku/Shibuya area before traveling to Kawaguchiko for ryokan stay.',
    
    // Activity blocks for detailed timeline
    activities: [
        // Morning shrine visits
        {
            blockTitle: "Shrine-hopping Adventure: Goshuin Collection",
            blockTime: "07:00 - 14:00",
            blockType: "exploration",
            blockDescription: "Visit 5 beautiful shrines for goshuin collection",
            activities: [
                {
                    name: 'Meiji Shrine',
                    type: 'shrine',
                    time: '07:00 - 08:30',
                    location: '1-1 Kamiosaki, Shinagawa City, Tokyo 141-0021',
                    description: 'First shrine visit for goshuin collection. Dedicated to Emperor Meiji and Empress Shoken.',
                    highlights: ['Peaceful morning atmosphere', 'Beautiful forest setting', 'Traditional architecture'],
                    hours: 'Sunrise to sunset (approximately 06:00-17:00 in November)',
                    website: 'https://www.meijijingu.or.jp/en/',
                    price: 'Free admission',
                    reservations: 'None required',
                    transport: 'JR Yamanote Line to Harajuku Station (West Exit), 1-minute walk'
                },
                {
                    name: 'Togo-jinja Shrine',
                    type: 'shrine',
                    time: '08:45 - 09:30',
                    location: '1-5-3 Jingumae, Shibuya City, Tokyo',
                    description: 'Second shrine for goshuin collection. Dedicated to Admiral Togo Heihachiro.',
                    highlights: ['Historic military connection', 'Beautiful architecture', 'Quiet urban oasis'],
                    hours: '06:00-17:00',
                    website: 'https://togojinja.or.jp/',
                    price: 'Free admission',
                    reservations: 'None required',
                    transport: 'Short walk from Meiji Shrine via Takeshita Street'
                },
                {
                    name: 'Onden Shrine',
                    type: 'shrine',
                    time: '09:45 - 10:30',
                    location: '5-26-6 Jingumae, Shibuya City, Tokyo',
                    description: 'Third shrine stop. Small local shrine with unique character.',
                    highlights: ['Local neighborhood shrine', 'Intimate atmosphere', 'Traditional goshuin'],
                    hours: '24 hours (goshuin office varies)',
                    website: 'Local shrine - limited online presence',
                    price: 'Free admission',
                    reservations: 'None required',
                    transport: '10-minute walk through Harajuku backstreets'
                },
                {
                    name: 'Kitaya Inari Shrine',
                    type: 'shrine',
                    time: '10:45 - 11:30',
                    location: '6-7-14 Jingumae, Shibuya City, Tokyo',
                    description: 'Fourth shrine featuring traditional Inari fox deities.',
                    highlights: ['Inari fox statues', 'Red torii gates', 'Traditional architecture'],
                    hours: '24 hours (goshuin office hours may vary)',
                    website: 'Local Inari shrine',
                    price: 'Free admission',
                    reservations: 'None required',
                    transport: '8-minute walk through residential Harajuku'
                },
                {
                    name: 'Miyamasumitake Shrine',
                    type: 'shrine',
                    time: '11:45 - 12:30',
                    location: '5-6-20 Jingumae, Shibuya City, Tokyo',
                    description: 'Fifth and final shrine for completing goshuin collection.',
                    highlights: ['Completion of shrine circuit', 'Final goshuin collection', 'Local neighborhood shrine'],
                    hours: '24 hours (goshuin office hours may vary)',
                    website: 'Local shrine',
                    price: 'Free admission',
                    reservations: 'None required',
                    transport: '7-minute walk back toward central Harajuku'
                }
            ]
        },
        
        // Lunch and preparation
        {
            blockTitle: "Lunch & Mount Fuji Travel Preparation",
            blockTime: "12:30 - 15:30",
            blockType: "dining",
            blockDescription: "Final Tokyo meal and preparation for Mount Fuji journey",
            activities: [
                {
                    name: 'Lunch in Harajuku',
                    type: 'dining',
                    time: '12:30 - 13:30',
                    location: 'Harajuku area (flexible choice)',
                    description: 'Final Tokyo meal before departing for Mount Fuji.',
                    highlights: ['Local Tokyo flavors', 'Convenient location', 'Energy for travel'],
                    hours: 'Varies by restaurant',
                    website: 'Various options in Harajuku',
                    price: '¥1,000-2,000',
                    reservations: 'Walk-in friendly options available',
                    transport: 'Walking distance from shrine area'
                },
                {
                    name: 'Return to Hotel & Check Out',
                    type: 'logistics',
                    time: '13:45 - 14:30',
                    location: 'Hotel in Tokyo',
                    description: 'Collect luggage and officially check out before train journey.',
                    highlights: ['Luggage collection', 'Final Tokyo preparations', 'Travel organization'],
                    hours: 'Hotel check-out typically by 11:00 (luggage storage until pickup)',
                    website: 'Hotel-specific',
                    price: 'No additional cost',
                    reservations: 'Luggage storage arrangement with hotel',
                    transport: 'Return to hotel via JR lines'
                },
                {
                    name: 'Travel to Shinjuku Station',
                    type: 'transit',
                    time: '14:30 - 15:00',
                    location: 'Shinjuku Station',
                    description: 'Navigate to Shinjuku Station for Mount Fuji train departure.',
                    highlights: ['Major Tokyo station', 'Train departure preparation', 'Platform navigation'],
                    hours: 'Station operates 24 hours',
                    website: 'https://www.jreast.co.jp/e/stations/e01.html',
                    price: 'JR Pass or local fare',
                    reservations: 'None required for station access',
                    transport: 'JR Yamanote Line or other JR lines to Shinjuku'
                }
            ]
        },
        
        // Critical train departure
        {
            blockTitle: "🚅 CRITICAL DEPARTURE: Mount Fuji Journey",
            blockTime: "15:30 - 15:56",
            blockType: "travel",
            blockDescription: "Essential train departure - cannot be missed!",
            activities: [
                {
                    name: '� Limited Express Kaiji 35 Departure',
                    type: 'train',
                    time: '15:30 sharp (Platform 10)',
                    location: 'Shinjuku Station → Otsuki Station',
                    description: 'CRITICAL DEPARTURE - Must board Limited Express Kaiji 35 from Platform 10. This train cannot be missed as it connects to the special Fujisan View Express.',
                    highlights: ['Essential connection train', 'Reserved seating', 'Mount Fuji approach begins'],
                    hours: 'Departure 15:30 sharp - arrive early!',
                    website: 'https://www.jreast.co.jp/e/',
                    price: 'Covered by JR Pass (reserved seat)',
                    reservations: '⭐ RESERVED SEAT REQUIRED - Book in advance',
                    transport: 'Platform 10 at Shinjuku Station'
                },
                {
                    name: 'Limited Express Kaiji 35 Journey',
                    type: 'transit',
                    time: '15:30 - 16:26',
                    location: 'Shinjuku → Otsuki (56 minutes)',
                    description: 'Scenic train journey leaving Tokyo metropolitan area toward Mount Fuji region.',
                    highlights: ['Tokyo departure', 'Countryside views', 'Approaching Mount Fuji area'],
                    hours: '56-minute journey',
                    website: 'JR East',
                    price: 'JR Pass',
                    reservations: 'Seat reservation confirmed',
                    transport: 'Limited Express train service'
                }
            ]
        }
    ],
    
    // Reservations and bookings
    reservations: [
        {
            category: '🚅 Critical Train Reservations',
            items: [
                {
                    name: 'Limited Express Kaiji 35',
                    time: 'November 27, 2025 - 15:30 departure',
                    location: 'Shinjuku Station Platform 10 → Otsuki Station',
                    status: '⭐ RESERVED SEAT REQUIRED',
                    confirmation: 'Book through JR Pass reservation system',
                    notes: 'CANNOT BE MISSED - connects to Fujisan View Express'
                },
                {
                    name: 'Fujisan View Express (connection)',
                    time: 'November 27, 2025 - departure from Otsuki',
                    location: 'Otsuki → Kawaguchiko',
                    status: 'Connection train to Mount Fuji area',
                    confirmation: 'Confirm connection timing',
                    notes: 'Special scenic train to Mount Fuji region'
                }
            ]
        },
        {
            category: '🏨 Accommodation',
            items: [
                {
                    name: 'Mount Fuji Ryokan',
                    time: 'November 27-28, 2025',
                    location: 'Kawaguchiko area, Mount Fuji',
                    status: 'Traditional Japanese inn experience',
                    confirmation: 'Reservation confirmed',
                    notes: 'Traditional tatami rooms, onsen hot springs, Mount Fuji views'
                }
            ]
        }
    ],
    
    // Essential links organized by category
    links: [
        {
            category: '⛩️ Shrines & Goshuin',
            links: [
                { name: 'Meiji Shrine Official', url: 'https://www.meijijingu.or.jp/en/' },
                { name: 'Togo-jinja Shrine', url: 'https://togojinja.or.jp/' },
                { name: 'Goshuin Collection Guide', url: 'https://www.japan-guide.com/e/e2059.html' }
            ]
        },
        {
            category: '🚅 Transportation',
            links: [
                { name: 'JR East Train Info', url: 'https://www.jreast.co.jp/e/' },
                { name: 'Shinjuku Station Guide', url: 'https://www.jreast.co.jp/e/stations/e01.html' },
                { name: 'JR Pass Reservations', url: 'https://www.jrpass.com/faqs/make-seat-reservations' }
            ]
        },
        {
            category: '🗾 Mount Fuji Area',
            links: [
                { name: 'Kawaguchiko Tourism', url: 'https://www.fujisan.ne.jp/en/' },
                { name: 'Mount Fuji Weather', url: 'https://weather.com/weather/today/l/Kawaguchiko+Japan' },
                { name: 'Ryokan Guide', url: 'https://www.japan-guide.com/e/e2029.html' }
            ]
        }
    ],
    
    // Important notes and tips
    notes: [
        '🚨 CRITICAL: Limited Express Kaiji 35 at 15:30 cannot be missed!',
        '⛩️ Bring a goshuin book or papers for shrine stamp collection',
        '💴 Carry cash for goshuin fees (usually ¥300-500 each)',
        '👟 Comfortable walking shoes essential for shrine hopping',
        '🎒 Pack light for train travel to Mount Fuji',
        '📱 Download offline maps for shrine locations in Harajuku'
    ],
    
    // Cultural tips for the day
    culturalTips: [
        'Bow before passing through torii gates at shrines',
        'Purify hands and mouth at temizuya (purification fountains)',
        'Remove hats when praying at shrines',
        'Goshuin are considered sacred - handle respectfully',
        'Photography may be restricted in shrine prayer halls',
        'Speak quietly and respectfully in shrine grounds'
    ],
    
    // Photo opportunities
    photoOps: [
        { emoji: '⛩️', title: 'Meiji Shrine Torii Gates' },
        { emoji: '🦊', title: 'Inari Fox Statues (Kitaya Inari)' },
        { emoji: '📜', title: 'Goshuin Collection Process' },
        { emoji: '�', title: 'Shrine Architecture' },
        { emoji: '🚅', title: 'Mount Fuji Train Journey' },
        { emoji: '🗾', title: 'Tokyo to Mountain Transition' }
    ],
    
    // Detail page reference (now using dynamic page)
    detailPage: 'pages/day-detail.html?day=2'
};
