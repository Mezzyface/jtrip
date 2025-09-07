# Japan Trip Website - Data Structure Documentation
## Standardized Format for All Day Data Files

**Last Updated**: September 7, 2025  
**Current Implementation**: Day 1 ✅, Day 2 ✅

---

## 📋 **CRITICAL STRUCTURE RULES**

### **File Naming Convention:**
- `js/data/day1.js`, `js/data/day2.js`, etc.
- Global variable: `window.day1Data`, `window.day2Data`, etc.

### **Required Top-Level Structure:**
```javascript
window.dayXData = {
    // ===== BASIC DAY INFORMATION =====
    day: 'Day X',
    date: 'DayOfWeek, Month DD, YYYY',
    location: 'Primary Location → Secondary Location',
    timeRange: 'HH:MM - HH:MM',
    
    // ===== WEATHER INFORMATION =====
    weather: {
        temp: 'Temperature range (°F and °C)',
        conditions: 'Weather description',
        packing: 'Packing recommendations'
    },
    
    // ===== OVERVIEW HIGHLIGHTS =====
    highlights: [
        'Main highlight 1',
        'Main highlight 2', 
        'Main highlight 3',
        'Main highlight 4' // 3-4 highlights max
    ],
    
    // ===== DETAILED DESCRIPTION =====
    description: 'Single paragraph describing the full day experience...',
    
    // ===== MAIN ACTIVITIES ARRAY =====
    activities: [
        // Activity blocks go here (see structure below)
    ],
    
    // ===== RESERVATIONS STRUCTURE =====
    reservations: [
        // Reservation categories go here (see structure below)
    ],
    
    // ===== ADDITIONAL SECTIONS =====
    travelRoutes: [], // Optional travel route summaries
    notes: [], // Important notes array
    culturalTips: [], // Cultural guidance array
    photoOps: [], // Photo opportunity objects
    detailPage: 'pages/day-detail.html?day=X'
};
```

---

## 🏗️ **ACTIVITY BLOCK STRUCTURE**

### **Block Format:**
```javascript
{
    blockTitle: "Block Name (with emoji if appropriate)",
    blockTime: "HH:MM - HH:MM",
    blockType: "block_category", // See types below
    blockDescription: "Brief description of what happens in this block",
    activities: [
        // Individual activities array (see structure below)
    ]
}
```

### **Block Types:**
- `"arrival"` - Airport arrivals, major transitions
- `"logistics"` - Check-in/out, luggage, preparation
- `"exploration"` - Sightseeing, shrine visits, cultural activities
- `"dining"` - Meals, food experiences
- `"travel"` - Transportation, critical departures
- `"entertainment"` - Nightlife, shows, experiences

---

## 🎯 **INDIVIDUAL ACTIVITY STRUCTURE**

### **Required Properties:**
```javascript
{
    name: 'Activity Name',
    type: 'activity_type', // See types below
    time: 'HH:MM - HH:MM (duration info)',
    location: 'Specific address or area',
    description: 'Detailed description explaining what happens',
    highlights: ['Key point 1', 'Key point 2', 'Key point 3'], // 2-4 highlights
    hours: 'Operating hours or relevant time info',
    price: 'Cost information or "Free" or "No additional cost"',
    reservations: 'Reservation requirements or "None required"',
    transport: 'How to get there or transportation method'
}
```

### **Activity Types:**
- `"arrival"`, `"departure"` - Major transitions
- `"transit"`, `"train"`, `"bus"` - Transportation
- `"shrine"`, `"temple"`, `"museum"` - Cultural sites
- `"dining"`, `"drinks"` - Food and beverage
- `"logistics"`, `"shopping"` - Practical activities
- `"entertainment"`, `"nightlife"` - Fun activities

### **Optional Properties:**
```javascript
{
    // SINGLE LINK (for activities with one main link)
    website: 'https://primary-website-url.com',
    
    // MULTIPLE LINKS (for activities with multiple links)
    additionalLinks: [
        {
            title: 'Link Description',
            url: 'https://link-url.com'
        },
        {
            title: 'Another Link',
            url: 'https://another-url.com'
        }
    ],
    
    // ADDITIONAL OPTIONAL FIELDS
    notes: 'Extra important information',
    confirmation: 'BOOKING_CODE_123', // For reservations
    status: 'Status information' // For bookings
}
```

---

## 🔗 **LINK HANDLING RULES**

### **Link Decision Matrix:**
- **No Links**: Omit both `website` and `additionalLinks`
- **Single Link**: Use `website: 'url'`  
- **Multiple Links**: Use `additionalLinks` array with title/url objects
- **Never Use Both**: Don't use `website` AND `additionalLinks` together

### **Multiple Links Examples:**
```javascript
// Shrine with website + navigation
additionalLinks: [
    {
        title: 'Official Shrine Website',
        url: 'https://shrine-website.jp'
    },
    {
        title: 'Navigate to Shrine', 
        url: 'https://maps.app.goo.gl/xyz'
    }
]

// Train with multiple route options
additionalLinks: [
    {
        title: 'Complete Route Planner',
        url: 'https://navitime-route.com'
    },
    {
        title: 'Train Company Info',
        url: 'https://jr-east.co.jp'
    }
]
```

---

## 🏨 **RESERVATIONS STRUCTURE**

### **Category Format:**
```javascript
reservations: [
    {
        category: '🏨 Accommodation', // Use emoji + category name
        items: [
            {
                name: 'Hotel/Reservation Name',
                time: 'Check-in/departure time',
                description: 'Detailed description',
                url: 'https://booking-confirmation-url.com', // Optional
                location: 'Address or area',
                status: 'Confirmation status',
                confirmation: 'BOOKING_CODE',
                notes: 'Important details'
            }
        ]
    },
    {
        category: '🚅 Transportation',
        items: [
            // Transportation reservations...
        ]
    }
]
```

### **Common Categories:**
- `"🏨 Accommodation"`
- `"🚅 Transportation"` 
- `"🎫 Tickets & Passes"`
- `"🍽️ Dining Reservations"`
- `"🎭 Entertainment"`

---

## 📚 **ADDITIONAL SECTIONS**

### **Notes Array:**
```javascript
notes: [
    '🚨 CRITICAL: Important timing information',
    '⛩️ Cultural guidance with emoji',
    '💴 Budget and cost information',
    '👟 Practical tips and recommendations'
]
```

### **Photo Opportunities:**
```javascript
photoOps: [
    { emoji: '⛩️', title: 'Shrine Torii Gates' },
    { emoji: '🌸', title: 'Cherry Blossoms' },
    { emoji: '🚅', title: 'Train Journey Views' }
]
```

### **Cultural Tips:**
```javascript
culturalTips: [
    'Bow before entering shrine grounds',
    'Remove shoes when required',
    'Speak quietly in sacred spaces'
]
```

---

## ✅ **IMPLEMENTATION CHECKLIST**

### **Before Creating New Day:**
- [ ] Follow exact structure from Day 1/Day 2
- [ ] Use `activities` array (NOT `activityBlocks`)
- [ ] Implement consistent `blockTitle`, `blockTime`, `blockType` pattern
- [ ] Use proper link handling (single vs multiple)
- [ ] Include all required properties for activities
- [ ] Add appropriate reservations structure
- [ ] Test in day-detail.html page

### **Quality Assurance:**
- [ ] No JavaScript syntax errors
- [ ] Consistent emoji usage
- [ ] Proper time formatting (HH:MM - HH:MM)
- [ ] All links work and are properly formatted
- [ ] Activity highlights are concise and informative
- [ ] Block descriptions explain the purpose clearly

---

## 🎯 **SUCCESS EXAMPLES**

**Reference Files:**
- `js/data/day1.js` - Tokyo arrival with multiple activity blocks
- `js/data/day2.js` - Shrine hopping with complex routing and multiple links

**Working Features:**
- ✅ Dynamic day-detail.html rendering
- ✅ Multiple links support via additionalLinks
- ✅ Reservation categories with booking details  
- ✅ Activity block organization with sub-activities
- ✅ Cultural tips and photo opportunity integration
- ✅ Consistent styling and responsive design

---

*This documentation should be referenced for ALL future day implementations to ensure consistency and compatibility with the existing system.*
