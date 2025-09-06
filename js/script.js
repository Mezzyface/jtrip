// Japan Trip Website JavaScript
document.addEventListener('DOMContentLoaded', async function() {
    // Initialize dark mode from localStorage
    initializeTheme();

    // Load day data and render timeline if on main page
    if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/') || window.location.pathname.endsWith('/jtrip')) {
        await initializeMainPage();
    }

    // Auto-render if on a day page
    if (window.location.pathname.includes('day1.html')) {
        await renderDetailedDay(1);
    } else if (window.location.pathname.includes('day2.html')) {
        await renderDetailedDay(2);
    }
    // Add more day checks as needed

    async function initializeMainPage() {
        try {
            // Load available days (start with days 1 and 2)
            await window.japanTripData.loadDays([1, 2]);
            
            // Get overview data and render timeline
            const overviewData = window.japanTripData.getOverviewData();
            if (overviewData.length > 0) {
                renderItineraryTimeline(overviewData);
            }
        } catch (error) {
            console.error('Failed to load day data:', error);
            // Fallback to static data if needed
        }
    }

    // Old embedded data has been moved to modular data files



    const itineraryData = [
        {
            day: 'Day 1',
            date: 'March 15, 2025',
            activities: [
                { time: '06:00', description: 'Departure - Flight to Tokyo' },
                { time: '18:00', description: 'Arrive at Haneda Airport (local time)' },
                { time: '20:00', description: 'Check-in at hotel in Shibuya' },
                { time: '21:00', description: 'Dinner at local restaurant' }
            ],
            links: [
                { text: 'Flight Details - ANA', url: '#' },
                { text: 'Hotel Reservation', url: '#' },
                { text: 'Airport Express Info', url: 'https://www.haneda-airport.jp/inter/en/' }
            ],
            photos: ['🛫', '🏨', '🍜']
        },
        {
            day: 'Day 2',
            date: 'March 16, 2025',
            activities: [
                { time: '08:00', description: 'Breakfast at hotel' },
                { time: '09:30', description: 'Visit Senso-ji Temple in Asakusa' },
                { time: '12:00', description: 'Lunch in Asakusa' },
                { time: '14:00', description: 'Explore Tokyo National Museum' },
                { time: '17:00', description: 'Walk around Ueno Park' },
                { time: '19:00', description: 'Dinner in Shibuya' }
            ],
            links: [
                { text: 'Senso-ji Temple Info', url: 'https://www.senso-ji.jp/en/' },
                { text: 'Tokyo National Museum', url: 'https://www.tnm.jp/modules/r_free_page/index.php?id=113' },
                { text: 'Restaurant Reservation', url: '#' }
            ],
            photos: ['⛩️', '🏛️', '🌸']
        },
        {
            day: 'Day 3',
            date: 'March 17, 2025',
            activities: [
                { time: '09:00', description: 'Travel to Kyoto by Shinkansen' },
                { time: '12:00', description: 'Arrive in Kyoto, check-in' },
                { time: '14:00', description: 'Visit Kiyomizu-dera Temple' },
                { time: '16:00', description: 'Walk through Gion District' },
                { time: '18:00', description: 'Traditional kaiseki dinner' }
            ],
            links: [
                { text: 'JR Pass Reservation', url: 'https://www.jrpass.com/' },
                { text: 'Kiyomizu-dera Temple', url: 'https://www.kiyomizudera.or.jp/' },
                { text: 'Gion Walking Tour', url: '#' }
            ],
            photos: ['🚄', '🏯', '👘']
        },
        {
            day: 'Day 4',
            date: 'March 18, 2025',
            activities: [
                { time: '08:00', description: 'Visit Fushimi Inari Shrine' },
                { time: '11:00', description: 'Explore Arashiyama Bamboo Grove' },
                { time: '13:00', description: 'Lunch in Arashiyama' },
                { time: '15:00', description: 'Visit Tenryu-ji Temple' },
                { time: '17:00', description: 'Return to central Kyoto' },
                { time: '19:00', description: 'Dinner in Pontocho Alley' }
            ],
            links: [
                { text: 'Fushimi Inari Shrine', url: 'http://inari.jp/en/' },
                { text: 'Arashiyama Info', url: '#' },
                { text: 'Tenryu-ji Temple', url: 'http://www.tenryuji.com/en/' }
            ],
            photos: ['⛩️', '🎋', '🍁']
        },
        {
            day: 'Day 5',
            date: 'March 19, 2025',
            activities: [
                { time: '09:00', description: 'Day trip to Nara' },
                { time: '10:30', description: 'Visit Todai-ji Temple & Great Buddha' },
                { time: '12:00', description: 'Feed deer in Nara Park' },
                { time: '14:00', description: 'Lunch in Nara' },
                { time: '16:00', description: 'Visit Kasuga Taisha Shrine' },
                { time: '18:00', description: 'Return to Kyoto' }
            ],
            links: [
                { text: 'Nara Travel Guide', url: '#' },
                { text: 'Todai-ji Temple', url: 'http://www.todaiji.or.jp/english/' },
                { text: 'Train Schedule to Nara', url: '#' }
            ],
            photos: ['🦌', '🏛️', '🌿']
        },
        {
            day: 'Day 6',
            date: 'March 20, 2025',
            activities: [
                { time: '08:00', description: 'Check-out from Kyoto hotel' },
                { time: '10:00', description: 'Travel back to Tokyo' },
                { time: '13:00', description: 'Lunch in Harajuku' },
                { time: '15:00', description: 'Shopping in Shibuya & Harajuku' },
                { time: '17:00', description: 'Visit Tokyo Skytree' },
                { time: '19:00', description: 'Farewell dinner' }
            ],
            links: [
                { text: 'Tokyo Skytree Tickets', url: 'https://www.tokyo-skytree.jp/en/' },
                { text: 'Harajuku Shopping Guide', url: '#' },
                { text: 'Restaurant Reservation', url: '#' }
            ],
            photos: ['🗼', '🛍️', '🍣']
        },
        {
            day: 'Day 7',
            date: 'March 21, 2025',
            activities: [
                { time: '08:00', description: 'Final breakfast in Tokyo' },
                { time: '10:00', description: 'Last-minute shopping in Ginza' },
                { time: '12:00', description: 'Lunch & departure to airport' },
                { time: '15:00', description: 'Flight departure' },
                { time: '18:00', description: 'Sayonara Japan! 👋' }
            ],
            links: [
                { text: 'Flight Check-in', url: '#' },
                { text: 'Airport Transportation', url: '#' },
                { text: 'Duty-free Shopping', url: '#' }
            ],
            photos: ['🛫', '🎁', '👋']
        }
    ];

    // Postcard data for memories and highlights
    const postcardData = [
        {
            id: 'day1-postcard',
            title: 'Konnichiwa Tokyo!',
            subtitle: 'First day in the land of the rising sun',
            date: 'March 15, 2025',
            emoji: '🛬',
            message: 'Finally made it to Tokyo! The flight was long but so worth it. First impression: everything is so clean and organized. Even the airport is amazing! Can\'t wait to explore more tomorrow.',
            address: 'Shibuya, Tokyo',
            links: [
                { text: 'Haneda Airport', url: 'https://www.haneda-airport.jp/inter/en/' },
                { text: 'Hotel Check-in', url: '#' }
            ]
        },
        {
            id: 'day2-postcard',
            title: 'Temple Hopping',
            subtitle: 'Exploring ancient traditions',
            date: 'March 16, 2025',
            emoji: '⛩️',
            message: 'Visited Senso-ji Temple today - absolutely breathtaking! The incense, the prayers, the architecture... felt like stepping back in time. The contrast with modern Tokyo is incredible.',
            address: 'Asakusa, Tokyo',
            links: [
                { text: 'Senso-ji Temple', url: 'https://www.senso-ji.jp/en/' },
                { text: 'Ueno Park', url: '#' }
            ]
        },
        {
            id: 'day3-postcard',
            title: 'Shinkansen Adventure',
            subtitle: 'Bullet train to ancient Kyoto',
            date: 'March 17, 2025',
            emoji: '🚄',
            message: 'The bullet train was incredible - so smooth and fast! Kyoto is completely different from Tokyo. More traditional, peaceful. Kiyomizu-dera was magical at sunset.',
            address: 'Kyoto City',
            links: [
                { text: 'JR Pass Info', url: 'https://www.jrpass.com/' },
                { text: 'Kiyomizu-dera', url: 'https://www.kiyomizudera.or.jp/' }
            ]
        }
    ];

    // Gallery data for places to visit
    const galleryData = [
        {
            title: 'Senso-ji Temple',
            description: 'Tokyo\'s oldest temple in the historic Asakusa district',
            emoji: '⛩️'
        },
        {
            title: 'Fushimi Inari Shrine',
            description: 'Famous for thousands of vermillion torii gates',
            emoji: '🏯'
        },
        {
            title: 'Arashiyama Bamboo Grove',
            description: 'Mystical bamboo forest in Kyoto',
            emoji: '🎋'
        },
        {
            title: 'Tokyo Skytree',
            description: 'Iconic broadcasting tower with city views',
            emoji: '🗼'
        },
        {
            title: 'Nara Park',
            description: 'Home to hundreds of free-roaming deer',
            emoji: '🦌'
        },
        {
            title: 'Shibuya Crossing',
            description: 'World\'s busiest pedestrian crossing',
            emoji: '🚶‍♀️'
        }
    ];

    // Initialize the website
    initializeWebsite();

    function initializeWebsite() {
        setupNavigation();
        renderItineraryTimeline();
        renderItinerary();
        renderGallery();
        renderPostcards();
        setupInteractiveFeatures();
    }

    function setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('section');

        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    // Update active nav link
                    navLinks.forEach(nl => nl.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Smooth scroll to section
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Update active nav link based on scroll position
        window.addEventListener('scroll', function() {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                if (window.pageYOffset >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').substring(1) === current) {
                    link.classList.add('active');
                }
            });
        });
    }

    function renderItineraryTimeline(overviewData) {
        const timelineContainer = document.querySelector('.itinerary-timeline');
        if (!timelineContainer) return;
        
        overviewData.forEach((day, index) => {
            const timelineItem = createTimelineItem(day, index + 1);
            timelineContainer.appendChild(timelineItem);
        });
    }

    function createTimelineItem(dayData, dayNumber) {
        const item = document.createElement('div');
        item.className = 'timeline-item';
        
        item.innerHTML = `
            <div class="timeline-content">
                <div class="timeline-day">${dayData.day}</div>
                <div class="timeline-date">${dayData.date}</div>
                <div class="timeline-time">${dayData.timeRange || 'Full Day'}</div>
                <div class="timeline-location">${dayData.location}</div>
                <ul class="timeline-highlights">
                    ${dayData.highlights.map(highlight => `<li>${highlight}</li>`).join('')}
                </ul>
                <a href="pages/day-detail.html?day=${dayNumber}" class="view-details-btn">View Detailed Itinerary</a>
            </div>
            <div class="timeline-marker">${dayNumber}</div>
        `;
        
        return item;
    }

    function renderItinerary() {
        const itineraryGrid = document.querySelector('.itinerary-grid');
        
        itineraryData.forEach(day => {
            const dayCard = createDayCard(day);
            itineraryGrid.appendChild(dayCard);
        });
    }

    function createDayCard(dayData) {
        const card = document.createElement('div');
        card.className = 'day-card';
        
        card.innerHTML = `
            <div class="day-header">
                <h3 class="day-title">${dayData.day}</h3>
                <span class="day-date">${dayData.date}</span>
            </div>
            
            <div class="activity-timeline">
                ${dayData.activities.map(activity => `
                    <div class="activity-item">
                        <span class="activity-time">${activity.time}</span>
                        <span class="activity-description">${activity.description}</span>
                    </div>
                `).join('')}
            </div>
            
            <div class="day-links">
                <h4>🔗 Essential Links</h4>
                <ul class="links-list">
                    ${dayData.links.map(link => `
                        <li><a href="${link.url}" target="_blank">${link.text}</a></li>
                    `).join('')}
                </ul>
            </div>
            
            <div class="photo-preview">
                <h4>📸 Photo Spots</h4>
                <div class="photo-grid">
                    ${dayData.photos.map(photo => `
                        <div class="photo-placeholder" title="Click to add photo">${photo}</div>
                    `).join('')}
                </div>
            </div>
        `;
        
        return card;
    }

    function renderGallery() {
        const galleryGrid = document.getElementById('gallery-grid');
        
        galleryData.forEach(item => {
            const galleryItem = createGalleryItem(item);
            galleryGrid.appendChild(galleryItem);
        });
    }

    function createGalleryItem(itemData) {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        
        item.innerHTML = `
            <div class="gallery-image">${itemData.emoji}</div>
            <div class="gallery-info">
                <h3 class="gallery-title">${itemData.title}</h3>
                <p class="gallery-description">${itemData.description}</p>
            </div>
        `;
        
        return item;
    }

    function renderPostcards() {
        // Create postcards section if it doesn't exist
        let postcardsSection = document.getElementById('postcards');
        if (!postcardsSection) {
            postcardsSection = document.createElement('section');
            postcardsSection.id = 'postcards';
            postcardsSection.className = 'postcards-section';
            postcardsSection.innerHTML = `
                <div class="container">
                    <h2 class="section-title">Travel Postcards</h2>
                    <p style="text-align: center; color: #666; margin-bottom: 2rem;">Digital memories from your Japan adventure</p>
                    <div class="postcard-grid" id="postcard-grid"></div>
                </div>
            `;
            
            // Insert after gallery section
            const gallerySection = document.getElementById('gallery');
            if (gallerySection && gallerySection.nextSibling) {
                gallerySection.parentNode.insertBefore(postcardsSection, gallerySection.nextSibling);
            } else if (gallerySection) {
                gallerySection.parentNode.appendChild(postcardsSection);
            }
        }

        const postcardGrid = document.getElementById('postcard-grid');
        if (postcardGrid) {
            postcardData.forEach(postcard => {
                const postcardElement = createPostcard(postcard);
                postcardGrid.appendChild(postcardElement);
            });
        }
    }

    function createPostcard(postcardData) {
        const postcard = document.createElement('div');
        postcard.className = 'postcard';
        postcard.id = postcardData.id;
        
        postcard.innerHTML = `
            <div class="postcard-front">
                <div class="postcard-image">
                    ${postcardData.emoji}
                </div>
                <div class="postcard-overlay">
                    <div class="postcard-title">${postcardData.title}</div>
                    <div class="postcard-subtitle">${postcardData.subtitle}</div>
                </div>
            </div>
            <div class="postcard-back">
                <div class="postcard-stamp">${postcardData.emoji}</div>
                <div class="postcard-content">
                    <div class="postcard-left">
                        <div class="postcard-date">📅 ${postcardData.date}</div>
                        <div class="postcard-message">${postcardData.message}</div>
                    </div>
                    <div class="postcard-right">
                        <div class="postcard-address">
                            <h4>📍 Location</h4>
                            <p>${postcardData.address}</p>
                            <h4 style="margin-top: 1rem;">🔗 Quick Links</h4>
                            <ul class="postcard-links">
                                ${postcardData.links.map(link => `
                                    <li><a href="${link.url}" target="_blank">${link.text}</a></li>
                                `).join('')}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        return postcard;
    }

    function createPhotoPostcard(imageSrc, caption, location) {
        const photoPostcard = document.createElement('div');
        photoPostcard.className = 'postcard-photo';
        
        photoPostcard.innerHTML = `
            <img src="${imageSrc}" alt="${caption}" />
            <div class="postcard-photo-caption">
                ${caption}<br>
                <small>${location}</small>
            </div>
        `;
        
        return photoPostcard;
    }

    function setupInteractiveFeatures() {
        // Add click handlers for photo placeholders
        document.addEventListener('click', function(e) {
            if (e.target.classList.contains('photo-placeholder')) {
                handlePhotoClick(e.target);
            }
        });

        // Add hover effects for cards
        const cards = document.querySelectorAll('.day-card, .resource-card, .gallery-item');
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    }

    function handlePhotoClick(element) {
        // This would integrate with a photo upload feature in a real application
        const message = "Photo upload feature would be implemented here!\n\n" +
                       "You could integrate with:\n" +
                       "• File upload API\n" +
                       "• Cloud storage (Google Drive, iCloud, etc.)\n" +
                       "• Photo management services";
        
        alert(message);
        
        // For demo purposes, change the emoji
        const emojis = ['📷', '🌸', '🏯', '🍣', '⛩️', '🎋', '🦌', '🗼'];
        const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
        element.textContent = randomEmoji;
    }

    // Utility function to add custom links (for user customization)
    function addCustomLink(sectionId, linkText, linkUrl) {
        const section = document.getElementById(sectionId + '-list');
        if (section) {
            const li = document.createElement('li');
            li.innerHTML = `<a href="${linkUrl}" target="_blank">${linkText}</a>`;
            section.appendChild(li);
        }
    }

    // Function to add a new postcard
    function addPostcard(postcardData) {
        const postcardGrid = document.getElementById('postcard-grid');
        if (postcardGrid) {
            const newPostcard = createPostcard(postcardData);
            postcardGrid.appendChild(newPostcard);
        }
    }

    // Function to create a photo postcard and add it to gallery
    function addPhotoPostcard(imageSrc, caption, location) {
        const galleryGrid = document.getElementById('gallery-grid');
        if (galleryGrid) {
            const photoPostcard = createPhotoPostcard(imageSrc, caption, location);
            galleryGrid.appendChild(photoPostcard);
        }
    }

    // Export functions for potential future use
    window.JapanTrip = {
        addCustomLink: addCustomLink,
        addPostcard: addPostcard,
        addPhotoPostcard: addPhotoPostcard,
        createPostcard: createPostcard,
        createPhotoPostcard: createPhotoPostcard,
        itineraryData: itineraryData,
        galleryData: galleryData,
        postcardData: postcardData
    };

    // Add a welcome message
    console.log('🇯🇵 Welcome to your Japan Trip Planner! Have an amazing adventure!');

    // Dark mode functionality
    function initializeTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (savedTheme === 'dark' || (savedTheme === 'light' && prefersDark)) {
            document.documentElement.setAttribute('data-theme', 'dark');
            updateThemeButton('dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            updateThemeButton('light');
        }
    }

    function updateThemeButton(theme) {
        const themeIcon = document.getElementById('theme-icon');
        const themeText = document.getElementById('theme-text');
        
        if (themeIcon && themeText) {
            if (theme === 'dark') {
                themeIcon.textContent = '☀️';
                themeText.textContent = 'Light';
            } else {
                themeIcon.textContent = '🌙';
                themeText.textContent = 'Dark';
            }
        }
    }

    // Global function for theme toggle (called from HTML)
    window.toggleTheme = function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeButton(newTheme);
        
        // Add a subtle animation effect
        document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 300);
    };

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        if (!localStorage.getItem('theme')) {
            const newTheme = e.matches ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', newTheme);
            updateThemeButton(newTheme);
        }
    });

    // Function to render detailed day page
    window.renderDetailedDay = async function(dayNumber) {
        try {
            // Load the day data
            const dayData = await window.japanTripData.loadDay(dayNumber);
            if (!dayData) {
                console.error(`No data found for day ${dayNumber}`);
                return;
            }

            // Update page title
            document.title = `${dayData.day} - ${dayData.location} | Japan Trip 2025`;

            // Update day header
            const dayTitle = document.querySelector('.day-title');
            const dayDate = document.querySelector('.day-date');
            if (dayTitle) dayTitle.textContent = `${dayData.day} - ${dayData.location}`;
            if (dayDate) dayDate.textContent = dayData.date;

            // Update weather info
            const weatherSection = document.querySelector('.weather-info');
            if (weatherSection) {
                weatherSection.innerHTML = `
                    <h3>🌤️ Expected Weather</h3>
                    <p><strong>Temperature:</strong> ${dayData.weather.temp}</p>
                    <p><strong>Conditions:</strong> ${dayData.weather.conditions}</p>
                    <p><strong>What to pack:</strong> ${dayData.weather.packing}</p>
                `;
            }

            // Update activities timeline
            const timeline = document.querySelector('.activity-timeline');
            if (timeline && dayData.activities) {
                let activitiesHTML = '<h3>📅 Detailed Activity Schedule</h3>';
                
                dayData.activities.forEach(activity => {
                    activitiesHTML += `
                        <div class="detailed-activity">
                            <div class="activity-header">
                                <span class="activity-time">${activity.time}</span>
                                <h4 class="activity-title">${activity.title}</h4>
                            </div>
                            <div class="activity-details">
                                <div class="activity-description">
                                    ${activity.details.map(detail => {
                                        const parts = detail.split(':');
                                        if (parts.length > 1) {
                                            return `<p><strong>${parts[0]}:</strong> ${parts.slice(1).join(':').trim()}</p>`;
                                        } else {
                                            return `<p>${detail}</p>`;
                                        }
                                    }).join('')}
                                </div>
                                <div class="activity-resources">
                                    <h5>📋 ${activity.title.includes('What to') ? activity.title.split('What to')[1] : 'What to Do'}</h5>
                                    <ul>
                                        ${activity.resources.map(resource => `<li>${resource}</li>`).join('')}
                                    </ul>
                                </div>
                                ${activity.transportation ? `
                                    <div class="transportation-info">
                                        <h5>${activity.transportation.title}</h5>
                                        <div class="transport-route">
                                            ${activity.transportation.route.map((step, index) => `
                                                <div class="route-step">
                                                    <span class="route-icon">${step.icon}</span>
                                                    <span>${step.step}</span>
                                                </div>
                                                ${index < activity.transportation.route.length - 1 ? '<div class="route-arrow">↓</div>' : ''}
                                            `).join('')}
                                        </div>
                                        <p><strong>Duration:</strong> ${activity.transportation.duration}</p>
                                        ${activity.transportation.cost ? `<p><strong>Cost:</strong> ${activity.transportation.cost}</p>` : ''}
                                        ${activity.transportation.link ? `<p><strong>Route Link:</strong> <a href="${activity.transportation.link}" target="_blank">View Route</a></p>` : ''}
                                    </div>
                                ` : ''}
                            </div>
                        </div>
                    `;
                });
                
                timeline.innerHTML = activitiesHTML;
            }

            // Update links section
            const linksSection = document.querySelector('.day-links');
            if (linksSection && dayData.links) {
                let linksHTML = `
                    <h3>🔗 Essential Links for Today</h3>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; margin-top: 1rem;">
                `;
                
                dayData.links.forEach(category => {
                    linksHTML += `
                        <div class="resource-card">
                            <h4>${category.category}</h4>
                            <ul class="links-list">
                                ${category.links.map(link => 
                                    link.url ? `<li><a href="${link.url}" target="_blank">${link.name}</a></li>` 
                                            : `<li><strong>${link.name}</strong></li>`
                                ).join('')}
                            </ul>
                        </div>
                    `;
                });
                
                linksHTML += '</div>';
                linksSection.innerHTML = linksHTML;
            }

            // Update notes section
            const notesSection = document.querySelector('.notes-section');
            if (notesSection && dayData.notes) {
                let notesHTML = `
                    <h3>📝 Important Notes & Tips</h3>
                    <ul style="list-style-type: disc; margin-left: 2rem;">
                        ${dayData.notes.map(note => `<li><strong>${note}</strong></li>`).join('')}
                        ${dayData.culturalTips ? `
                            <li><strong>Cultural Tips:</strong>
                                <ul style="margin-top: 0.5rem;">
                                    ${dayData.culturalTips.map(tip => `<li>${tip}</li>`).join('')}
                                </ul>
                            </li>
                        ` : ''}
                    </ul>
                `;
                notesSection.innerHTML = notesHTML;
            }

            // Update photo opportunities
            const photoSection = document.querySelector('.photo-preview');
            if (photoSection && dayData.photoOps) {
                let photoHTML = `
                    <h3>📸 Photo Opportunities Today</h3>
                    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 1rem;">
                        ${dayData.photoOps.map(photo => `
                            <div class="photo-placeholder" style="height: 150px; font-size: 2rem;">${photo.emoji}<br><small>${photo.title}</small></div>
                        `).join('')}
                    </div>
                `;
                photoSection.innerHTML = photoHTML;
            }

        } catch (error) {
            console.error(`Failed to render day ${dayNumber}:`, error);
        }
    };
});
