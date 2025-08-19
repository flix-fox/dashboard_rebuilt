
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FileText, Download, Calendar, TrendingUp } from 'lucide-react';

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

interface ReportsPageProps {
  complaintsData: Complaint[];
  filteredComplaints: Complaint[];
  language: string;
}

const ReportsPage: React.FC<ReportsPageProps> = ({ complaintsData, filteredComplaints, language }) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reportData, setReportData] = useState({
    thisMonth: { total: 0, resolved: 0, pending: 0, inProgress: 0 },
    lastMonth: { total: 0, resolved: 0, pending: 0, inProgress: 0 },
    zoneWise: [] as any[]
  });

  useEffect(() => {
    generateReportData();
  }, [complaintsData]);

  useEffect(() => {
    // Set default dates
    const today = new Date();
    const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, today.getDate());
    
    setStartDate(lastMonth.toISOString().split('T')[0]);
    setEndDate(today.toISOString().split('T')[0]);
  }, []);

  const generateReportData = () => {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();
    
    // This month's data
    const thisMonthComplaints = complaintsData.filter(complaint => {
      const complaintDate = new Date(complaint.date);
      return complaintDate.getMonth() === currentMonth && complaintDate.getFullYear() === currentYear;
    });
    
    // Last month's data
    const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;
    const lastMonthComplaints = complaintsData.filter(complaint => {
      const complaintDate = new Date(complaint.date);
      return complaintDate.getMonth() === lastMonth && complaintDate.getFullYear() === lastMonthYear;
    });

    // Zone-wise statistics
    const zones = ['zone-1', 'zone-2', 'zone-3', 'zone-4', 'zone-5', 'zone-6', 'zone-7', 'zone-8'];
    const zoneStats = zones.map(zone => {
      const zoneComplaints = complaintsData.filter(c => c.zone === zone);
      const resolved = zoneComplaints.filter(c => c.status === 'resolved').length;
      const pending = zoneComplaints.filter(c => c.status === 'pending').length;
      const inProgress = zoneComplaints.filter(c => c.status === 'in-progress').length;
      const resolutionRate = zoneComplaints.length > 0 ? ((resolved / zoneComplaints.length) * 100).toFixed(1) : '0.0';
      
      return {
        zone: zone.replace('-', ' ').toUpperCase(),
        total: zoneComplaints.length,
        resolved,
        pending,
        inProgress,
        resolutionRate: `${resolutionRate}%`
      };
    });

    setReportData({
      thisMonth: {
        total: thisMonthComplaints.length,
        resolved: thisMonthComplaints.filter(c => c.status === 'resolved').length,
        pending: thisMonthComplaints.filter(c => c.status === 'pending').length,
        inProgress: thisMonthComplaints.filter(c => c.status === 'in-progress').length
      },
      lastMonth: {
        total: lastMonthComplaints.length,
        resolved: lastMonthComplaints.filter(c => c.status === 'resolved').length,
        pending: lastMonthComplaints.filter(c => c.status === 'pending').length,
        inProgress: lastMonthComplaints.filter(c => c.status === 'in-progress').length
      },
      zoneWise: zoneStats
    });
  };

  const downloadReport = () => {
    // Simple CSV generation for demonstration
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Zone,Total,Resolved,Pending,In Progress,Resolution Rate\n"
      + reportData.zoneWise.map(row => 
          `${row.zone},${row.total},${row.resolved},${row.pending},${row.inProgress},${row.resolutionRate}`
        ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "complaints_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Report Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>{language === 'en' ? 'Complaints Report' : 'तक्रार अहवाल'}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1">
              <Label htmlFor="start-date">
                {language === 'en' ? 'Start Date' : 'सुरुवातीची तारीख'}
              </Label>
              <Input
                id="start-date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="flex-1">
              <Label htmlFor="end-date">
                {language === 'en' ? 'End Date' : 'अंतिम तारीख'}
              </Label>
              <Input
                id="end-date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
            <Button onClick={downloadReport} className="flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>{language === 'en' ? 'Download Report' : 'अहवाल डाउनलोड करा'}</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>{language === 'en' ? 'This Month' : 'या महिन्यात'}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span>{language === 'en' ? 'Total Complaints' : 'एकूण तक्रारी'}</span>
                <span className="font-bold text-blue-600">{reportData.thisMonth.total}</span>
              </div>
              <div className="flex justify-between">
                <span>{language === 'en' ? 'Resolved' : 'सोडवलेल्या'}</span>
                <span className="font-bold text-green-600">{reportData.thisMonth.resolved}</span>
              </div>
              <div className="flex justify-between">
                <span>{language === 'en' ? 'Pending' : 'प्रलंबित'}</span>
                <span className="font-bold text-orange-600">{reportData.thisMonth.pending}</span>
              </div>
              <div className="flex justify-between">
                <span>{language === 'en' ? 'In Progress' : 'प्रगतीत'}</span>
                <span className="font-bold text-blue-500">{reportData.thisMonth.inProgress}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>{language === 'en' ? 'Last Month' : 'गेल्या महिन्यात'}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span>{language === 'en' ? 'Total Complaints' : 'एकूण तक्रारी'}</span>
                <span className="font-bold text-blue-600">{reportData.lastMonth.total}</span>
              </div>
              <div className="flex justify-between">
                <span>{language === 'en' ? 'Resolved' : 'सोडवलेल्या'}</span>
                <span className="font-bold text-green-600">{reportData.lastMonth.resolved}</span>
              </div>
              <div className="flex justify-between">
                <span>{language === 'en' ? 'Pending' : 'प्रलंबित'}</span>
                <span className="font-bold text-orange-600">{reportData.lastMonth.pending}</span>
              </div>
              <div className="flex justify-between">
                <span>{language === 'en' ? 'In Progress' : 'प्रगतीत'}</span>
                <span className="font-bold text-blue-500">{reportData.lastMonth.inProgress}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Zone-wise Report Table */}
      <Card>
        <CardHeader>
          <CardTitle>{language === 'en' ? 'Zone-wise Performance Report' : 'झोनवार कामगिरी अहवाल'}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3 font-medium bg-gray-50">
                    {language === 'en' ? 'Zone' : 'झोन'}
                  </th>
                  <th className="text-left p-3 font-medium bg-gray-50">
                    {language === 'en' ? 'Total' : 'एकूण'}
                  </th>
                  <th className="text-left p-3 font-medium bg-gray-50">
                    {language === 'en' ? 'Resolved' : 'सोडवलेल्या'}
                  </th>
                  <th className="text-left p-3 font-medium bg-gray-50">
                    {language === 'en' ? 'Pending' : 'प्रलंबित'}
                  </th>
                  <th className="text-left p-3 font-medium bg-gray-50">
                    {language === 'en' ? 'In Progress' : 'प्रगतीत'}
                  </th>
                  <th className="text-left p-3 font-medium bg-gray-50">
                    {language === 'en' ? 'Resolution Rate' : 'निराकरण दर'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {reportData.zoneWise.map((zone, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-3 font-medium">{zone.zone}</td>
                    <td className="p-3">{zone.total}</td>
                    <td className="p-3 text-green-600">{zone.resolved}</td>
                    <td className="p-3 text-orange-600">{zone.pending}</td>
                    <td className="p-3 text-blue-600">{zone.inProgress}</td>
                    <td className="p-3 font-medium">{zone.resolutionRate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReportsPage;
