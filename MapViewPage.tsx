
import React, { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Filter } from 'lucide-react';

interface Complaint {
  id: string;
  date: string;
  type: string;
  zone: string;
  prabhag: string;
  area: string;
  status: string;
  location: {
    lat: number;
    lng: number;
  };
  description: string;
  resolutionDays: number;
}

interface MapViewPageProps {
  complaintsData: Complaint[];
  language: string;
}

declare global {
  interface Window {
    google: any;
  }
}

const MapViewPage: React.FC<MapViewPageProps> = ({ complaintsData, language }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [filters, setFilters] = useState({
    status: '',
    type: '',
    zone: '',
    prabhag: ''
  });

  // Load Google Maps script
  useEffect(() => {
    const loadGoogleMaps = () => {
      if (window.google && window.google.maps) {
        setIsMapLoaded(true);
        return;
      }

      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyDgU5yxARwEMmgh6Xi5RFCPDrwA9HAFTqg&libraries=places`;
      script.async = true;
      script.defer = true;
      script.onload = () => {
        setIsMapLoaded(true);
      };
      script.onerror = () => {
        console.error('Failed to load Google Maps');
      };
      document.head.appendChild(script);
    };

    loadGoogleMaps();
  }, []);

  // Initialize map
  useEffect(() => {
    if (isMapLoaded && mapRef.current && !mapInstanceRef.current) {
      mapInstanceRef.current = new window.google.maps.Map(mapRef.current, {
        center: { lat: 17.6796, lng: 75.9115 }, // Solapur coordinates
        zoom: 13,
        mapTypeId: window.google.maps.MapTypeId.ROADMAP,
        styles: [
          {
            featureType: 'poi',
            elementType: 'labels',
            stylers: [{ visibility: 'off' }]
          }
        ]
      });
    }
  }, [isMapLoaded]);

  // Update markers when filters change
  useEffect(() => {
    if (mapInstanceRef.current) {
      updateMapMarkers();
    }
  }, [filters, complaintsData, isMapLoaded]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved': return '#4CAF50';
      case 'pending': return '#FF9800';
      case 'in-progress': return '#2196F3';
      default: return '#757575';
    }
  };

  const updateMapMarkers = () => {
    if (!mapInstanceRef.current) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.setMap(null));
    markersRef.current = [];

    // Filter complaints
    const filteredComplaints = complaintsData.filter(complaint => {
      return (!filters.status || complaint.status === filters.status) &&
             (!filters.type || complaint.type === filters.type) &&
             (!filters.zone || complaint.zone === filters.zone) &&
             (!filters.prabhag || complaint.prabhag === filters.prabhag);
    });

    // Add new markers
    filteredComplaints.forEach(complaint => {
      const marker = new window.google.maps.Marker({
        position: complaint.location,
        map: mapInstanceRef.current,
        title: `${complaint.id} - ${complaint.type.replace('-', ' ')}`,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 8,
          fillColor: getStatusColor(complaint.status),
          fillOpacity: 0.8,
          strokeColor: '#fff',
          strokeWeight: 2
        }
      });

      const infoWindow = new window.google.maps.InfoWindow({
        content: `
          <div style="font-family: 'Roboto', sans-serif; padding: 0.5rem; max-width: 250px;">
            <h4 style="margin: 0 0 0.5rem 0; color: #283593; font-size: 1.1rem;">${complaint.id}</h4>
            <p style="margin: 0.25rem 0; font-size: 0.9rem;"><strong>Type:</strong> ${complaint.type.replace('-', ' ').toUpperCase()}</p>
            <p style="margin: 0.25rem 0; font-size: 0.9rem;"><strong>Area:</strong> ${complaint.area.replace('-', ' ').toUpperCase()}</p>
            <p style="margin: 0.25rem 0; font-size: 0.9rem;"><strong>Zone:</strong> ${complaint.zone.replace('-', ' ').toUpperCase()}</p>
            <p style="margin: 0.25rem 0; font-size: 0.9rem;"><strong>Prabhag:</strong> ${complaint.prabhag.replace('-', ' ').toUpperCase()}</p>
            <p style="margin: 0.25rem 0; font-size: 0.9rem;"><strong>Status:</strong> <span style="color: ${getStatusColor(complaint.status)}; font-weight: bold;">${complaint.status.toUpperCase()}</span></p>
            <p style="margin: 0.25rem 0; font-size: 0.9rem;"><strong>Date:</strong> ${complaint.date}</p>
            <p style="margin: 0.25rem 0; font-size: 0.9rem;"><strong>Description:</strong> ${complaint.description}</p>
          </div>
        `
      });

      marker.addListener('click', () => {
        infoWindow.open(mapInstanceRef.current, marker);
      });

      markersRef.current.push(marker);
    });
  };

  const handleFilterChange = (filterType: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  if (!isMapLoaded) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="p-8">
            <div className="flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-12 w-12 mx-auto text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Loading Map...</h3>
                <p className="text-gray-600">Please wait while Google Maps loads</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Map Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>{language === 'en' ? 'Map Filters' : 'नकाशा फिल्टर'}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Select value={filters.status || 'all'} onValueChange={(value) => handleFilterChange('status', value === 'all' ? '' : value)}>
              <SelectTrigger>
                <SelectValue placeholder={language === 'en' ? 'All Status' : 'सर्व स्थिती'} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{language === 'en' ? 'All Status' : 'सर्व स्थिती'}</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
              </SelectContent>
            </Select>
            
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
          </div>
        </CardContent>
      </Card>

      {/* Map Legend */}
      <Card>
        <CardHeader>
          <CardTitle>{language === 'en' ? 'Map Legend' : 'नकाशा लीजेंड'}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded-full bg-green-500"></div>
              <span className="text-sm">{language === 'en' ? 'Resolved' : 'सोडवलेल्या'}</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded-full bg-orange-500"></div>
              <span className="text-sm">{language === 'en' ? 'Pending' : 'प्रलंबित'}</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded-full bg-blue-500"></div>
              <span className="text-sm">{language === 'en' ? 'In Progress' : 'प्रगतीत'}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Google Map */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MapPin className="h-5 w-5" />
            <span>{language === 'en' ? 'Complaints Map - Solapur Municipal Corporation' : 'तक्रार नकाशा - सोलापूर महानगरपालिका'}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div 
            ref={mapRef} 
            className="w-full h-96 md:h-[600px] rounded-b-lg"
            style={{ minHeight: '400px' }}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default MapViewPage;
