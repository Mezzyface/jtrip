// Central Data Loader for Japan Trip
// This file manages loading and accessing all day data

class JapanTripDataLoader {
    constructor() {
        this.dayData = {};
        this.loadedDays = new Set();
    }

    // Load a specific day's data
    async loadDay(dayNumber) {
        const dayKey = `day${dayNumber}`;
        
        if (this.loadedDays.has(dayKey)) {
            return this.dayData[dayKey];
        }

        try {
            // Determine the correct path based on current location
            const isInPagesDir = window.location.pathname.includes('/pages/');
            const basePath = isInPagesDir ? '../js/data' : 'js/data';
            
            // Load the day data file
            await this.loadScript(`${basePath}/${dayKey}.js`);
            
            // Get the data from the global variable
            const data = window[`${dayKey}Data`];
            
            if (data) {
                this.dayData[dayKey] = data;
                this.loadedDays.add(dayKey);
                return data;
            } else {
                throw new Error(`Data not found for ${dayKey}`);
            }
        } catch (error) {
            console.error(`Failed to load ${dayKey} data:`, error);
            return null;
        }
    }

    // Load multiple days at once
    async loadDays(dayNumbers) {
        const promises = dayNumbers.map(num => this.loadDay(num));
        return await Promise.all(promises);
    }

    // Load all available days
    async loadAllDays() {
        const availableDays = [1, 2, 3, 4, 5, 6, 7]; // Add more as needed
        return await this.loadDays(availableDays);
    }

    // Get data for a specific day (must be loaded first)
    getDay(dayNumber) {
        const dayKey = `day${dayNumber}`;
        return this.dayData[dayKey] || null;
    }

    // Get overview data for all loaded days (for main timeline)
    getOverviewData() {
        return Object.values(this.dayData).map(day => ({
            day: day.day,
            date: day.date,
            location: day.location,
            timeRange: day.timeRange,
            highlights: day.highlights,
            detailPage: day.detailPage
        }));
    }

    // Get detailed data for a specific day (for detail pages)
    getDetailedData(dayNumber) {
        return this.getDay(dayNumber);
    }

    // Utility function to load external scripts
    loadScript(src) {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = src;
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    // Check if a day is loaded
    isDayLoaded(dayNumber) {
        return this.loadedDays.has(`day${dayNumber}`);
    }

    // Get all loaded day numbers
    getLoadedDays() {
        return Array.from(this.loadedDays).map(key => parseInt(key.replace('day', '')));
    }
}

// Create global instance
window.japanTripData = new JapanTripDataLoader();

// Helper functions for easy access
window.loadDay = (dayNumber) => window.japanTripData.loadDay(dayNumber);
window.getDay = (dayNumber) => window.japanTripData.getDay(dayNumber);
window.getAllDays = () => window.japanTripData.loadAllDays();
window.getOverviewData = () => window.japanTripData.getOverviewData();
