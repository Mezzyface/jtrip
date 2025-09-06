// Day 1 Data - Tokyo Arrival
// Wednesday, November 26, 2025

const day1Data = {
    // Basic day information
    day: 'Day 1',
    date: 'Wednesday, November 26, 2025',
    location: 'Tokyo Arrival',
    timeRange: '14:50 - 24:00',
    
    // Weather information
    weather: {
        temp: '50°F - 63°F (10°C - 17°C)',
        conditions: 'Cool autumn weather',
        packing: 'Light jacket, comfortable walking shoes, layers for temperature changes'
    },
    
    // Overview highlights for main timeline
    highlights: [
        'Haneda Airport arrival (14:50 JST)',
        'First goshuin at Ebisu Shrine',
        'Shibuya Scramble Crossing experience',
        'Lost Bar cocktails & A10 nightlife'
    ],
    
    // Detailed description
    description: 'Arrival day in Tokyo! Landing at Haneda Airport, traveling to Shibuya, starting your cultural journey with your first goshuin at Ebisu Shrine, experiencing the famous Shibuya crossing, and celebrating your first night in Japan with cocktails at Lost Bar and nightlife at A10.',
    
    // Detailed activities for the day page
    activities: [
        {
            time: '14:50',
            title: 'Arrive at Tokyo International (Haneda) Airport',
            description: 'Clear immigration, collect luggage, and go through customs',
            details: [
                'Terminal: Haneda Airport (HND) Terminal 3',
                'Process: Clear immigration, collect luggage, and go through customs',
                'Time: 2:50pm JST - Allow 30-45 minutes for processing'
            ],
            resources: [
                '🛂 Complete immigration and customs',
                '🎫 Pick up Suica/Pasmo card for easy train travel',
                '💰 Withdraw cash from ATM if needed',
                '🛍️ Shopping List: Suitcase, Sling bag, Shopping Bag, Toiletries, Water Bottle'
            ],
            transportation: {
                title: '🚇 Next: Airport to Ebisu Station',
                route: [
                    { icon: '✈️', step: 'Haneda Airport Terminal 3' },
                    { icon: '🚅', step: 'Keikyu Line to Shinagawa' },
                    { icon: '🚇', step: 'JR Yamanote Line to Ebisu' }
                ],
                duration: '45-55 minutes',
                cost: '~¥510',
                link: 'https://japantravel.navitime.com/en/area/jp/route/result/?start=%7B%27lat%27%3A35.544982%2C%27lon%27%3A139.769184%2C%27spot%27%3A%2702301-1404578%27%7D&goal=00002025&start_name=Haneda%20Airport%20Terminal%203&goal_name=Ebisu(Tokyo)&cid=&from=route_top_search_box&date_time=2025-11-26T15%3A50&ferry=false&taxi=false'
            }
        },
        {
            time: 'Before 17:00',
            title: 'Visit Ebisu Shrine - First Goshuin Experience',
            description: 'Purchase Goshuincho (stamp book) and receive your first goshuin',
            details: [
                'Purpose: Purchase Goshuincho (stamp book) and receive your first goshuin',
                'Cultural Significance: Start your spiritual journey in Japan',
                'Cost: Goshuincho ~¥2,500, Goshuin ~¥500'
            ],
            resources: [
                '🏛️ Visit <a href="https://maps.app.goo.gl/6bjWpLGNd6te9iqE8" target="_blank">Ebisu Shrine</a>',
                '🏪 Stop at <a href="https://maps.app.goo.gl/GsJNyLmWwg3JBntX9" target="_blank">Shrine Store</a>',
                '📖 Purchase your Goshuincho (stamp book)',
                '🖋️ Receive your first goshuin stamp',
                '📚 Learn about <a href="https://jinjamemo.com/archives/ebisujinja.html" target="_blank">Ebisu Shrine</a>'
            ],
            transportation: {
                title: '🚇 Next: Ebisu to Shibuya',
                route: [
                    { icon: '🏛️', step: 'Ebisu Station' },
                    { icon: '🚇', step: 'JR Yamanote Line to Shibuya' }
                ],
                duration: '6-10 minutes',
                cost: '~¥150',
                link: 'https://japantravel.navitime.com/en/area/jp/route/result/?start=00002025&goal=%7B%27lat%27%3A35.65949%2C%27lon%27%3A139.700451%2C%27spot%27%3A%2702301-pn0003123%27%7D&start_name=Ebisu(Tokyo)&goal_name=Shibuya%20Scramble%20Crossing&cid=&from=route_top_search_box&date_time=2025-11-26T17%3A50&ferry=false&taxi=false'
            }
        },
        {
            time: '19:00',
            title: 'Shibuya Scramble Crossing Experience',
            description: 'World\'s busiest pedestrian crossing with aerial view from Starbucks',
            details: [
                'Location: World\'s busiest pedestrian crossing',
                'Experience: Visit Starbucks on 2nd floor of Tsutaya for aerial view',
                'Photo Op: Perfect for capturing iconic Tokyo moments'
            ],
            resources: [
                '🚶‍♂️ Experience the famous Shibuya crossing',
                '☕ Visit <a href="https://maps.app.goo.gl/3mX9Z8v3mU6y2b9K8" target="_blank">Tsutaya Starbucks</a> (2nd floor)',
                '📸 Take photos from aerial viewpoint',
                '🏙️ Enjoy the Tokyo cityscape',
                '🎥 Capture the crossing from above'
            ]
        },
        {
            time: '20:00',
            title: 'Pokémon Center Shibuya',
            description: 'Official Pokémon merchandise and exclusive items',
            details: [
                'Location: 6th floor of PARCO building',
                'Experience: Official Pokémon merchandise and exclusive items',
                'Perfect for: Souvenirs and Japanese pop culture'
            ],
            resources: [
                '🛒 Browse exclusive Japanese Pokémon merchandise',
                '🎁 Pick up unique souvenirs',
                '📱 Check out Japan-exclusive items',
                '📍 <a href="https://maps.app.goo.gl/8mXG7bX4o7tX9m3K8" target="_blank">Pokémon Center Shibuya</a>'
            ]
        },
        {
            time: '21:00',
            title: 'Dinner in Shibuya',
            description: 'Explore side streets for authentic dining',
            details: [
                'Options: Explore side streets for authentic dining',
                'Cuisine: Ramen, sushi, or department store food halls',
                'Experience: First authentic Japanese meal'
            ],
            resources: [
                '🍜 Local ramen shops in side streets',
                '🍣 Sushi restaurants',
                '🏬 Department store food halls (depachika)',
                '🥘 Izakaya for traditional Japanese dining',
                '💰 Budget: ¥2,000-4,000'
            ]
        },
        {
            time: '22:00',
            title: '🍸 Lost Bar - Pre-Game Cocktails',
            description: 'Hidden speakeasy-style cocktail bar',
            details: [
                'Location: Hidden speakeasy-style cocktail bar',
                'Purpose: Sophisticated cocktails before the main nightlife experience',
                'Duration: 30 minutes for drinks and atmosphere'
            ],
            resources: [
                '🍸 High-quality craft cocktails',
                '🎯 Intimate, hidden bar atmosphere',
                '🌃 Perfect pre-game spot before A10',
                '🌐 <a href="https://lostjapan.com/" target="_blank">Lost Bar Official Site</a>'
            ]
        },
        {
            time: '22:30',
            title: '🍻 A10 - Tokyo Nightlife Experience',
            description: 'Celebrate your first night in Japan!',
            details: [
                'Location: Roppongi area - Tokyo\'s famous nightlife district',
                'Purpose: Celebrate your first night in Japan!',
                'Duration: 2 hours of Tokyo nightlife experience'
            ],
            resources: [
                '🎉 Perfect way to celebrate arrival in Japan',
                '🌃 Experience Tokyo\'s famous nightlife scene',
                '🍻 International atmosphere in Roppongi',
                '📍 <a href="https://www.google.com/maps/place/A10/@35.6469821,139.7062437,310m/data=!3m2!1e3!5s0x60188b413924f475:0x91d9e6d6f5115938!4m6!3m5!1s0x60188b8d0bbc998d:0xdbdb6eb72400c38f!8m2!3d35.6473325!4d139.7073511!16s%2Fg%2F11nnsh78xs?entry=ttu&g_ep=EgoyMDI1MDkwMi4wIKXMDSoASAFQAw%3D%3D" target="_blank">A10 Location</a>'
            ],
            transportation: {
                title: '🚇 Shibuya → A10 (Roppongi)',
                route: [
                    { icon: '🚇', step: 'JR Yamanote Line to Shimbashi' },
                    { icon: '🚇', step: 'Tokyo Metro Ginza Line to Toranomon-Hills' },
                    { icon: '🚶‍♂️', step: '5 minute walk to A10' }
                ],
                duration: '25-30 minutes'
            }
        }
    ],
    
    // Reservations and bookings
    reservations: [
        {
            name: 'HJ PLACE SHIBUYA Airbnb',
            description: 'Modern Tokyo accommodation in Shibuya district with easy access to train lines and city attractions',
            url: 'https://www.airbnb.com/trips/v1/reservation-details/ro/RESERVATION2_CHECKIN/HMRDDYA2N4',
            confirmationCode: 'HMRDDYA2N4',
            location: 'Shibuya, Tokyo'
        }
    ],
    
    // Essential links organized by category
    links: [
        {
            category: '✈️ Flight & Transportation',
            links: [
                { name: 'Haneda Airport Info', url: 'https://www.haneda-airport.jp/inter/en/' },
                { name: 'Navitime Route Planner', url: 'https://japantravel.navitime.com/en/' },
                { name: 'JR East (Train Info)', url: 'https://www.jreast.co.jp/e/' },
                { name: 'Tokyo Metro', url: 'https://www.tokyometro.jp/en/' }
            ]
        },
        {
            category: '🏨 Accommodation',
            links: [
                { name: 'HJ PLACE SHIBUYA Airbnb', url: 'https://www.airbnb.com/trips/v1/reservation-details/ro/RESERVATION2_CHECKIN/HMRDDYA2N4' },
                { name: 'Confirmation: HMRDDYA2N4', url: null },
                { name: 'Directions to Accommodation', url: 'https://www.google.com/maps' }
            ]
        },
        {
            category: '🏛️ Cultural Sites',
            links: [
                { name: 'Ebisu Shrine', url: 'https://maps.app.goo.gl/6bjWpLGNd6te9iqE8' },
                { name: 'Shrine Store', url: 'https://maps.app.goo.gl/GsJNyLmWwg3JBntX9' },
                { name: 'Ebisu Shrine Info', url: 'https://jinjamemo.com/archives/ebisujinja.html' },
                { name: 'Tsutaya Starbucks', url: 'https://maps.app.goo.gl/3mX9Z8v3mU6y2b9K8' }
            ]
        },
        {
            category: '🛍️ Shopping & Nightlife',
            links: [
                { name: 'Pokémon Center Shibuya', url: 'https://maps.app.goo.gl/8mXG7bX4o7tX9m3K8' },
                { name: 'Lost Bar', url: 'https://lostjapan.com/' },
                { name: 'A10 Roppongi', url: 'https://www.google.com/maps/place/A10/@35.6469821,139.7062437,310m/' },
                { name: 'Tabelog (Restaurant Reviews)', url: 'https://tabelog.com/en/' }
            ]
        }
    ],
    
    // Important notes and tips
    notes: [
        'Budget: ¥5,000 - ¥10,000 (includes transport ¥660, Goshuincho ¥2,500, goshuin ¥500, meals, nightlife & activities)',
        'Shopping List: Suitcase, Sling bag, Shopping Bag, Toiletries, Water Bottle',
        'Cash: Pick up Suica/Pasmo card at airport for easy train travel',
        'Goshuin Experience: Purchase Goshuincho (¥2,500) and receive first goshuin (¥500) at Ebisu Shrine',
        'Transportation: Keikyu Airport Line to Shinagawa, then JR Yamanote Line to Ebisu (Total: ¥510, 45-55 minutes)',
        'Emergency Numbers: Police: 110, Fire/Medical: 119',
        'Arrival Time: 14:50 JST - Allow time for immigration and customs'
    ],
    
    // Cultural tips for the day
    culturalTips: [
        'Bow slightly when thanking someone',
        'Remove shoes when entering traditional spaces',
        'Keep voices low on trains',
        'Have exact change ready for temples'
    ],
    
    // Photo opportunities
    photoOps: [
        { emoji: '✈️', title: 'Haneda Airport Arrival' },
        { emoji: '🏛️', title: 'First Goshuin' },
        { emoji: '🚶‍♂️', title: 'Shibuya Crossing' },
        { emoji: '🌃', title: 'Tokyo Nightlife' }
    ],
    
    // Detail page reference
    detailPage: 'pages/day1.html'
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = day1Data;
} else {
    window.day1Data = day1Data;
}
