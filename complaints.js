
// Dummy Complaints Data Generator with Location Data
function generateComplaintData() {
    const complaintTypes = ['road-repair', 'water-supply', 'electricity', 'garbage', 'streetlight', 'drainage', 'other'];
    const zones = ['zone-1', 'zone-2', 'zone-3', 'zone-4', 'zone-5', 'zone-6', 'zone-7', 'zone-8'];
    const prabhags = Array.from({length: 25}, (_, i) => `ward-${i + 1}`);
    const areas = ['vijapur-road', 'railway-station', 'civil-hospital', 'siddheshwar', 'budhwar-peth', 'mangalwar-peth', 'shukrawar-peth', 'jule-solapur', 'hotgi-road', 'pandharpur-road'];
    const statuses = ['resolved', 'pending', 'in-progress'];
    
    // Solapur area coordinates with slight variations for different locations
    const baseCoordinates = {
        'vijapur-road': { lat: 17.6599, lng: 75.9064 },
        'railway-station': { lat: 17.6785, lng: 75.9115 },
        'civil-hospital': { lat: 17.6795, lng: 75.9085 },
        'siddheshwar': { lat: 17.6745, lng: 75.9125 },
        'budhwar-peth': { lat: 17.6715, lng: 75.9105 },
        'mangalwar-peth': { lat: 17.6735, lng: 75.9095 },
        'shukrawar-peth': { lat: 17.6755, lng: 75.9135 },
        'jule-solapur': { lat: 17.6825, lng: 75.9145 },
        'hotgi-road': { lat: 17.6665, lng: 75.9155 },
        'pandharpur-road': { lat: 17.6885, lng: 75.9075 }
    };
    
    const complaints = [];
    
    for (let i = 1; i <= 150; i++) {
        const randomDate = new Date();
        randomDate.setDate(randomDate.getDate() - Math.floor(Math.random() * 90));
        
        const area = areas[Math.floor(Math.random() * areas.length)];
        const baseCoord = baseCoordinates[area];
        
        // Add small random variations to coordinates
        const lat = baseCoord.lat + (Math.random() - 0.5) * 0.01;
        const lng = baseCoord.lng + (Math.random() - 0.5) * 0.01;
        
        complaints.push({
            id: `SMC${String(i).padStart(4, '0')}`,
            date: randomDate.toLocaleDateString(),
            type: complaintTypes[Math.floor(Math.random() * complaintTypes.length)],
            zone: zones[Math.floor(Math.random() * zones.length)],
            prabhag: prabhags[Math.floor(Math.random() * prabhags.length)],
            area: area,
            status: statuses[Math.floor(Math.random() * statuses.length)],
            location: {
                lat: lat,
                lng: lng
            },
            description: `Complaint regarding ${complaintTypes[Math.floor(Math.random() * complaintTypes.length)].replace('-', ' ')} in ${area.replace('-', ' ')}`,
            resolutionDays: Math.floor(Math.random() * 15) + 1
        });
    }
    
    return complaints;
}

// Store complaints data
const complaintsData = generateComplaintData();
