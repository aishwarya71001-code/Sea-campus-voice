import React, { useEffect, useState } from 'react';
import { Complaint, ComplaintStatus } from '../types';
import { getComplaints, updateComplaintStatus, deleteComplaint } from '../services/storageService';
import StatusBadge from './StatusBadge';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Brain, Trash2, CheckSquare, AlertTriangle } from 'lucide-react';

const COLORS = ['#FBBF24', '#3B82F6', '#10B981', '#EF4444']; // Pending, In Progress, Resolved, Rejected

const AdminDashboard: React.FC = () => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    setComplaints(getComplaints());
  }, [refreshKey]);

  const handleStatusUpdate = (id: string, newStatus: ComplaintStatus) => {
    updateComplaintStatus(id, newStatus);
    setRefreshKey(prev => prev + 1);
  };

  const handleDelete = (id: string) => {
    if(confirm('Are you sure you want to delete this record?')) {
      deleteComplaint(id);
      setRefreshKey(prev => prev + 1);
    }
  };

  // Stats for Charts
  const statusData = [
    { name: 'Pending', value: complaints.filter(c => c.status === ComplaintStatus.PENDING).length },
    { name: 'In Progress', value: complaints.filter(c => c.status === ComplaintStatus.IN_PROGRESS).length },
    { name: 'Resolved', value: complaints.filter(c => c.status === ComplaintStatus.RESOLVED).length },
    { name: 'Rejected', value: complaints.filter(c => c.status === ComplaintStatus.REJECTED).length },
  ];

  const categoryData = complaints.reduce((acc: any[], curr) => {
    const existing = acc.find(item => item.name === curr.category);
    if (existing) {
      existing.count += 1;
    } else {
      acc.push({ name: curr.category, count: 1 });
    }
    return acc;
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Admin Dashboard</h2>
        <p className="text-gray-500">Overview of campus issues and performance.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-sm font-medium text-gray-500 mb-4">Complaint Status Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-sm font-medium text-gray-500 mb-4">Issues by Department</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false}/>
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Management List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <h3 className="font-semibold text-gray-900">Recent Submissions</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {complaints.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No complaints found.</div>
          ) : (
            complaints.map((item) => (
              <div key={item.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">{item.id.slice(0, 6)}</span>
                      <StatusBadge status={item.status} />
                      {item.aiAnalysis && (
                        <span className={`flex items-center text-xs font-medium px-2 py-0.5 rounded-full ${
                          item.aiAnalysis.priorityScore >= 4 ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          <Brain className="w-3 h-3 mr-1" />
                          Priority: {item.aiAnalysis.priorityScore}/5
                        </span>
                      )}
                    </div>
                    <h4 className="text-lg font-medium text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                    
                    {item.aiAnalysis && (
                      <div className="mt-3 bg-indigo-50 p-3 rounded-lg border border-indigo-100">
                        <div className="flex items-center text-indigo-800 text-xs font-bold mb-1">
                          <Brain className="w-3 h-3 mr-1" />
                          AI Summary & Suggestion
                        </div>
                        <p className="text-xs text-indigo-700 mb-1"><strong>Summary:</strong> {item.aiAnalysis.summary}</p>
                        <p className="text-xs text-indigo-700"><strong>Action:</strong> {item.aiAnalysis.suggestedAction}</p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-row lg:flex-col gap-2 shrink-0">
                    <select 
                      className="text-sm border-gray-300 rounded-md shadow-sm focus:border-primary-500 focus:ring-primary-500 border p-2 bg-white"
                      value={item.status}
                      onChange={(e) => handleStatusUpdate(item.id, e.target.value as ComplaintStatus)}
                    >
                      {Object.values(ComplaintStatus).map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <button 
                      onClick={() => handleDelete(item.id)}
                      className="flex items-center justify-center p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
