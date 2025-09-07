// Day 1 Data - Tokyo Arrival & Shibuya
// Wednesday, November 27, 2025

window.day1Data = {
    // Basic day information
    day: 'Day 1',
    date: 'Wednesday, November 26, 2025',
    location: 'Tokyo',
    timeRange: '14:50 - 24:00',
    
    // Weather information
    weather: {
        temp: '~50 - 63°F',
        conditions: 'Clear autumn weather',
        packing: 'Light layers, comfortable shoes, jacket for evening'
    },
    
    // Overview highlights for main timeline
    highlights: [
        'International arrival at Haneda Airport',
        'First goshuin experience at Ebisu Shrine',
        'Shibuya Scramble Crossing',
        'Food and Drinks until Bedtime',
    ],
    
    // Detailed description
    description: 'Arrival day in Tokyo! Landing at Haneda Airport, traveling to Shibuya, starting your cultural journey with your first goshuin at Ebisu Shrine, experiencing the famous Shibuya crossing, and celebrating your first night in Japan at A10 nightlife venue.',
    
    // Activity blocks for detailed timeline
    activities: [
        {
            blockTitle: "Tokyo Arrival & Transportation",
            blockTime: "14:50 - 16:30",
            blockType: "arrival",
            blockDescription: "Arrive at Haneda Airport and travel to Ebisu area",
            activities: [
                {
                    name: 'Arrive at Tokyo International (Haneda) Airport',
                    type: 'arrival',
                    time: '14:50 (2:50pm JST)',
                    location: 'Haneda Airport (HND) Terminal 3',
                    description: 'Clear immigration, collect luggage, and go through customs',
                    highlights: ['International arrival', 'Immigration processing', 'Customs clearance'],
                    hours: 'Flight arrival at 14:50 JST',
                    reservations: 'Flight arrival',
                    transport: 'International flight'
                },
                {
                    name: 'Airport to Ebisu Station via Train',
                    type: 'transit',
                    time: 'After arrival processing',
                    location: 'Haneda Airport → Ebisu Station',
                    description: 'Take Keikyu Line to Shinagawa, then JR Yamanote Line to Ebisu. Pick up Suica/Pasmo card.',
                    highlights: ['First Tokyo train ride', 'IC card setup', 'City center arrival'],
                    hours: 'Frequent service',
                    website: 'https://japantravel.navitime.com/en/area/jp/route/result/?start=%7B%27lat%27%3A35.544982%2C%27lon%27%3A139.769184%2C%27spot%27%3A%2702301-1404578%27%7D&goal=00002025&start_name=Haneda%20Airport%20Terminal%203&goal_name=Ebisu(Tokyo)&cid=&from=route_top_search_box&date_time=2025-11-26T15%3A50&ferry=false&taxi=false',
                    price: '~¥510',
                    transport: 'Keikyu Line + JR Yamanote Line (45-55 minutes)'
                }
            ]
        },
        {
            blockTitle: "First Goshuin Experience",
            blockTime: "Before 17:00",
            blockType: "cultural",
            blockDescription: "Visit Ebisu Shrine for your first goshuin collection",
            activities: [
                {
                    name: 'Ebisu Shrine Visit',
                    type: 'shrine',
                    time: 'Before 17:00 (5:00pm JST)',
                    location: 'Ebisu Shrine, Tokyo',
                    description: 'Visit Ebisu Shrine to purchase Goshuincho and receive first goshuin. Start your spiritual journey in Japan.',
                    highlights: ['Purchase Goshuincho book', 'First goshuin stamp'],
                    hours: 'Open until 17:00',
                    website: 'https://jinjamemo.com/archives/ebisujinja.html',
                    price: 'Goshuincho ~¥2,500, Goshuin ~¥500',
                    transport: 'Walking distance from Ebisu Station',
                    additionalLinks: [
                        { name: 'Ebisu Shrine Location', url: 'https://maps.app.goo.gl/6bjWpLGNd6te9iqE8' },
                        { name: 'Shrine Store', url: 'https://maps.app.goo.gl/GsJNyLmWwg3JBntX9' },
                        { name: 'Shrine Information Site', url: 'https://jinjamemo.com/archives/ebisujinja.html' }
                    ]
                }
            ]
        },
        {
            blockTitle: "Shibuya Evening Experience",
            blockTime: "19:00 - 21:00",
            blockType: "sightseeing",
            blockDescription: "Explore famous Shibuya crossing and Pokemon Center",
            activities: [
                {
                    name: 'Travel to Shibuya',
                    type: 'transit',
                    time: 'Evening',
                    location: 'Ebisu → Shibuya Scramble Crossing',
                    description: 'Take JR Yamanote Line from Ebisu to Shibuya for the famous crossing experience.',
                    highlights: ['Short train ride', 'Approach to famous crossing'],
                    hours: 'Frequent service',
                    website: 'https://japantravel.navitime.com/en/area/jp/route/result/?start=00002025&goal=%7B%27lat%27%3A35.65949%2C%27lon%27%3A139.700451%2C%27spot%27%3A%2702301-pn0003123%27%7D&start_name=Ebisu(Tokyo)&goal_name=Shibuya%20Scramble%20Crossing&cid=&from=route_top_search_box&date_time=2025-11-26T17%3A50&ferry=false&taxi=false',
                    price: '~¥150',
                    reservations: 'None required',
                    transport: 'JR Yamanote Line (6-10 minutes)'
                },
                {
                    name: 'Shibuya Scramble Crossing Experience',
                    type: 'sightseeing',
                    time: 'Evening',
                    location: 'Shibuya Scramble Crossing + Tsutaya Starbucks',
                    description: 'Visit Shibuya Scramble Crossing - visit Starbucks on 2nd floor of Tsutaya for aerial view.',
                    highlights: ['Famous crossing experience', 'Aerial view from Starbucks'],
                    hours: 'Crossing 24/7, Starbucks typically 6:00-22:00',
                    website: 'https://maps.app.goo.gl/Bcoov6egVv8EfmNs6',
                    price: 'Starbucks coffee ~¥500',
                    transport: 'Central Shibuya location'
                },
                {
                    name: 'Pokémon Center Shibuya Visit',
                    type: 'shopping',
                    location: 'Pokémon Center Shibuya (6th floor of PARCO)',
                    description: 'Visit the iconic Pokemon Center for exclusive Japanese Pokemon merchandise and unique items.',
                    highlights: ['Exclusive Japanese Pokemon items', 'Limited merchandise'],
                    hours: '10:00-21:00 daily',
                    website: 'https://maps.app.goo.gl/13wqDSAFbMcbUYtJA',
                    transport: 'Shibuya PARCO building'
                },
                {
                    name: 'Lost Bar - Cocktail Experience (Optional)',
                    type: 'nightlife',
                    time: 'Evening',
                    location: 'Lost Bar, Roppongi',
                    description: 'Optional sophisticated cocktail bar experience in Tokyo\'s nightlife district. Excellent craft cocktails and atmosphere as an alternative to or complement to A10.',
                    highlights: ['Craft cocktail experience'],
                    hours: 'Sun 15:00-23:00, Mon-Tue 18:00-23:00, Wed-Sat 15:00-23:00',
                    website: 'https://maps.app.goo.gl/jFZAdts18N9R97YQ7',
                    price: '¥1,500-2,500 per cocktail',
                    transport: 'Travel from Shibuya to Roppongi via JR/Metro',
                    notes: 'Can be visited as part of evening exploration or as alternative to A10'
                }
            ]
        },
        {
            blockTitle: "Dinner & Nightlife",
            blockTime: "21:00 - 24:00+",
            blockType: "dining",
            blockDescription: "Shibuya dinner followed by Tokyo nightlife at A10",
            activities: [
                {
                    name: 'Dinner in Shibuya',
                    type: 'dining',
                    time: '21:00',
                    location: 'Shibuya restaurant district',
                    description: 'Dinner in Shibuya - explore side streets for ramen, sushi, or department store food halls',
                    highlights: ['First Tokyo dinner', 'Local cuisine', 'Shibuya food scene'],
                    hours: 'Most restaurants open until 22:00-23:00',
                    website: 'Various options available',
                    price: 'Varies by restaurant',
                    reservations: 'Walk-in friendly',
                    transport: 'Throughout Shibuya district'
                },
                {
                    name: 'Travel to A10 (Roppongi)',
                    type: 'transit',
                    time: 'After dinner',
                    location: 'Shibuya → Roppongi (A10)',
                    description: 'Take JR Yamanote Line to Shimbashi, then Tokyo Metro Ginza Line to Toranomon-Hills, then 5-minute walk.',
                    highlights: ['Journey to nightlife district', 'Roppongi approach'],
                    hours: 'Late night service available',
                    website: 'https://www.google.com/maps/place/A10/@35.6469821,139.7062437,310m/data=!3m2!1e3!5s0x60188b413924f475:0x91d9e6d6f5115938!4m6!3m5!1s0x60188b8d0bbc998d:0xdbdb6eb72400c38f!8m2!3d35.6473325!4d139.7073511!16s%2Fg%2F11nnsh78xs',
                    price: 'Transit fare',
                    reservations: 'None required',
                    transport: 'JR Yamanote + Tokyo Metro (25-30 minutes)'
                },
                {
                    name: 'A10 - Tokyo Nightlife Experience',
                    type: 'nightlife',
                    time: 'After dinner',
                    location: 'A10, Roppongi, Tokyo',
                    description: '🍻 Visit A10 - Tokyo nightlife experience in Roppongi area to celebrate your first night in Japan!',
                    highlights: ['Tokyo nightlife scene', 'Speakeasy'],
                    hours: 'Late night hours',
                    website: 'https://www.google.com/maps/place/A10/@35.6469821,139.7062437,310m/data=!3m2!1e3!5s0x60188b413924f475:0x91d9e6d6f5115938!4m6!3m5!1s0x60188b8d0bbc998d:0xdbdb6eb72400c38f!8m2!3d35.6473325!4d139.7073511!16s%2Fg%2F11nnsh78xs?entry=ttu&g_ep=EgoyMDI1MDkwMi4wIKXMDSoASAFQAw%3D%3D',
                    price: 'Cover charge + drinks',
                    transport: '5-minute walk from Toranomon-Hills Station',
                }
            ]
        }
    ],
    
    // Reservations and bookings
    reservations: [
        {
            category: '🏨 Accommodation',
            items: [
                {
                    name: 'HJ PLACE SHIBUYA Airbnb',
                    time: 'November 26, 2025 - Check-in',
                    location: 'Shibuya, Tokyo',
                    status: 'Modern Tokyo accommodation in Shibuya district with easy access to train lines and city attractions',
                    confirmation: 'HMRDDYA2N4',
                    notes: 'Airbnb reservation confirmed',
                    url: 'https://www.airbnb.com/trips/v1/reservation-details/ro/RESERVATION2_CHECKIN/HMRDDYA2N4'
                }
            ]
        }
    ],
    
    
    // Important notes and tips
    notes: [
        '✈️ Pick up Suica/Pasmo card at airport for easy train travel',
        '� Budget: ¥5,000 - ¥10,000 (transport ¥660, Goshuincho ¥2,500, goshuin ¥500, meals, nightlife)',
        '�️ Shopping List: Suitcase, Sling bag, Shopping Bag, Toiletries, Water Bottle',
        '⛩️ Ebisu Shrine closes early - visit before 17:00',
        '� Transportation: Keikyu Airport Line to Shinagawa, then JR Yamanote Line to Ebisu (~¥510, 45-55 minutes)'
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
    
    
    // Detail page reference (now using dynamic page)
    detailPage: 'pages/day-detail.html?day=1'
};
