# Japan Trip Website 🇯🇵

A comprehensive, responsive travel website for organizing your Japan trip with daily itineraries, essential links, and photo galleries.

## 🌟 Features

- **Daily Itinerary Pages** - Detailed schedules with timing and descriptions
- **Essential Links Section** - Quick access to reservations, maps, and resources
- **Photo Gallery** - Visual preview of places you'll visit
- **Travel Postcards** - Digital postcard memories with authentic styling
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Interactive Elements** - Smooth navigation and hover effects
- **Resource Management** - Organized sections for different types of travel information

## 📁 Project Structure

```
jtrip/
├── index.html              # Main homepage
├── css/
│   └── style.css          # All styles and responsive design
├── js/
│   └── script.js          # Interactive functionality
├── pages/
│   ├── day1.html          # Sample detailed day page
│   └── postcards.html     # Postcard styles showcase
├── images/                # Folder for your travel photos
└── README.md             # This file
```

## 🚀 Getting Started

1. **Open the website**: Simply open `index.html` in your web browser
2. **Customize your itinerary**: Edit the `itineraryData` array in `js/script.js`
3. **Add your links**: Update reservation links, hotel bookings, etc.
4. **Add photos**: Upload images to the `images/` folder and update references

## ✏️ Customization Guide

### Adding Your Itinerary Data

Edit the `itineraryData` array in `js/script.js`:

```javascript
{
    day: 'Day X',
    date: 'Month DD, 2025',
    activities: [
        { time: 'HH:MM', description: 'Your activity description' }
    ],
    links: [
        { text: 'Link Name', url: 'https://example.com' }
    ],
    photos: ['🏯', '📷', '🌸'] // Use emojis or replace with image paths
}
```

### Creating Travel Postcards

Add postcards to document your daily experiences:

```javascript
// Add a new postcard
JapanTrip.addPostcard({
    id: 'my-postcard',
    title: 'Amazing Day!',
    subtitle: 'Exploring Tokyo',
    date: 'March 15, 2025',
    emoji: '🗼',
    message: 'Your travel message here...',
    address: 'Tokyo, Japan',
    links: [
        { text: 'Photo Album', url: '#' }
    ]
});

// Add a photo postcard
JapanTrip.addPhotoPostcard('images/temple.jpg', 'Beautiful temple visit', 'Kyoto');
```

### Postcard Styles Available

- **Classic Postcard**: Traditional front/back layout with image and message
- **Vintage Postcard**: Aged paper effect with lined message area
- **Photo Postcard**: Instant camera style for quick memories
- **Custom Styling**: Modify CSS classes for personalized designs

### Updating Essential Links

In the Resources section of `index.html`, update the links in each resource card:

- **Reservations**: Hotel bookings, JR Pass, restaurant reservations
- **Maps & Navigation**: Transportation apps and route planners  
- **Useful Apps**: Download links and app store references
- **Emergency Info**: Embassy contacts, insurance information

### Adding Photos

1. Save photos in the `images/` folder
2. Update photo references in the JavaScript or HTML
3. Replace emoji placeholders with actual image paths

## 🎨 Styling & Design

The website uses a modern, Japan-inspired color scheme:
- **Primary Color**: Pink (#e91e63) - inspired by cherry blossoms
- **Secondary Color**: Light pink (#f06292)
- **Typography**: Noto Sans JP font family for authentic feel
- **Layout**: CSS Grid and Flexbox for responsive design

## 📱 Mobile Responsive

The website is fully responsive with breakpoints at:
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: 320px - 767px

## 🛠️ Technical Details

- **HTML5**: Semantic markup for accessibility
- **CSS3**: Modern features including Grid, Flexbox, and custom properties
- **Vanilla JavaScript**: No dependencies, lightweight and fast
- **Progressive Enhancement**: Works without JavaScript for basic functionality

## 📋 Pre-Trip Checklist

Use this website to organize:

- [ ] Flight confirmations and boarding passes
- [ ] Hotel reservation confirmations
- [ ] JR Pass purchase/activation info
- [ ] Restaurant reservations
- [ ] Travel insurance documents
- [ ] Embassy/consulate contact information
- [ ] Important phrases and translation app
- [ ] Offline maps download
- [ ] Currency exchange information
- [ ] Packing list and weather forecasts

## 🎯 Upcoming Features Ideas

- [ ] Offline functionality with Service Workers
- [ ] Photo upload and management
- [ ] Budget tracking
- [ ] Weather integration
- [ ] Translation widget
- [ ] Expense tracker
- [ ] Travel journal entries
- [ ] Social sharing capabilities

## 📞 Support & Customization

This website is designed to be easily customizable. Key files to modify:

- **Content**: Update `js/script.js` for itinerary data
- **Styling**: Modify `css/style.css` for colors and layout
- **Structure**: Edit HTML files for layout changes

## 🌸 Have an Amazing Trip!

This website is designed to make your Japan trip planning easier and more organized. Safe travels and enjoy every moment of your adventure!

---

*Created with ❤️ for an unforgettable Japan experience*
