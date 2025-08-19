
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { BarChart3, PieChart as PieChartIcon, TrendingUp, Award } from 'lucide-react';

interface Complaint {
  id: string;
  date: string;
  type: string;
  zone: string;
  prabhag: string;
  area: string;
  status: string;
  resolutionDays: number;
}

interface AnalyticsPageProps {
  complaintsData: Complaint[];
  filteredComplaints: Complaint[];
  language: string;
}

const AnalyticsPage: React.FC<AnalyticsPageProps> = ({ complaintsData, filteredComplaints, language }) => {
  const [analyticsData, setAnalyticsData] = useState({
    avgResolutionTime: 0,
    resolutionRate: 0,
    topZone: '',
    mostCommonType: '',
    typeData: [] as any[],
    zoneData: [] as any[],
    trendData: [] as any[],
    statusData: [] as any[]
  });

  useEffect(() => {
    generateAnalyticsData();
  }, [complaintsData]);

  const generateAnalyticsData = () => {
    // Calculate metrics
    const resolvedComplaints = complaintsData.filter(c => c.status === 'resolved');
    const avgResolutionTime = resolvedComplaints.length > 0 
      ? (resolvedComplaints.reduce((sum, c) => sum + c.resolutionDays, 0) / resolvedComplaints.length).toFixed(1)
      : '0';
    
    const resolutionRate = ((resolvedComplaints.length / complaintsData.length) * 100).toFixed(1);
    
    // Find top performing zone
    const zones = ['zone-1', 'zone-2', 'zone-3', 'zone-4', 'zone-5', 'zone-6', 'zone-7', 'zone-8'];
    const zoneStats = zones.map(zone => {
      const zoneComplaints = complaintsData.filter(c => c.zone === zone);
      const resolved = zoneComplaints.filter(c => c.status === 'resolved').length;
      return {
        zone,
        rate: zoneComplaints.length > 0 ? (resolved / zoneComplaints.length) * 100 : 0
      };
    });
    const topZone = zoneStats.reduce((a, b) => a.rate > b.rate ? a : b).zone.replace('-', ' ').toUpperCase();
    
    // Find most common complaint type
    const typeStats: { [key: string]: number } = {};
    complaintsData.forEach(c => {
      typeStats[c.type] = (typeStats[c.type] || 0) + 1;
    });
    const mostCommonType = Object.keys(typeStats).reduce((a, b) => typeStats[a] > typeStats[b] ? a : b);
    
    // Generate chart data
    const typeData = Object.entries(typeStats).map(([type, count]) => ({
      name: type.replace('-', ' ').toUpperCase(),
      value: count
    }));
    
    const zoneData = zones.map(zone => {
      const count = complaintsData.filter(c => c.zone === zone).length;
      return {
        name: zone.replace('-', ' ').toUpperCase(),
        complaints: count
      };
    });
    
    // Monthly trend data (last 6 months)
    const trendData = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const monthComplaints = complaintsData.filter(complaint => {
        const complaintDate = new Date(complaint.date);
        return complaintDate.getMonth() === date.getMonth() && complaintDate.getFullYear() === date.getFullYear();
      });
      trendData.push({
        month: date.toLocaleDateString('en', { month: 'short' }),
        complaints: monthComplaints.length
      });
    }
    
    // Status distribution
    const statusData = [
      { name: 'Resolved', value: complaintsData.filter(c => c.status === 'resolved').length, color: '#4CAF50' },
      { name: 'Pending', value: complaintsData.filter(c => c.status === 'pending').length, color: '#FF9800' },
      { name: 'In Progress', value: complaintsData.filter(c => c.status === 'in-progress').length, color: '#2196F3' }
    ];

    setAnalyticsData({
      avgResolutionTime: parseFloat(avgResolutionTime),
      resolutionRate: parseFloat(resolutionRate),
      topZone,
      mostCommonType: mostCommonType.replace('-', ' ').toUpperCase(),
      typeData,
      zoneData,
      trendData,
      statusData
    });
  };

  const chartConfig = {
    complaints: {
      label: "Complaints",
      color: "#2563eb",
    },
  };

  return (
    <div className="space-y-6">
      {/* Analytics Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {language === 'en' ? 'Avg Resolution Time' : 'सरासरी निराकरण वेळ'}
            </CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{analyticsData.avgResolutionTime} days</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {language === 'en' ? 'Resolution Rate' : 'निराकरण दर'}
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{analyticsData.resolutionRate}%</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {language === 'en' ? 'Top Performing Zone' : 'सर्वोत्तम कामगिरी झोन'}
            </CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{analyticsData.topZone}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {language === 'en' ? 'Most Common Type' : 'सर्वात सामान्य प्रकार'}
            </CardTitle>
            <PieChartIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{analyticsData.mostCommonType}</div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Zone-wise Complaints Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>{language === 'en' ? 'Zone-wise Complaints' : 'झोनवार तक्रारी'}</CardTitle>
          </CardHeader>
          <CardContent className="overflow-hidden">
            <ChartContainer config={chartConfig} className="h-64 md:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analyticsData.zoneData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="complaints" fill="#283593" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Complaint Types Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>{language === 'en' ? 'Complaint Types Distribution' : 'तक्रार प्रकार वितरण'}</CardTitle>
          </CardHeader>
          <CardContent className="overflow-hidden">
            <ChartContainer config={chartConfig} className="h-64 md:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={analyticsData.typeData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {analyticsData.typeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={`hsl(${index * 45}, 70%, 50%)`} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Monthly Trend Line Chart */}
        <Card>
          <CardHeader>
            <CardTitle>{language === 'en' ? 'Monthly Trend' : 'मासिक प्रवृत्ती'}</CardTitle>
          </CardHeader>
          <CardContent className="overflow-hidden">
            <ChartContainer config={chartConfig} className="h-64 md:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={analyticsData.trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="complaints" stroke="#283593" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Status Distribution Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>{language === 'en' ? 'Status Distribution' : 'स्थिती वितरण'}</CardTitle>
          </CardHeader>
          <CardContent className="overflow-hidden">
            <ChartContainer config={chartConfig} className="h-64 md:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={analyticsData.statusData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {analyticsData.statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AnalyticsPage;
