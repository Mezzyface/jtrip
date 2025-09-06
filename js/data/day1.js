// Day 1 Data - Tokyo Arrival & Shibuya
// Wednesday, November 27, 2025

window.day1Data = {
    // Basic day information
    day: 'Day 1',
    date: 'Wednesday, November 26, 2025',
    location: 'Tokyo Arrival & Shibuya',
    timeRange: '14:50 - 24:00',
    
    // Weather information
    weather: {
        temp: '45°F - 58°F (7°C - 14°C)',
        conditions: 'Clear autumn evening',
        packing: 'Light layers, comfortable shoes, jacket for evening'
    },
    
    // Overview highlights for main timeline
    highlights: [
        'International arrival at Haneda Airport',
        'First goshuin experience at Ebisu Shrine',
        'Shibuya Scramble Crossing',
        'Food and Drinks until Bedtime'
    ],
    
    // Detailed description
    description: 'Arrival day in Tokyo! Landing at Haneda Airport, traveling to Shibuya, starting your cultural journey with your first goshuin at Ebisu Shrine, experiencing the famous Shibuya crossing, and celebrating your first night in Japan with cocktails at Lost Bar and nightlife at A10.',
    
    // Activity blocks for detailed timeline
    activities: [
        // Arrival and first goshuin
        {
            blockTitle: "Tokyo Arrival & First Goshuin",
            blockTime: "14:50 - 18:30",
            blockType: "arrival",
            blockDescription: "Arrive in Japan, travel to Tokyo, and begin your spiritual journey",
            activities: [
                {
                    name: 'Arrive at Tokyo International (Haneda) Airport',
                    type: 'arrival',
                    time: '14:50',
                    location: 'Haneda Airport (HND) Terminal 3',
                    description: 'Clear immigration, collect luggage, and go through customs. Allow 30-45 minutes for processing.',
                    highlights: ['International arrival', 'Immigration and customs clearance', 'First steps in Japan'],
                    hours: 'Flight arrival at 14:50 JST',
                    website: 'https://www.haneda-airport.jp/en/',
                    price: 'No additional cost',
                    reservations: 'Flight arrival - no reservation needed',
                    transport: 'International flight arrival'
                },
                {
                    name: 'Travel from Haneda to Ebisu',
                    type: 'transit',
                    time: '-',
                    location: 'Haneda Airport → Ebisu Station',
                    description: 'Take Keikyu Line to Shinagawa, then JR Yamanote Line to Ebisu. Get Suica/Pasmo card for easy travel.',
                    highlights: ['First Tokyo train experience', 'IC card setup', 'Urban Tokyo arrival'],
                    hours: 'Keikyu and JR lines operate frequently',
                    website: 'https://www.keikyu.co.jp/english/',
                    price: '¥450 total (Haneda to Ebisu)',
                    reservations: 'None required',
                    transport: 'Keikyu Line + JR Yamanote Line'
                },
                {
                    name: 'Hotel Check-in & Refresh',
                    type: 'logistics',
                    time: '-',
                    location: 'Hotel near Ebisu Station',
                    description: 'Check into hotel, drop off luggage, and prepare for evening activities.',
                    highlights: ['Hotel check-in', 'Luggage drop-off', 'Refresh and prepare'],
                    hours: 'Hotel check-in typically starts at 15:00',
                    website: 'Hotel-specific',
                    price: 'Accommodation cost (pre-paid)',
                    reservations: 'Hotel reservation confirmed',
                    transport: 'Walking distance from Ebisu Station'
                },
                {
                    name: 'Ebisu Shrine - First Goshuin Experience',
                    type: 'shrine',
                    time: 'Before 17:00',
                    location: 'Ebisu Shrine, Tokyo',
                    description: 'Purchase Goshuincho (stamp book) and receive your first goshuin. Start your spiritual journey in Japan.',
                    highlights: ['First goshuin collection', 'Purchase goshuincho book', 'Cultural introduction'],
                    hours: 'Typically open until 17:00-18:00',
                    website: 'https://jinjamemo.com/archives/ebisujinja.html',
                    price: 'Goshuincho ~¥2,500, Goshuin ~¥500',
                    reservations: 'None required',
                    transport: 'Walking distance from Ebisu Station'
                }
            ]
        },
        
        // Evening exploration and nightlife
        {
            blockTitle: "Shibuya Evening & Nightlife Exploration",
            blockTime: "19:00 - 24:00",
            blockType: "exploration",
            blockDescription: "Flexible exploration from Shibuya sightseeing to Tokyo nightlife - do these activities in any order as you feel like it!",
            activities: [
                {
                    name: 'Conbini (Convenience Store) Experience',
                    type: 'cultural',
                    time: 'Flexible timing within block',
                    location: 'Any nearby conbini (7-Eleven, FamilyMart, Lawson)',
                    description: 'Essential Japanese convenience store exploration and snack discovery.',
                    highlights: ['Unique Japanese snacks', 'Onigiri rice balls', 'Special Kit-Kat flavors', 'IC card payment practice'],
                    hours: 'Most conbini open 24/7',
                    website: 'Multiple chains available',
                    price: '¥500-1,500 for snacks and drinks',
                    reservations: 'None required',
                    transport: 'Walking distance throughout Shibuya'
                },
                {
                    name: 'Shibuya Scramble Crossing Experience',
                    type: 'sightseeing',
                    time: 'Flexible timing within block',
                    location: 'Shibuya Scramble Crossing + Tsutaya Starbucks',
                    description: 'Experience world\'s busiest pedestrian crossing with aerial view from Starbucks on 2nd floor of Tsutaya.',
                    highlights: ['Famous crossing experience', 'Aerial viewing from Starbucks', 'Iconic Tokyo moment', 'Perfect photo opportunity'],
                    hours: 'Crossing 24/7, Starbucks typically 6:00-22:00',
                    website: 'https://www.shibuya-sky.com/',
                    price: 'Coffee purchase at Starbucks (~¥500)',
                    reservations: 'None required',
                    transport: 'Central Shibuya location'
                },
                {
                    name: 'Pokemon Center Shibuya Visit',
                    type: 'shopping',
                    time: 'Flexible timing within block (before 21:00)',
                    location: 'Pokemon Center Shibuya, Shibuya PARCO',
                    description: 'Visit the iconic Pokemon Center for exclusive Japanese Pokemon merchandise and unique items not available elsewhere.',
                    highlights: ['Exclusive Japanese Pokemon items', 'Limited edition merchandise', 'Shibuya-exclusive products', 'Japanese gaming culture'],
                    hours: '10:00-21:00 daily',
                    website: 'https://www.pokemon.co.jp/gp/pokecen/english/',
                    price: 'Merchandise varies (¥500-5,000+)',
                    reservations: 'None required',
                    transport: 'Shibuya PARCO, walking distance from crossing'
                },
                {
                    name: 'Dinner in Shibuya',
                    type: 'dining',
                    time: 'Flexible timing within block',
                    location: 'Shibuya restaurant district',
                    description: 'Enjoy your first proper Japanese meal. Many options from conveyor belt sushi to traditional izakaya.',
                    highlights: ['First Tokyo dinner', 'Japanese cuisine exploration', 'Local dining experience'],
                    hours: 'Most restaurants open until 22:00-23:00',
                    website: 'Various restaurant options',
                    price: '¥2,000-4,000 for quality dinner',
                    reservations: 'Walk-in friendly options available',
                    transport: 'Throughout Shibuya district'
                },
                {
                    name: 'Lost Bar - Cocktail Experience',
                    type: 'nightlife',
                    time: 'Flexible timing within block (check hours)',
                    location: 'Lost Bar, Roppongi',
                    description: 'Sophisticated cocktail bar experience in Tokyo\'s nightlife district. Excellent craft cocktails and atmosphere.',
                    highlights: ['Craft cocktail experience', 'Tokyo nightlife introduction', 'Sophisticated atmosphere'],
                    hours: 'Sun 15:00-23:00, Mon-Tue 18:00-23:00, Wed-Sat 15:00-23:00',
                    website: 'Lost Bar Roppongi',
                    price: '¥1,500-2,500 per cocktail',
                    reservations: 'Recommended for larger groups',
                    transport: 'Travel from Shibuya to Roppongi via JR/Metro'
                },
                {
                    name: 'A10 Nightclub Experience',
                    type: 'nightlife',
                    time: 'Late night within block (22:00+)',
                    location: 'A10 Club, Roppongi',
                    description: 'Experience Tokyo\'s vibrant nightclub scene. International crowd and great music in Roppongi nightlife district.',
                    highlights: ['Tokyo nightclub experience', 'International atmosphere', 'Late night celebration', 'First night in Japan celebration'],
                    hours: 'Typically 22:00-05:00 (varies by night)',
                    website: 'A10 Club Roppongi',
                    price: '¥2,000-4,000 entrance + drinks',
                    reservations: 'Check event schedule online',
                    transport: 'Walking distance from Lost Bar in Roppongi'
                }
            ]
        }
    ],
    
    // Reservations and bookings
    reservations: [
        {
            category: '✈️ Flight & Accommodation',
            items: [
                {
                    name: 'International Flight Arrival',
                    time: 'November 26, 2025 - 14:50 JST',
                    location: 'Haneda Airport Terminal 3',
                    status: 'Flight arrival confirmed',
                    confirmation: 'Check airline confirmation',
                    notes: 'Allow 45-60 minutes for immigration and customs'
                },
                {
                    name: 'Tokyo Hotel Check-in',
                    time: 'November 26, 2025 - After 15:00',
                    location: 'Hotel near Ebisu Station',
                    status: 'Accommodation confirmed',
                    confirmation: 'Hotel reservation confirmation',
                    notes: 'Early luggage storage available if arriving before check-in'
                }
            ]
        }
    ],
    
    // Essential links organized by category
    links: [
        {
            category: '🛫 Transportation & Arrival',
            links: [
                { name: 'Haneda Airport Guide', url: 'https://www.haneda-airport.jp/en/' },
                { name: 'Keikyu Line Info', url: 'https://www.keikyu.co.jp/english/' },
                { name: 'JR Yamanote Line Map', url: 'https://www.jreast.co.jp/e/routemaps/yamanote.html' }
            ]
        },
        {
            category: '⛩️ Shrines & Culture',
            links: [
                { name: 'Ebisu Shrine Info', url: 'https://jinjamemo.com/archives/ebisujinja.html' },
                { name: 'Goshuin Guide', url: 'https://www.japan-guide.com/e/e2059.html' },
                { name: 'Japanese Shrine Etiquette', url: 'https://www.japan-guide.com/e/e2059.html' }
            ]
        },
        {
            category: '🌃 Shibuya & Nightlife',
            links: [
                { name: 'Shibuya Crossing Info', url: 'https://www.shibuya-sky.com/' },
                { name: 'Pokemon Center Shibuya', url: 'https://www.pokemon.co.jp/gp/pokecen/english/' },
                { name: 'Roppongi Nightlife Guide', url: 'https://www.timeout.com/tokyo/nightlife/roppongi' }
            ]
        }
    ],
    
    // Important notes and tips
    notes: [
        '✈️ Allow 60+ minutes total for airport processing and train travel',
        '💳 Get Suica/Pasmo IC card at Haneda for easy train travel',
        '💴 Withdraw cash at airport - many places are cash-only',
        '⛩️ Ebisu Shrine closes early - visit before 17:00-18:00',
        '🕘 Lost Bar hours vary by day - check before going',
        '🎌 Keep your goshuincho safe - it\'s sacred and personal'
    ],
    
    // Cultural tips for the day
    culturalTips: [
        'Bow slightly when thanking someone',
        'Remove shoes when entering traditional spaces',
        'Keep voices low on trains',
        'Have exact change ready for temples',
        'Bow before passing through shrine torii gates',
        'Purify hands and mouth at shrine entrance fountains'
    ],
    
    // Photo opportunities
    photoOps: [
        { emoji: '✈️', title: 'Haneda Airport Arrival' },
        { emoji: '🏛️', title: 'First Goshuin at Ebisu Shrine' },
        { emoji: '🚶‍♂️', title: 'Shibuya Scramble Crossing' },
        { emoji: '☕', title: 'Starbucks Aerial View' },
        { emoji: '🎮', title: 'Pokemon Center Shibuya' },
        { emoji: '🌃', title: 'Tokyo Nightlife' }
    ],
    
    // Detail page reference (now using dynamic page)
    detailPage: 'pages/day-detail.html?day=1'
};
