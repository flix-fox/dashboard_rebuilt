import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { ClipboardList, CheckCircle, Clock, BarChart3, MapPin, RefreshCw, Globe } from 'lucide-react';
import ReportsPage from './ReportsPage';
import AnalyticsPage from './AnalyticsPage';
import MapViewPage from './MapViewPage';

// Generate dummy data with coordinates
const generateComplaintData = () => {
  const complaintTypes = ['road-repair', 'water-supply', 'electricity', 'garbage', 'streetlight', 'drainage', 'other'];
  const zones = ['zone-1', 'zone-2', 'zone-3', 'zone-4', 'zone-5', 'zone-6', 'zone-7', 'zone-8'];
  const prabhags = Array.from({length: 25}, (_, i) => `ward-${i + 1}`);
  const areas = ['vijapur-road', 'railway-station', 'civil-hospital', 'siddheshwar', 'budhwar-peth', 'mangalwar-peth', 'shukrawar-peth', 'jule-solapur', 'hotgi-road', 'pandharpur-road'];
  const statuses = ['resolved', 'pending', 'in-progress'];
  
  // Solapur area coordinates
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
};

const Dashboard = () => {
  const [complaintsData] = useState(generateComplaintData());
  const [filteredComplaints, setFilteredComplaints] = useState(complaintsData);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [language, setLanguage] = useState('en');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [filters, setFilters] = useState({
    type: '',
    zone: '',
    prabhag: '',
    area: ''
  });
  const itemsPerPage = 10;

  // Update clock
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Apply filters
  useEffect(() => {
    let filtered = complaintsData.filter(complaint => {
      return (!filters.type || complaint.type === filters.type) &&
             (!filters.zone || complaint.zone === filters.zone) &&
             (!filters.prabhag || complaint.prabhag === filters.prabhag) &&
             (!filters.area || complaint.area === filters.area);
    });
    setFilteredComplaints(filtered);
    setCurrentPage(1);
  }, [filters, complaintsData]);

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'resolved': return 'default';
      case 'pending': return 'secondary';
      case 'in-progress': return 'outline';
      default: return 'default';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved': return 'text-green-600';
      case 'pending': return 'text-orange-600';
      case 'in-progress': return 'text-blue-600';
      default: return 'text-gray-600';
    }
  };

  const totalComplaints = filteredComplaints.length;
  const resolvedComplaints = filteredComplaints.filter(c => c.status === 'resolved').length;
  const pendingComplaints = filteredComplaints.filter(c => c.status === 'pending').length;

  const paginatedComplaints = filteredComplaints.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(filteredComplaints.length / itemsPerPage);

  const refreshData = () => {
    setCurrentTime(new Date());
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'mr' : 'en');
  };

  const handleFilterChange = (filterType: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-800 to-blue-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <ClipboardList className="h-6 w-6 text-blue-800" />
              </div>
              <div>
                <h1 className="text-xl font-bold">
                  {language === 'en' ? 'Solapur Municipal Corporation' : 'सोलापूर महानगरपालिका'}
                </h1>
                <p className="text-blue-100 text-sm">
                  {language === 'en' ? 'Complaints Dashboard' : 'तक्रार डॅशबोर्ड'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-white/10 px-3 py-1 rounded-full text-sm font-medium">
                {currentTime.toLocaleTimeString()}
              </div>
              <Button 
                variant="secondary" 
                size="sm" 
                onClick={toggleLanguage}
                className="flex items-center space-x-2"
              >
                <Globe className="h-4 w-4" />
                <span>{language === 'en' ? 'मराठी' : 'English'}</span>
              </Button>
              <Button 
                variant="secondary" 
                size="sm" 
                onClick={refreshData}
                className="flex items-center space-x-2"
              >
                <RefreshCw className="h-4 w-4" />
                <span>{language === 'en' ? 'Refresh' : 'रिफ्रेश'}</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-8">
            {[
              { id: 'dashboard', label: language === 'en' ? 'Dashboard' : 'डॅशबोर्ड' },
              { id: 'reports', label: language === 'en' ? 'Reports' : 'अहवाल' },
              { id: 'analytics', label: language === 'en' ? 'Analytics' : 'विश्लेषण' },
              { id: 'map', label: language === 'en' ? 'Map View' : 'नकाशा दृश्य' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-800 text-blue-800'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {language === 'en' ? 'Total Complaints' : 'एकूण तक्रारी'}
                  </CardTitle>
                  <ClipboardList className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-600">{totalComplaints}</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {language === 'en' ? 'Resolved' : 'सोडवलेल्या'}
                  </CardTitle>
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">{resolvedComplaints}</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {language === 'en' ? 'Pending' : 'प्रलंबित'}
                  </CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-600">{pendingComplaints}</div>
                </CardContent>
              </Card>
            </div>

            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle>{language === 'en' ? 'Filters' : 'फिल्टर'}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Select value={filters.type || 'all'} onValueChange={(value) => handleFilterChange('type', value === 'all' ? '' : value)}>
                    <SelectTrigger>
                      <SelectValue placeholder={language === 'en' ? 'All Types' : 'सर्व प्रकार'} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{language === 'en' ? 'All Types' : 'सर्व प्रकार'}</SelectItem>
                      <SelectItem value="road-repair">Road Repair</SelectItem>
                      <SelectItem value="water-supply">Water Supply</SelectItem>
                      <SelectItem value="electricity">Electricity</SelectItem>
                      <SelectItem value="garbage">Garbage</SelectItem>
                      <SelectItem value="streetlight">Street Light</SelectItem>
                      <SelectItem value="drainage">Drainage</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <Select value={filters.zone || 'all'} onValueChange={(value) => handleFilterChange('zone', value === 'all' ? '' : value)}>
                    <SelectTrigger>
                      <SelectValue placeholder={language === 'en' ? 'All Zones' : 'सर्व झोन'} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{language === 'en' ? 'All Zones' : 'सर्व झोन'}</SelectItem>
                      {Array.from({length: 8}, (_, i) => (
                        <SelectItem key={i} value={`zone-${i + 1}`}>Zone {i + 1}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  <Select value={filters.prabhag || 'all'} onValueChange={(value) => handleFilterChange('prabhag', value === 'all' ? '' : value)}>
                    <SelectTrigger>
                      <SelectValue placeholder={language === 'en' ? 'All Prabhags' : 'सर्व प्रभाग'} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{language === 'en' ? 'All Prabhags' : 'सर्व प्रभाग'}</SelectItem>
                      {Array.from({length: 25}, (_, i) => (
                        <SelectItem key={i} value={`ward-${i + 1}`}>Ward {i + 1}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  <Select value={filters.area || 'all'} onValueChange={(value) => handleFilterChange('area', value === 'all' ? '' : value)}>
                    <SelectTrigger>
                      <SelectValue placeholder={language === 'en' ? 'All Areas' : 'सर्व क्षेत्र'} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{language === 'en' ? 'All Areas' : 'सर्व क्षेत्र'}</SelectItem>
                      <SelectItem value="vijapur-road">Vijapur Road</SelectItem>
                      <SelectItem value="railway-station">Railway Station</SelectItem>
                      <SelectItem value="civil-hospital">Civil Hospital</SelectItem>
                      <SelectItem value="siddheshwar">Siddheshwar</SelectItem>
                      <SelectItem value="budhwar-peth">Budhwar Peth</SelectItem>
                      <SelectItem value="mangalwar-peth">Mangalwar Peth</SelectItem>
                      <SelectItem value="shukrawar-peth">Shukrawar Peth</SelectItem>
                      <SelectItem value="jule-solapur">Jule Solapur</SelectItem>
                      <SelectItem value="hotgi-road">Hotgi Road</SelectItem>
                      <SelectItem value="pandharpur-road">Pandharpur Road</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Complaints Table */}
            <Card>
              <CardHeader>
                <CardTitle>{language === 'en' ? 'Complaints List' : 'तक्रारींची यादी'}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2 font-medium">
                          {language === 'en' ? 'ID' : 'आयडी'}
                        </th>
                        <th className="text-left p-2 font-medium">
                          {language === 'en' ? 'Date' : 'तारीख'}
                        </th>
                        <th className="text-left p-2 font-medium">
                          {language === 'en' ? 'Type' : 'प्रकार'}
                        </th>
                        <th className="text-left p-2 font-medium">
                          {language === 'en' ? 'Zone' : 'झोन'}
                        </th>
                        <th className="text-left p-2 font-medium">
                          {language === 'en' ? 'Area' : 'क्षेत्र'}
                        </th>
                        <th className="text-left p-2 font-medium">
                          {language === 'en' ? 'Status' : 'स्थिती'}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedComplaints.map((complaint) => (
                        <tr key={complaint.id} className="border-b hover:bg-gray-50">
                          <td className="p-2 font-medium">{complaint.id}</td>
                          <td className="p-2">{complaint.date}</td>
                          <td className="p-2 capitalize">{complaint.type.replace('-', ' ')}</td>
                          <td className="p-2 capitalize">{complaint.zone.replace('-', ' ')}</td>
                          <td className="p-2 capitalize">{complaint.area.replace('-', ' ')}</td>
                          <td className="p-2">
                            <Badge 
                              variant={getStatusBadgeVariant(complaint.status)}
                              className={getStatusColor(complaint.status)}
                            >
                              {complaint.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {/* Pagination */}
                <div className="flex justify-center items-center space-x-2 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                  >
                    {language === 'en' ? 'Previous' : 'मागील'}
                  </Button>
                  
                  <span className="text-sm text-gray-600">
                    {language === 'en' ? 'Page' : 'पृष्ठ'} {currentPage} {language === 'en' ? 'of' : 'चे'} {totalPages}
                  </span>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                  >
                    {language === 'en' ? 'Next' : 'पुढील'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'reports' && (
          <ReportsPage 
            complaintsData={complaintsData}
            filteredComplaints={filteredComplaints}
            language={language}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsPage 
            complaintsData={complaintsData}
            filteredComplaints={filteredComplaints}
            language={language}
          />
        )}

        {activeTab === 'map' && (
          <MapViewPage 
            complaintsData={complaintsData}
            language={language}
          />
        )}
      </main>
    </div>
  );
};

export default Dashboard;
