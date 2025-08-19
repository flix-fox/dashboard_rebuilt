// Dashboard JavaScript
class ComplaintsDashboard {
    constructor() {
        this.currentLang = 'en';
        this.currentPage = 1;
        this.itemsPerPage = 10;
        this.filteredComplaints = [...complaintsData];
        this.charts = {};
        this.currentPageName = 'dashboard';
        this.map = null;
        this.mapMarkers = [];
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.populateFilters();
        this.updateDashboard();
        this.initCharts();
        this.startClock();
    }
    
    setupEventListeners() {
        // Language toggle
        document.getElementById('lang-toggle').addEventListener('click', () => {
            this.toggleLanguage();
        });
        
        // Refresh button
        document.getElementById('refresh-btn').addEventListener('click', () => {
            this.refreshDashboard();
        });
        
        // Mobile menu toggle
        document.getElementById('mobile-menu-toggle').addEventListener('click', () => {
            this.toggleMobileMenu();
        });
        
        // Navigation links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.getAttribute('data-page');
                this.showPage(page);
                document.getElementById('navbar').classList.remove('active');
            });
        });
        
        // Filter changes
        ['complaint-type', 'zone', 'prabhag', 'area'].forEach(filterId => {
            document.getElementById(filterId).addEventListener('change', () => {
                this.applyFilters();
            });
        });
        
        // Reports page event listeners
        document.getElementById('generate-report-btn').addEventListener('click', () => {
            this.generateReport();
        });
        
        // Map filters
        document.getElementById('map-status-filter').addEventListener('change', () => {
            this.updateMapMarkers();
        });
        
        document.getElementById('map-type-filter').addEventListener('change', () => {
            this.updateMapMarkers();
        });
    }
    
    showPage(pageName) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        
        // Show selected page
        document.getElementById(`${pageName}-page`).classList.add('active');
        
        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[data-page="${pageName}"]`).classList.add('active');
        
        this.currentPageName = pageName;
        
        // Initialize page-specific content
        switch(pageName) {
            case 'reports':
                this.initReportsPage();
                break;
            case 'analytics':
                this.initAnalyticsPage();
                break;
            case 'map':
                this.initMapPage();
                break;
        }
    }
    
    initReportsPage() {
        this.generateReport();
        
        // Set default dates
        const today = new Date();
        const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, today.getDate());
        
        document.getElementById('start-date').value = lastMonth.toISOString().split('T')[0];
        document.getElementById('end-date').value = today.toISOString().split('T')[0];
    }
    
    initAnalyticsPage() {
        this.updateAnalytics();
        this.createAnalyticsCharts();
    }
    
    initMapPage() {
        console.log('Initializing map page...');
        this.populateMapFilters();
        
        // Wait a bit for the page to be visible, then initialize map
        setTimeout(() => {
            console.log('Attempting to initialize Google Map...');
            this.initializeGoogleMap();
        }, 500);
    }
    
    populateFilters() {
        const lang = this.currentLang;
        
        // Populate complaint types
        const typeSelect = document.getElementById('complaint-type');
        typeSelect.innerHTML = `<option value="">${lang === 'en' ? 'All Types' : 'सर्व प्रकार'}</option>`;
        filterOptions.complaintTypes.forEach(type => {
            const option = document.createElement('option');
            option.value = type.value;
            option.textContent = type[lang];
            typeSelect.appendChild(option);
        });
        
        // Populate zones
        const zoneSelect = document.getElementById('zone');
        zoneSelect.innerHTML = `<option value="">${lang === 'en' ? 'All Zones' : 'सर्व झोन'}</option>`;
        filterOptions.zones.forEach(zone => {
            const option = document.createElement('option');
            option.value = zone.value;
            option.textContent = zone[lang];
            zoneSelect.appendChild(option);
        });
        
        // Populate prabhags
        const prabhagSelect = document.getElementById('prabhag');
        prabhagSelect.innerHTML = `<option value="">${lang === 'en' ? 'All Prabhags' : 'सर्व प्रभाग'}</option>`;
        filterOptions.prabhags.forEach(prabhag => {
            const option = document.createElement('option');
            option.value = prabhag.value;
            option.textContent = prabhag[lang];
            prabhagSelect.appendChild(option);
        });
        
        // Populate areas
        const areaSelect = document.getElementById('area');
        areaSelect.innerHTML = `<option value="">${lang === 'en' ? 'All Areas' : 'सर्व क्षेत्र'}</option>`;
        filterOptions.areas.forEach(area => {
            const option = document.createElement('option');
            option.value = area.value;
            option.textContent = area[lang];
            areaSelect.appendChild(option);
        });
    }
    
    populateMapFilters() {
        const lang = this.currentLang;
        
        // Populate map type filter
        const mapTypeSelect = document.getElementById('map-type-filter');
        mapTypeSelect.innerHTML = `<option value="">${lang === 'en' ? 'All Types' : 'सर्व प्रकार'}</option>`;
        filterOptions.complaintTypes.forEach(type => {
            const option = document.createElement('option');
            option.value = type.value;
            option.textContent = type[lang];
            mapTypeSelect.appendChild(option);
        });
    }
    
    generateReport() {
        const currentDate = new Date();
        const currentMonth = currentDate.getMonth();
        const currentYear = currentDate.getFullYear();
        
        // Calculate this month's data
        const thisMonthComplaints = complaintsData.filter(complaint => {
            const complaintDate = new Date(complaint.date);
            return complaintDate.getMonth() === currentMonth && complaintDate.getFullYear() === currentYear;
        });
        
        // Calculate last month's data
        const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
        const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;
        const lastMonthComplaints = complaintsData.filter(complaint => {
            const complaintDate = new Date(complaint.date);
            return complaintDate.getMonth() === lastMonth && complaintDate.getFullYear() === lastMonthYear;
        });
        
        // Update this month stats
        document.getElementById('month-total').textContent = thisMonthComplaints.length;
        document.getElementById('month-resolved').textContent = thisMonthComplaints.filter(c => c.status === 'resolved').length;
        document.getElementById('month-pending').textContent = thisMonthComplaints.filter(c => c.status === 'pending').length;
        
        // Update last month stats
        document.getElementById('last-month-total').textContent = lastMonthComplaints.length;
        document.getElementById('last-month-resolved').textContent = lastMonthComplaints.filter(c => c.status === 'resolved').length;
        document.getElementById('last-month-pending').textContent = lastMonthComplaints.filter(c => c.status === 'pending').length;
        
        // Generate zone-wise report table
        this.generateZoneReport();
    }
    
    generateZoneReport() {
        const zoneStats = {};
        
        // Initialize zone stats
        filterOptions.zones.forEach(zone => {
            zoneStats[zone.value] = {
                total: 0,
                resolved: 0,
                pending: 0,
                inProgress: 0
            };
        });
        
        // Calculate stats
        complaintsData.forEach(complaint => {
            const zone = complaint.zone;
            if (zoneStats[zone]) {
                zoneStats[zone].total++;
                if (complaint.status === 'resolved') {
                    zoneStats[zone].resolved++;
                } else if (complaint.status === 'pending') {
                    zoneStats[zone].pending++;
                } else if (complaint.status === 'in-progress') {
                    zoneStats[zone].inProgress++;
                }
            }
        });
        
        // Update table
        const tableBody = document.getElementById('report-table-body');
        tableBody.innerHTML = '';
        
        Object.keys(zoneStats).forEach(zoneKey => {
            const stats = zoneStats[zoneKey];
            const resolutionRate = stats.total > 0 ? ((stats.resolved / stats.total) * 100).toFixed(1) : '0.0';
            const zoneName = this.getLocalizedZone(zoneKey);
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${zoneName}</td>
                <td>${stats.total}</td>
                <td>${stats.resolved}</td>
                <td>${stats.pending}</td>
                <td>${stats.inProgress}</td>
                <td>${resolutionRate}%</td>
            `;
            tableBody.appendChild(row);
        });
    }
    
    updateAnalytics() {
        // Calculate average resolution time
        const resolvedComplaints = complaintsData.filter(c => c.status === 'resolved');
        const avgResolutionTime = resolvedComplaints.length > 0 
            ? (resolvedComplaints.reduce((sum, c) => sum + c.resolutionDays, 0) / resolvedComplaints.length).toFixed(1)
            : '0';
        
        // Calculate overall resolution rate
        const resolutionRate = ((resolvedComplaints.length / complaintsData.length) * 100).toFixed(1);
        
        // Find top performing zone
        const zoneStats = {};
        filterOptions.zones.forEach(zone => {
            const zoneComplaints = complaintsData.filter(c => c.zone === zone.value);
            const resolved = zoneComplaints.filter(c => c.status === 'resolved').length;
            zoneStats[zone.value] = zoneComplaints.length > 0 ? (resolved / zoneComplaints.length) * 100 : 0;
        });
        
        const topZone = Object.keys(zoneStats).reduce((a, b) => zoneStats[a] > zoneStats[b] ? a : b);
        
        // Find most common complaint type
        const typeStats = {};
        complaintsData.forEach(c => {
            typeStats[c.type] = (typeStats[c.type] || 0) + 1;
        });
        const mostCommonType = Object.keys(typeStats).reduce((a, b) => typeStats[a] > typeStats[b] ? a : b);
        
        // Update UI
        document.getElementById('avg-resolution-time').textContent = avgResolutionTime;
        document.getElementById('resolution-rate').textContent = `${resolutionRate}%`;
        document.getElementById('top-performing-zone').textContent = this.getLocalizedZone(topZone);
        document.getElementById('most-common-type').textContent = this.getLocalizedText(mostCommonType);
    }
    
    createAnalyticsCharts() {
        this.createTrendChart();
        this.createResolutionChart();
        this.createPerformanceChart();
        this.createStatusChart();
    }
    
    createTrendChart() {
        const ctx = document.getElementById('trend-chart').getContext('2d');
        
        // Generate monthly data for last 6 months
        const monthlyData = [];
        const labels = [];
        
        for (let i = 5; i >= 0; i--) {
            const date = new Date();
            date.setMonth(date.getMonth() - i);
            labels.push(date.toLocaleDateString('en', { month: 'short' }));
            
            const monthComplaints = complaintsData.filter(complaint => {
                const complaintDate = new Date(complaint.date);
                return complaintDate.getMonth() === date.getMonth();
            });
            monthlyData.push(monthComplaints.length);
        }
        
        if (this.charts.trend) {
            this.charts.trend.destroy();
        }
        
        this.charts.trend = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: this.currentLang === 'en' ? 'Complaints' : 'तक्रारी',
                    data: monthlyData,
                    borderColor: '#283593',
                    backgroundColor: 'rgba(40, 53, 147, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }
    
    createResolutionChart() {
        const ctx = document.getElementById('resolution-chart').getContext('2d');
        
        // Group by resolution time ranges
        const ranges = {
            '1-3 days': 0,
            '4-7 days': 0,
            '8-14 days': 0,
            '15+ days': 0
        };
        
        complaintsData.filter(c => c.status === 'resolved').forEach(complaint => {
            const days = complaint.resolutionDays;
            if (days <= 3) ranges['1-3 days']++;
            else if (days <= 7) ranges['4-7 days']++;
            else if (days <= 14) ranges['8-14 days']++;
            else ranges['15+ days']++;
        });
        
        if (this.charts.resolution) {
            this.charts.resolution.destroy();
        }
        
        this.charts.resolution = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: Object.keys(ranges),
                datasets: [{
                    label: this.currentLang === 'en' ? 'Complaints' : 'तक्रारी',
                    data: Object.values(ranges),
                    backgroundColor: ['#4CAF50', '#FFA000', '#FF5722', '#F44336']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }
    
    createPerformanceChart() {
        const ctx = document.getElementById('performance-chart').getContext('2d');
        const areaData = this.getAreaPerformanceData();
        
        if (this.charts.performance) {
            this.charts.performance.destroy();
        }
        
        this.charts.performance = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: areaData.labels,
                datasets: [{
                    data: areaData.data,
                    backgroundColor: [
                        '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
                        '#9966FF', '#FF9F40', '#FF6384', '#36A2EB',
                        '#FFCE56', '#4BC0C0'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }
    
    createStatusChart() {
        const ctx = document.getElementById('status-chart').getContext('2d');
        
        const statusCounts = {
            resolved: complaintsData.filter(c => c.status === 'resolved').length,
            pending: complaintsData.filter(c => c.status === 'pending').length,
            inProgress: complaintsData.filter(c => c.status === 'in-progress').length
        };
        
        if (this.charts.status) {
            this.charts.status.destroy();
        }
        
        this.charts.status = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: [
                    this.getLocalizedStatus('resolved'),
                    this.getLocalizedStatus('pending'),
                    this.getLocalizedStatus('in-progress')
                ],
                datasets: [{
                    data: Object.values(statusCounts),
                    backgroundColor: ['#4CAF50', '#FF9800', '#2196F3']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }
    
    getAreaPerformanceData() {
        const areaCounts = {};
        this.filteredComplaints.forEach(complaint => {
            areaCounts[complaint.area] = (areaCounts[complaint.area] || 0) + 1;
        });
        
        const labels = Object.keys(areaCounts).map(area => this.getLocalizedArea(area));
        const data = Object.values(areaCounts);
        
        return { labels, data };
    }
    
    initializeGoogleMap() {
        console.log('Initializing Google Map...');
        
        const mapContainer = document.getElementById('google-map');
        if (!mapContainer) {
            console.error('Map container not found');
            return;
        }
        
        // Check if Google Maps API is loaded
        if (typeof google === 'undefined' || !google.maps) {
            console.log('Google Maps API not loaded, showing fallback');
            this.showMapFallback();
            return;
        }
        
        try {
            console.log('Creating Google Map instance...');
            
            // Clear any existing content
            mapContainer.innerHTML = '';
            
            this.map = new google.maps.Map(mapContainer, {
                center: { lat: 17.6796, lng: 75.9115 }, // Solapur coordinates
                zoom: 13,
                mapTypeId: google.maps.MapTypeId.ROADMAP,
                styles: [
                    {
                        featureType: 'poi',
                        elementType: 'labels',
                        stylers: [{ visibility: 'off' }]
                    }
                ]
            });
            
            console.log('Google Map created successfully');
            
            // Add markers after map is ready
            google.maps.event.addListenerOnce(this.map, 'idle', () => {
                console.log('Map is ready, adding markers...');
                this.updateMapMarkers();
            });
            
        } catch (error) {
            console.error('Error initializing Google Map:', error);
            this.showMapFallback();
        }
    }
    
    showMapFallback() {
        const mapContainer = document.getElementById('google-map');
        if (mapContainer) {
            mapContainer.innerHTML = `
                <div style="display: flex; align-items: center; justify-content: center; height: 100%; background: #f0f0f0; color: #666; text-align: center; padding: 2rem;">
                    <div>
                        <i class="fas fa-map-marker-alt" style="font-size: 3rem; margin-bottom: 1rem; color: #283593;"></i>
                        <h3 style="margin-bottom: 1rem; color: #283593;">Map Loading...</h3>
                        <p style="margin-bottom: 0.5rem;">Please wait while the map loads</p>
                        <p style="font-size: 0.9rem; opacity: 0.8;">If the map doesn't load, please refresh the page</p>
                        <div style="margin-top: 1.5rem; padding: 1rem; background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                            <p style="font-weight: 500; margin-bottom: 0.5rem;">Sample Locations:</p>
                            <p style="font-size: 0.9rem;">📍 Vijapur Road - 12 complaints</p>
                            <p style="font-size: 0.9rem;">📍 Railway Station - 8 complaints</p>
                            <p style="font-size: 0.9rem;">📍 Civil Hospital - 15 complaints</p>
                        </div>
                    </div>
                </div>
            `;
        }
    }
    
    updateMapMarkers() {
        if (!this.map) {
            console.log('Map not initialized, cannot update markers');
            return;
        }
        
        console.log('Updating map markers...');
        
        // Clear existing markers
        this.mapMarkers.forEach(marker => marker.setMap(null));
        this.mapMarkers = [];
        
        // Get filter values
        const statusFilter = document.getElementById('map-status-filter').value;
        const typeFilter = document.getElementById('map-type-filter').value;
        
        // Filter complaints
        let filteredForMap = complaintsData.filter(complaint => {
            return (!statusFilter || complaint.status === statusFilter) &&
                   (!typeFilter || complaint.type === typeFilter);
        });
        
        console.log(`Adding ${filteredForMap.length} markers to map`);
        
        // Add markers
        filteredForMap.forEach((complaint, index) => {
            try {
                const marker = new google.maps.Marker({
                    position: complaint.location,
                    map: this.map,
                    title: `${complaint.id} - ${this.getLocalizedText(complaint.type)}`,
                    icon: {
                        path: google.maps.SymbolPath.CIRCLE,
                        scale: 8,
                        fillColor: this.getStatusColor(complaint.status),
                        fillOpacity: 0.8,
                        strokeColor: '#fff',
                        strokeWeight: 2
                    }
                });
                
                const infoWindow = new google.maps.InfoWindow({
                    content: `
                        <div style="font-family: 'Roboto', sans-serif; padding: 0.5rem;">
                            <h4 style="margin: 0 0 0.5rem 0; color: #283593;">${complaint.id}</h4>
                            <p style="margin: 0.25rem 0;"><strong>Type:</strong> ${this.getLocalizedText(complaint.type)}</p>
                            <p style="margin: 0.25rem 0;"><strong>Area:</strong> ${this.getLocalizedArea(complaint.area)}</p>
                            <p style="margin: 0.25rem 0;"><strong>Status:</strong> <span style="color: ${this.getStatusColor(complaint.status)}; font-weight: bold;">${this.getLocalizedStatus(complaint.status)}</span></p>
                            <p style="margin: 0.25rem 0;"><strong>Date:</strong> ${complaint.date}</p>
                        </div>
                    `
                });
                
                marker.addListener('click', () => {
                    infoWindow.open(this.map, marker);
                });
                
                this.mapMarkers.push(marker);
            } catch (error) {
                console.error(`Error creating marker ${index}:`, error);
            }
        });
        
        console.log(`Successfully added ${this.mapMarkers.length} markers`);
    }
    
    getStatusColor(status) {
        switch(status) {
            case 'resolved': return '#4CAF50';
            case 'pending': return '#FF9800';
            case 'in-progress': return '#2196F3';
            default: return '#757575';
        }
    }
    
    applyFilters() {
        const typeFilter = document.getElementById('complaint-type').value;
        const zoneFilter = document.getElementById('zone').value;
        const prabhagFilter = document.getElementById('prabhag').value;
        const areaFilter = document.getElementById('area').value;
        
        this.filteredComplaints = complaintsData.filter(complaint => {
            return (!typeFilter || complaint.type === typeFilter) &&
                   (!zoneFilter || complaint.zone === zoneFilter) &&
                   (!prabhagFilter || complaint.prabhag === prabhagFilter) &&
                   (!areaFilter || complaint.area === areaFilter);
        });
        
        this.currentPage = 1;
        this.updateDashboard();
        this.updateCharts();
    }
    
    updateDashboard() {
        this.updateSummaryCards();
        this.updateTable();
        this.updatePagination();
    }
    
    updateSummaryCards() {
        const total = this.filteredComplaints.length;
        const resolved = this.filteredComplaints.filter(c => c.status === 'resolved').length;
        const pending = this.filteredComplaints.filter(c => c.status === 'pending').length;
        
        document.getElementById('total-count').textContent = total;
        document.getElementById('resolved-count').textContent = resolved;
        document.getElementById('pending-count').textContent = pending;
    }
    
    updateTable() {
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const pageComplaints = this.filteredComplaints.slice(startIndex, endIndex);
        
        const tableBody = document.getElementById('table-body');
        tableBody.innerHTML = '';
        
        pageComplaints.forEach(complaint => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${complaint.id}</td>
                <td>${complaint.date}</td>
                <td>${this.getLocalizedText(complaint.type)}</td>
                <td>${this.getLocalizedZone(complaint.zone)}</td>
                <td>${this.getLocalizedPrabhag(complaint.prabhag)}</td>
                <td>${this.getLocalizedArea(complaint.area)}</td>
                <td><span class="status-badge status-${complaint.status}">${this.getLocalizedStatus(complaint.status)}</span></td>
            `;
            tableBody.appendChild(row);
        });
        
        // Update entries info
        const start = this.filteredComplaints.length > 0 ? startIndex + 1 : 0;
        const end = Math.min(endIndex, this.filteredComplaints.length);
        document.getElementById('entries-info').textContent = `${start}-${end} ${this.currentLang === 'en' ? 'of' : 'पैकी'} ${this.filteredComplaints.length}`;
    }
    
    updatePagination() {
        const totalPages = Math.ceil(this.filteredComplaints.length / this.itemsPerPage);
        const pagination = document.getElementById('pagination');
        pagination.innerHTML = '';
        
        // First button
        const firstBtn = this.createPaginationButton(translations[this.currentLang]['first'], 1, this.currentPage === 1);
        pagination.appendChild(firstBtn);
        
        // Previous button
        const prevBtn = this.createPaginationButton('‹', this.currentPage - 1, this.currentPage === 1);
        pagination.appendChild(prevBtn);
        
        // Page numbers
        const startPage = Math.max(1, this.currentPage - 2);
        const endPage = Math.min(totalPages, this.currentPage + 2);
        
        for (let i = startPage; i <= endPage; i++) {
            const pageBtn = this.createPaginationButton(i.toString(), i, false, i === this.currentPage);
            pagination.appendChild(pageBtn);
        }
        
        // Next button
        const nextBtn = this.createPaginationButton('›', this.currentPage + 1, this.currentPage === totalPages);
        pagination.appendChild(nextBtn);
        
        // Last button
        const lastBtn = this.createPaginationButton(translations[this.currentLang]['last'], totalPages, this.currentPage === totalPages);
        pagination.appendChild(lastBtn);
    }
    
    createPaginationButton(text, page, disabled, active = false) {
        const button = document.createElement('button');
        button.textContent = text;
        button.disabled = disabled;
        if (active) button.classList.add('active');
        
        button.addEventListener('click', () => {
            if (!disabled && !active) {
                this.currentPage = page;
                this.updateTable();
                this.updatePagination();
            }
        });
        
        return button;
    }
    
    initCharts() {
        this.createPieChart();
        this.createBarChart();
    }
    
    createPieChart() {
        const ctx = document.getElementById('pie-chart').getContext('2d');
        const typeData = this.getComplaintTypeData();
        
        if (this.charts.pie) {
            this.charts.pie.destroy();
        }
        
        this.charts.pie = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: typeData.labels,
                datasets: [{
                    data: typeData.data,
                    backgroundColor: [
                        '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
                        '#9966FF', '#FF9F40', '#FF6384', '#36A2EB'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
    
    createBarChart() {
        const ctx = document.getElementById('bar-chart').getContext('2d');
        const zoneData = this.getZoneData();
        
        if (this.charts.bar) {
            this.charts.bar.destroy();
        }
        
        this.charts.bar = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: zoneData.labels,
                datasets: [{
                    label: this.currentLang === 'en' ? 'Complaints' : 'तक्रारी',
                    data: zoneData.data,
                    backgroundColor: '#283593',
                    borderColor: '#1A237E',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    updateCharts() {
        this.createPieChart();
        this.createBarChart();
    }
    
    getComplaintTypeData() {
        const typeCounts = {};
        this.filteredComplaints.forEach(complaint => {
            typeCounts[complaint.type] = (typeCounts[complaint.type] || 0) + 1;
        });
        
        const labels = Object.keys(typeCounts).map(type => this.getLocalizedText(type));
        const data = Object.values(typeCounts);
        
        return { labels, data };
    }
    
    getZoneData() {
        const zoneCounts = {};
        this.filteredComplaints.forEach(complaint => {
            zoneCounts[complaint.zone] = (zoneCounts[complaint.zone] || 0) + 1;
        });
        
        const labels = Object.keys(zoneCounts).map(zone => this.getLocalizedZone(zone));
        const data = Object.values(zoneCounts);
        
        return { labels, data };
    }
    
    getLocalizedText(key) {
        return translations[this.currentLang][key] || key;
    }
    
    getLocalizedZone(zone) {
        const zoneOption = filterOptions.zones.find(z => z.value === zone);
        return zoneOption ? zoneOption[this.currentLang] : zone;
    }
    
    getLocalizedPrabhag(prabhag) {
        const prabhagOption = filterOptions.prabhags.find(p => p.value === prabhag);
        return prabhagOption ? prabhagOption[this.currentLang] : prabhag;
    }
    
    getLocalizedArea(area) {
        const areaOption = filterOptions.areas.find(a => a.value === area);
        return areaOption ? areaOption[this.currentLang] : area;
    }
    
    getLocalizedStatus(status) {
        return translations[this.currentLang][status] || status;
    }
    
    toggleLanguage() {
        this.currentLang = this.currentLang === 'en' ? 'mr' : 'en';
        document.body.classList.toggle('marathi', this.currentLang === 'mr');
        this.updateLanguage();
        this.populateFilters();
        this.populateMapFilters();
        this.updateDashboard();
        this.updateCharts();
        
        // Update current page content
        if (this.currentPageName === 'reports') {
            this.generateReport();
        } else if (this.currentPageName === 'analytics') {
            this.updateAnalytics();
            this.createAnalyticsCharts();
        } else if (this.currentPageName === 'map') {
            this.updateMapMarkers();
        }
    }
    
    updateLanguage() {
        const lang = translations[this.currentLang];
        
        // Update all text elements
        Object.keys(lang).forEach(key => {
            const element = document.getElementById(key);
            if (element) {
                element.textContent = lang[key];
            }
        });
    }
    
    toggleMobileMenu() {
        const navbar = document.getElementById('navbar');
        navbar.classList.toggle('active');
    }
    
    refreshDashboard() {
        // Reset filters
        document.getElementById('complaint-type').value = '';
        document.getElementById('zone').value = '';
        document.getElementById('prabhag').value = '';
        document.getElementById('area').value = '';
        
        // Regenerate data
        this.filteredComplaints = [...complaintsData];
        this.currentPage = 1;
        
        // Update dashboard
        this.updateDashboard();
        this.updateCharts();
        
        // Update current page
        if (this.currentPageName === 'reports') {
            this.generateReport();
        } else if (this.currentPageName === 'analytics') {
            this.updateAnalytics();
            this.createAnalyticsCharts();
        } else if (this.currentPageName === 'map') {
            this.updateMapMarkers();
        }
        
        // Show loading animation briefly
        const refreshBtn = document.getElementById('refresh-btn');
        const originalHTML = refreshBtn.innerHTML;
        refreshBtn.innerHTML = '<div class="loading"></div> Refreshing...';
        
        setTimeout(() => {
            refreshBtn.innerHTML = originalHTML;
        }, 1000);
    }
    
    startClock() {
        const updateClock = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-IN', {
                timeZone: 'Asia/Kolkata',
                hour12: true
            });
            const dateString = now.toLocaleDateString('en-IN');
            document.getElementById('live-clock').textContent = `${dateString} ${timeString}`;
        };
        
        updateClock();
        setInterval(updateClock, 1000);
    }
}

// Global function for Google Maps callback
function initMap() {
    console.log('Google Maps API loaded, initializing dashboard...');
    window.dashboard = new ComplaintsDashboard();
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, checking Google Maps API...');
    
    // If Google Maps is already loaded, initialize immediately
    if (typeof google !== 'undefined' && google.maps) {
        console.log('Google Maps API already available');
        initMap();
    } else {
        console.log('Waiting for Google Maps API to load...');
        // The callback will be triggered when Google Maps loads
    }
});
