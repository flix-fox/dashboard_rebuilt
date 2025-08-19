
// Language Dictionary
const translations = {
    en: {
        // Header
        'header-title': 'Solapur Municipal Corporation',
        'header-subtitle': 'Complaints Dashboard',
        'lang-text': 'मराठी',
        'refresh-text': 'Refresh',
        
        // Navigation
        'nav-dashboard': 'Dashboard',
        'nav-reports': 'Reports',
        'nav-analytics': 'Analytics',
        'nav-map': 'Map View',
        
        // Filters
        'filters-title': 'Filters',
        'label-complaint-type': 'Complaint Type',
        'label-zone': 'Zone',
        'label-prabhag': 'Prabhag',
        'label-area': 'Area',
        
        // Summary Cards
        'total-label': 'Total Complaints',
        'resolved-label': 'Resolved',
        'pending-label': 'Pending',
        
        // Charts
        'pie-chart-title': 'Complaints by Category',
        'bar-chart-title': 'Zone-wise Complaints',
        
        // Table
        'table-title': 'Complaints List',
        'showing-text': 'Showing',
        'entries-text': 'entries',
        'th-id': 'ID',
        'th-date': 'Date',
        'th-type': 'Type',
        'th-zone': 'Zone',
        'th-prabhag': 'Prabhag',
        'th-area': 'Area',
        'th-status': 'Status',
        
        // Map
        'map-title': 'Complaint Locations',
        
        // Pagination
        'first': 'First',
        'previous': 'Previous',
        'next': 'Next',
        'last': 'Last',
        
        // Status
        'resolved': 'Resolved',
        'pending': 'Pending',
        'in-progress': 'In Progress',
        
        // Complaint Types
        'road-repair': 'Road Repair',
        'water-supply': 'Water Supply',
        'electricity': 'Electricity',
        'garbage': 'Garbage Collection',
        'streetlight': 'Street Light',
        'drainage': 'Drainage',
        'other': 'Other'
    },
    mr: {
        // Header
        'header-title': 'सोलापूर महानगरपालिका',
        'header-subtitle': 'तक्रार डॅशबोर्ड',
        'lang-text': 'English',
        'refresh-text': 'रीफ्रेश',
        
        // Navigation
        'nav-dashboard': 'डॅशबोर्ड',
        'nav-reports': 'अहवाल',
        'nav-analytics': 'विश्लेषण',
        'nav-map': 'नकाशा दृश्य',
        
        // Filters
        'filters-title': 'फिल्टर',
        'label-complaint-type': 'तक्रारीचा प्रकार',
        'label-zone': 'झोन',
        'label-prabhag': 'प्रभाग',
        'label-area': 'क्षेत्र',
        
        // Summary Cards
        'total-label': 'एकूण तक्रारी',
        'resolved-label': 'निराकरण झालेल्या',
        'pending-label': 'प्रलंबित',
        
        // Charts
        'pie-chart-title': 'प्रकारानुसार तक्रारी',
        'bar-chart-title': 'झोननुसार तक्रारी',
        
        // Table
        'table-title': 'तक्रारींची यादी',
        'showing-text': 'दाखवत आहे',
        'entries-text': 'नोंदी',
        'th-id': 'आयडी',
        'th-date': 'दिनांक',
        'th-type': 'प्रकार',
        'th-zone': 'झोन',
        'th-prabhag': 'प्रभाग',
        'th-area': 'क्षेत्र',
        'th-status': 'स्थिती',
        
        // Map
        'map-title': 'तक्रारींचे स्थान',
        
        // Pagination
        'first': 'पहिला',
        'previous': 'मागील',
        'next': 'पुढील',
        'last': 'शेवटचा',
        
        // Status
        'resolved': 'निराकरण झाले',
        'pending': 'प्रलंबित',
        'in-progress': 'प्रगतीत',
        
        // Complaint Types
        'road-repair': 'रस्ता दुरुस्ती',
        'water-supply': 'पाणी पुरवठा',
        'electricity': 'वीज',
        'garbage': 'कचरा संकलन',
        'streetlight': 'रस्त्यावरील दिवा',
        'drainage': 'गटार',
        'other': 'इतर'
    }
};

// Filter Options
const filterOptions = {
    complaintTypes: [
        { en: 'Road Repair', mr: 'रस्ता दुरुस्ती', value: 'road-repair' },
        { en: 'Water Supply', mr: 'पाणी पुरवठा', value: 'water-supply' },
        { en: 'Electricity', mr: 'वीज', value: 'electricity' },
        { en: 'Garbage Collection', mr: 'कचरा संकलन', value: 'garbage' },
        { en: 'Street Light', mr: 'रस्त्यावरील दिवा', value: 'streetlight' },
        { en: 'Drainage', mr: 'गटार', value: 'drainage' },
        { en: 'Other', mr: 'इतर', value: 'other' }
    ],
    zones: [
        { en: 'Zone Office 1', mr: 'झोन कार्यालय १', value: 'zone-1' },
        { en: 'Zone Office 2', mr: 'झोन कार्यालय २', value: 'zone-2' },
        { en: 'Zone Office 3', mr: 'झोन कार्यालय ३', value: 'zone-3' },
        { en: 'Zone Office 4', mr: 'झोन कार्यालय ४', value: 'zone-4' },
        { en: 'Zone Office 5', mr: 'झोन कार्यालय ५', value: 'zone-5' },
        { en: 'Zone Office 6', mr: 'झोन कार्यालय ६', value: 'zone-6' },
        { en: 'Zone Office 7', mr: 'झोन कार्यालय ७', value: 'zone-7' },
        { en: 'Zone Office 8', mr: 'झोन कार्यालय ८', value: 'zone-8' }
    ],
    prabhags: Array.from({length: 25}, (_, i) => ({
        en: `Ward ${i + 1}`,
        mr: `प्रभाग ${i + 1}`,
        value: `ward-${i + 1}`
    })),
    areas: [
        { en: 'Vijapur Road', mr: 'विजापूर रोड', value: 'vijapur-road' },
        { en: 'Railway Station Area', mr: 'रेल्वे स्टेशन परिसर', value: 'railway-station' },
        { en: 'Civil Hospital Area', mr: 'नागरी रुग्णालय परिसर', value: 'civil-hospital' },
        { en: 'Siddheshwar Temple Area', mr: 'सिद्धेश्वर मंदिर परिसर', value: 'siddheshwar' },
        { en: 'Budhwar Peth', mr: 'बुधवार पेठ', value: 'budhwar-peth' },
        { en: 'Mangalwar Peth', mr: 'मंगळवार पेठ', value: 'mangalwar-peth' },
        { en: 'Shukrawar Peth', mr: 'शुक्रवार पेठ', value: 'shukrawar-peth' },
        { en: 'Jule Solapur', mr: 'जुले सोलापूर', value: 'jule-solapur' },
        { en: 'Hotgi Road', mr: 'होतगी रोड', value: 'hotgi-road' },
        { en: 'Pandharpur Road', mr: 'पंढरपूर रोड', value: 'pandharpur-road' }
    ]
};
