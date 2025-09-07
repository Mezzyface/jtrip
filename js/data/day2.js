// Day 2 Data - Tokyo Shrines → Mount Fuji
// Thursday, November 27, 2025

window.day2Data = {
    // Basic day information
    day: 'Day 2',
    date: 'Thursday, November 27, 2025',
    location: 'Tokyo Shrines → Mount Fuji (Kawaguchiko)',
    timeRange: '07:00 - 15:30',
    
    // Weather information
    weather: {
        temp: '50°F - 63°F (10°C - 17°C)',
        conditions: 'Cool autumn weather',
        packing: 'Light jacket, comfortable walking shoes, layers for shrine visits'
    },
    
    // Overview highlights for main timeline
    highlights: [
        'Goshuin collection at 5 Tokyo shrines',
        'Harajuku and Shibuya area exploration',
        'CRITICAL train departure to Mount Fuji',
        'Check-in at traditional ryokan in Kawaguchiko',
        'Food and Bedtime'
    ],
    
    // Detailed description
    description: 'Shrine-hopping adventure through Tokyo for goshuin collection, then departing for Mount Fuji area. Multiple beautiful shrines in Harajuku/Shibuya area before traveling to Kawaguchiko for ryokan stay.',
    
    // Activity blocks for detailed timeline
    activities: [
        // Early morning departure and setup
        {
            blockTitle: "Early Departure & Luggage Storage",
            blockTime: "07:00 - 08:00",
            blockType: "logistics",
            blockDescription: "Check out, travel to Shinjuku, and prepare for shrine hopping",
            activities: [
                {
                    name: 'Check out of Ebisu accommodation',
                    type: 'logistics',
                    time: '07:00',
                    location: 'Ebisu area',
                    description: 'Check out of accommodation in Ebisu area, head to Shinjuku Station',
                    highlights: ['Early start for full day', 'Luggage preparation', 'Final Tokyo accommodation'],
                    transport: 'Walk to Ebisu Station'
                },
                {
                    name: 'Travel: Ebisu to Shinjuku Station',
                    type: 'transit',
                    time: '07:00 - 07:15',
                    location: 'Ebisu → Shinjuku',
                    description: 'Travel from Ebisu to Shinjuku Station via JR Yamanote Line for luggage storage',
                    highlights: ['Quick connection', 'Major station access', 'Luggage storage preparation'],
                    hours: 'JR operates 05:00-24:30',
                    website: 'https://japantravel.navitime.com/en/area/jp/route/result/?start=00002025&goal=%7B%27lat%27%3A35.689579%2C%27lon%27%3A139.700676%2C%27spot%27%3A%2702011-00004254%27%7D&start_name=Ebisu(Tokyo)&goal_name=Shinjuku&cid=&from=route_top_search_box&date_time=2025-11-27T07%3A00&ferry=false&taxi=false',
                    price: '~¥170 (JR Pass covers)'
                },
                {
                    name: 'Luggage Storage at Shinjuku',
                    type: 'logistics',
                    time: '07:30',
                    location: 'Shinjuku Station',
                    description: 'Drop off bags in coin locker or luggage storage at Shinjuku Station',
                    highlights: ['Hands-free shrine hopping', 'Central location', 'Easy retrieval later'],
                    hours: 'Coin lockers available 24/7',
                    price: '¥300-600 depending on size'
                },
                {
                    name: 'Travel: Shinjuku to Meiji Shrine area',
                    type: 'transit',
                    time: '07:30 - 07:40',
                    location: 'Shinjuku → Harajuku',
                    description: 'Travel from Shinjuku to Meiji Shrine area via JR Yamanote Line',
                    highlights: ['Quick connection', 'Shrine area access', 'Start of goshuin tour'],
                    hours: 'JR operates 05:00-24:30',
                    website: 'https://japantravel.navitime.com/en/area/jp/route/result/?start=00004254&goal=%7B%27lat%27%3A35.67637%2C%27lon%27%3A139.699365%2C%27spot%27%3A%2702301-1300512%27%7D&start_name=Shinjuku&goal_name=Meiji%20Shrine&cid=&from=route_top_search_box&date_time=2025-11-27T07%3A00&ferry=false&taxi=false',
                    price: '~¥170 (JR Pass covers)',
                    transport: 'JR Yamanote Line (4-6 minutes)'
                }
            ]
        },
        
        // Morning shrine visits
        {
            blockTitle: "🗾 Shrine-hopping Adventure: Goshuin Collection",
            blockTime: "08:00 - 12:00",
            blockType: "exploration",
            blockDescription: "Visit 5 beautiful shrines across Harajuku and Shibuya for goshuin collection",
            activities: [
                {
                    name: 'Meiji Shrine (Meiji Jingu)',
                    type: 'shrine',
                    time: '08:00 - 09:35 (1hr 20min)',
                    location: 'Shibuya City, Tokyo',
                    description: 'Start your shrine-hopping adventure at Tokyo\'s most famous shrine. Dedicated to Emperor Meiji and Empress Shoken, perfect for goshuin collection.',
                    highlights: ['Tokyo\'s most famous shrine', 'Beautiful forest setting', 'Traditional architecture', 'Famous goshuin stamps'],
                    hours: 'Sunrise to sunset (approximately 06:00-17:00 in November)',
                    website: 'https://www.meijijingu.or.jp/en/feelshinto/3.php',
                    additionalLinks: [
                        {
                            title: 'Navigate to Shrine',
                            url: 'https://maps.app.goo.gl/yvm7qBZyZxeaYFPQ7'
                        }
                    ],
                    price: 'Free admission, goshuin ~¥300',
                    reservations: 'None required',
                    transport: 'JR Yamanote Line to Harajuku Station (West Exit), 1-minute walk'
                },
                {
                    name: 'Walking Route: Meiji to Togo-jinja',
                    type: 'transit',
                    time: '09:35 - 09:45',
                    location: 'Meiji Shrine → Togo-jinja',
                    description: 'Walk from Meiji Shrine to Togo-jinja Shrine in Harajuku area',
                    highlights: ['Scenic walk', 'Harajuku area', 'Between shrines'],
                    hours: 'Walking route available 24/7',
                    website: 'https://maps.app.goo.gl/9hrvJjaEx6aBwdCg7',
                    price: 'Free',
                    reservations: 'None required',
                    transport: 'Walk (6-7 minutes)'
                },
                {
                    name: 'Togo-jinja Shrine',
                    type: 'shrine',
                    time: '09:45 - 10:20 (35min)',
                    location: '1-5-3 Jingumae, Shibuya City, Tokyo',
                    description: 'Visit this historic shrine dedicated to Admiral Togo Heihachiro. Beautiful architecture in the heart of Harajuku area.',
                    highlights: ['Historic military connection', 'Beautiful architecture', 'Quiet urban oasis', 'Unique goshuin stamps'],
                    hours: '06:00-17:00',
                    website: 'https://togojinja.or.jp/amulet',
                    additionalLinks: [
                        {
                            title: 'Navigate to Shrine',
                            url: 'https://maps.app.goo.gl/mreRoTzuLsWqs2FfA'
                        }
                    ],
                    price: 'Free admission, goshuin ~¥300',
                    reservations: 'None required',
                    transport: 'Short walk from Meiji Shrine'
                },
                {
                    name: 'Walking Route: To Harajuku Lunch Area',
                    type: 'transit',
                    time: '10:20 - 10:30',
                    location: 'Togo-jinja → Harajuku dining',
                    description: 'Walk to Harajuku lunch area via Omotesando or Cat Street',
                    highlights: ['Omotesando exploration', 'Cat Street culture', 'Dining options'],
                    hours: 'Walking route available 24/7',
                    website: 'https://maps.app.goo.gl/YWbZYf7BGom6P6pJA',
                    price: 'Free',
                    reservations: 'None required',
                    transport: 'Walk (8-10 minutes)'
                },
                {
                    name: 'Lunch in Harajuku',
                    type: 'dining',
                    time: '11:00 - 12:00',
                    location: 'Harajuku area',
                    description: 'Lunch in Harajuku - explore Omotesando, Cat Street, or backstreets of Harajuku',
                    highlights: ['Harajuku culture', 'Multiple dining options', 'Local atmosphere', 'Energy for shrine visits'],
                    hours: 'Varies by restaurant (most open 11:00-21:00)',
                    price: '¥1,000-2,000',
                    reservations: 'Walk-in friendly options available',
                    transport: 'Walking distance in Harajuku area'
                },
                {
                    name: 'Walking Route: Harajuku to Onden Shrine',
                    type: 'transit',
                    time: '12:00 - 12:10',
                    location: 'Harajuku → Onden Shrine',
                    description: 'Walk from Harajuku to Onden Shrine in Shibuya area',
                    highlights: ['Shibuya approach', 'Local neighborhoods', 'Shrine discovery'],
                    hours: 'Walking route available 24/7',
                    website: 'https://maps.app.goo.gl/atdxFjvUvLUwu83e7',
                    price: 'Free',
                    reservations: 'None required',
                    transport: 'Walk (5-10 minutes)'
                },
                {
                    name: 'Onden Shrine (穏田神社)',
                    type: 'shrine',
                    time: '12:10 - 12:40 (30 min)',
                    location: 'Shibuya area, Tokyo',
                    description: 'Visit Onden Shrine - peaceful local shrine in the Shibuya area. Perfect for collecting unique goshuin stamps.',
                    highlights: ['Local neighborhood shrine', 'Intimate atmosphere', 'Traditional goshuin', 'Hidden gem in busy area'],
                    hours: '24 hours (goshuin office varies)',
                    website: 'https://onden.jp/items/',
                    additionalLinks: [
                        {
                            title: 'Navigate to Shrine',
                            url: 'https://maps.app.goo.gl/NdsQCNcR2bXTjPkcA'
                        }
                    ],
                    price: 'Free admission, goshuin ~¥300',
                    reservations: 'None required',
                    transport: 'Walk from Harajuku area'
                },
                {
                    name: 'Walking Route: Onden to Kitaya Inari',
                    type: 'transit',
                    time: '12:40 - 12:55',
                    location: 'Onden → Kitaya Inari',
                    description: 'Short walk to Kitaya Inari Shrine in nearby Shibuya area',
                    highlights: ['Shibuya exploration', 'Local neighborhoods', 'Inari shrine approach'],
                    hours: 'Walking route available 24/7',
                    website: 'https://maps.app.goo.gl/utHakHJ8PJccGfz96',
                    price: 'Free',
                    reservations: 'None required',
                    transport: 'Walk (10-12 minutes)'
                },
                {
                    name: 'Kitaya Inari Shrine (北谷稲荷神社)',
                    type: 'shrine',
                    time: '12:55 - 13:20 (25 min)',
                    location: 'Shibuya area, Tokyo',
                    description: 'Visit Kitaya Inari Shrine - traditional Inari shrine featuring beautiful fox deities and red torii gates.',
                    highlights: ['Inari fox statues', 'Red torii gates', 'Traditional architecture', 'Unique Inari goshuin'],
                    hours: '24 hours (goshuin office hours may vary)',
                    website: 'https://jinjamemo.com/archives/kitayainarijinja.html#toc24',
                    additionalLinks: [
                        {
                            title: 'Navigate to Shrine',
                            url: 'https://maps.app.goo.gl/1MZoi6S4n5Esv3JCA'
                        }
                    ],
                    price: 'Free admission, goshuin ~¥300',
                    reservations: 'None required',
                    transport: 'Walk from Onden Shrine'
                },
                {
                    name: 'Walking Route: Kitaya to Miyamasumitake',
                    type: 'transit',
                    time: '13:20 - 13:40',
                    location: 'Kitaya Inari → Miyamasumitake',
                    description: 'Walk to Miyamasumitake Shrine in central Shibuya',
                    highlights: ['Central Shibuya', 'Final shrine approach', 'Urban exploration'],
                    hours: 'Walking route available 24/7',
                    website: 'https://maps.app.goo.gl/CnH1rLgSSRcWi4dP9',
                    price: 'Free',
                    reservations: 'None required',
                    transport: 'Walk (15-18 minutes)'
                },
                {
                    name: 'Miyamasumitake Shrine (宮益御嶽神社)',
                    type: 'shrine',
                    time: '13:40 - 14:00 (20 min)',
                    location: 'Central Shibuya, Tokyo',
                    description: 'Visit Miyamasumitake Shrine - final shrine in your goshuin collection tour. Traditional neighborhood shrine in central Shibuya.',
                    highlights: ['Completion of shrine circuit', 'Final goshuin collection', 'Central Shibuya location', 'Traditional architecture'],
                    hours: '24 hours (goshuin office hours may vary)',
                    website: 'https://shibuyamiyamasu.jp/?page_id=396',
                    additionalLinks: [
                        {
                            title: 'Navigate to Shrine',
                            url: 'https://maps.app.goo.gl/MrKPzY4c8KzzVRju8'
                        }
                    ],
                    price: 'Free admission, goshuin ~¥300',
                    reservations: 'None required',
                    transport: 'Walk from Kitaya Inari Shrine'
                }
            ]
        },
        
        // Critical preparation and departure
        {
            blockTitle: "🚅 CRITICAL PREPARATION: Mount Fuji Journey",
            blockTime: "14:00 - 15:30",
            blockType: "travel",
            blockDescription: "Final preparation and essential train departure - cannot be missed!",
            activities: [
                {
                    name: 'Walking Route: Shrine to Shibuya Station',
                    type: 'transit',
                    time: '14:00 - 14:10',
                    location: 'Miyamasumitake → Shibuya Station',
                    description: 'Walk from Miyamasumitake Shrine to Shibuya Station',
                    highlights: ['Shibuya Station access', 'Train preparation', 'Final shrine departure'],
                    hours: 'Walking route available 24/7',
                    website: 'https://maps.app.goo.gl/hhsF9J2gxXEkfTAF9',
                    price: 'Free',
                    reservations: 'None required',
                    transport: 'Walk (5-8 minutes)'
                },
                {
                    name: 'Brief Rest at Shibuya Station',
                    type: 'logistics',
                    time: '14:10',
                    location: 'Shibuya Station',
                    description: 'Arrive at Shibuya Station - brief rest and preparation for return to Shinjuku',
                    highlights: ['Rest break', 'Travel preparation', 'Station facilities'],
                    hours: 'Station operates 05:00-24:30',
                    price: 'No additional cost',
                    reservations: 'None required',
                    transport: 'Major JR station hub'
                },
                {
                    name: 'CRITICAL: Return to Shinjuku',
                    type: 'transit',
                    time: '14:10 - 14:30',
                    location: 'Shibuya → Shinjuku',
                    description: 'Return to Shinjuku Station to retrieve luggage for Mount Fuji departure',
                    highlights: ['Luggage retrieval', 'Platform navigation', '⚠️ CRITICAL timing for Mount Fuji departure'],
                    hours: 'JR operates 05:00-24:30',
                    website: 'https://japantravel.navitime.com/en/area/jp/route/result/?start=%7B%27lat%27%3A35.658034%2C%27lon%27%3A139.701636%7D&goal=00004254&start_name=Shibuya%20Area&goal_name=Shinjuku&cid=&from=route_top_search_box',
                    price: 'JR Pass or ¥170 local fare',
                    reservations: 'None required for local transport',
                    transport: 'JR Yamanote Line (15-20 minutes)',
                    notes: 'Allow extra time for luggage retrieval and platform navigation'
                },
                {
                    name: '⚠️ CRITICAL: Platform 10 Preparation',
                    type: 'logistics',
                    time: '15:00',
                    location: 'Shinjuku Station',
                    description: '⚠️ CRITICAL: Arrive at Shinjuku Station and retrieve your luggage, Find Platform 10 for Kaiji 35',
                    highlights: ['Luggage retrieval', 'Platform 10 navigation', '⚠️ CANNOT BE MISSED'],
                    hours: 'Platform access available',
                    price: 'No additional cost for platform access',
                    reservations: 'Reserved seats already confirmed',
                    transport: 'Within Shinjuku Station complex',
                    notes: '🚨 This is the LAST train to Mount Fuji today!'
                },
                {
                    name: '🚅 Limited Express Kaiji 35 DEPARTURE',
                    type: 'train',
                    time: '15:30 sharp (Platform 10)',
                    location: 'Shinjuku Station → Ōtsuki Station',
                    description: 'CRITICAL reserved seats on Limited Express from Shinjuku to Ōtsuki - Platform 10 departure at 15:30 sharp! Last train to Mount Fuji today',
                    highlights: ['⚠️ CRITICAL DEPARTURE', 'Reserved seating confirmed', 'Mount Fuji approach begins', 'Scenic mountain views'],
                    hours: 'Departure 15:30 sharp - arrive early!',
                    website: 'https://www.jreast.co.jp/e/',
                    additionalLinks: [
                        {
                            title: 'Complete Route to Kawaguchiko',
                            url: 'https://japantravel.navitime.com/en/area/jp/route/result/?start=00004254&goal=00001065&start_name=Shinjuku&goal_name=Kawaguchiko&cid=&from=route_top_search_box&date_time=2025-11-27T15%3A20&ferry=false&taxi=false'
                        },
                        {
                            title: 'Fujisan View Express Connection',
                            url: 'https://www.fujikyu-railway.jp/en/'
                        }
                    ],
                    price: '~¥2,700 total (JR Pass covers Kaiji portion)',
                    reservations: '⭐ CONFIRMED: KAIJI35-271125 + FVE13-271125',
                    transport: 'Limited Express + Fujisan View Express connection',
                    notes: 'Total journey: 2 hours 26 minutes to Kawaguchiko. 🚨 MUST NOT MISS!'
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
                    name: 'Aoiso Ryokan (あおい荘)',
                    time: 'Check-in after arrival',
                    description: 'Traditional Japanese ryokan accommodation in Kawaguchiko with Mount Fuji views and kaiseki dinner',
                    url: 'https://www.airbnb.com/trips/v1/reservation-details/ro/RESERVATION2_CHECKIN/HMKCYQKHZZ',
                    location: 'Kawaguchiko, Mount Fuji area',
                    status: 'Confirmed reservation',
                    confirmation: 'HMKCYQKHZZ',
                    notes: 'Traditional tatami rooms, onsen hot springs, Mount Fuji views, kaiseki dinner'
                }
            ]
        },
        {
            category: '🚅 Transportation',
            items: [
                {
                    name: 'Limited Express Kaiji 35',
                    time: '15:30 departure (Platform 10)',
                    description: 'CRITICAL reserved seats on Limited Express from Shinjuku to Ōtsuki - Platform 10 departure at 15:30 sharp!',
                    url: 'https://www.jreast.co.jp/e/',
                    location: 'Shinjuku to Ōtsuki',
                    status: '⚠️ CRITICAL - Last train to Mount Fuji today',
                    confirmation: 'KAIJI35-271125',
                    notes: 'Platform 10, reserved seats, connects to Fujisan View Express'
                },
                {
                    name: 'Fujisan View Express 13',
                    time: 'Connects from Kaiji 35',
                    description: 'Reserved seats on scenic train from Ōtsuki to Kawaguchiko with Mount Fuji views - connects from Limited Express Kaiji 35',
                    url: 'https://www.fujikyu-railway.jp/en/',
                    location: 'Ōtsuki to Kawaguchiko',
                    status: 'Scenic connection confirmed',
                    confirmation: 'FVE13-271125',
                    notes: 'Mount Fuji views, direct to Kawaguchiko Station'
                }
            ]
        }
    ],
    
    // Travel routes summary
    travelRoutes: [
        {
            name: 'Ebisu to Shinjuku Station',
            description: 'Morning journey from accommodation area to Shinjuku for shrine hopping departure',
            url: 'https://japantravel.navitime.com/en/area/jp/route/result/?start=00002025&goal=00004254&start_name=Ebisu(Tokyo)&goal_name=Shinjuku&cid=&from=route_top_search_box&ferry=false&taxi=false',
            duration: '10-15 minutes',
            cost: '~¥170',
            method: 'JR Yamanote Line'
        },
        {
            name: 'Shinjuku to Harajuku Station',
            description: 'Travel to shrine hopping starting point in Harajuku area near Meiji Shrine',
            url: 'https://japantravel.navitime.com/en/area/jp/route/result/?start=00004254&goal=00002128&start_name=Shinjuku&goal_name=Harajuku&cid=&from=route_top_search_box&ferry=false&taxi=false',
            duration: '4-6 minutes',
            cost: '~¥170',
            method: 'JR Yamanote Line'
        },
        {
            name: 'Shinjuku to Kawaguchiko Station',
            description: 'Complete Mount Fuji journey via Limited Express Kaiji 35 and Fujisan View Express to reach ryokan destination',
            url: 'https://japantravel.navitime.com/en/area/jp/route/result/?start=00004254&goal=00001065&start_name=Shinjuku&goal_name=Kawaguchiko&cid=&from=route_top_search_box&date_time=2025-11-27T15%3A20&ferry=false&taxi=false',
            duration: '2 hours 26 minutes',
            cost: '~¥2,700',
            method: 'Limited Express + Local Train'
        }
    ],
    
    // Important notes and tips
    notes: [
        '🚨 CRITICAL: Limited Express Kaiji 35 at 15:30 cannot be missed - LAST TRAIN!',
        '⛩️ Bring a goshuin book or papers for shrine stamp collection',
        '💴 Carry cash for goshuin fees (usually ¥300-500 each)',
        '👟 Comfortable walking shoes essential for shrine hopping',
        '🎒 Pack light for train travel to Mount Fuji',
        '📱 Download offline maps for shrine locations',
        '🗾 Total budget: ¥15,000-¥25,000 (includes trains, meals, shrines, ryokan)'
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
        { emoji: '🏛️', title: 'Traditional Shrine Architecture' },
        { emoji: '🚅', title: 'Mount Fuji Train Journey' },
        { emoji: '🗾', title: 'Tokyo to Mountain Transition' }
    ],
    
    // Detail page reference
    detailPage: 'pages/day-detail.html?day=2'
};
