import React, { useEffect, useState } from 'react';
import { Complaint, ComplaintType, Category } from '../types';
import { getComplaints } from '../services/storageService';
import StatusBadge from './StatusBadge';
import { Search, Filter, Calendar } from 'lucide-react';

const ComplaintList: React.FC = () => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [filterType, setFilterType] = useState<string>('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    // In a real app, this would be an API call
    setComplaints(getComplaints());
  }, []);

  const filtered = complaints.filter(c => {
    const matchesType = filterType === 'All' || c.type === filterType;
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) || 
                          c.category.toLowerCase().includes(search.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Track Complaints</h2>
          <p className="text-gray-500 text-sm">Monitor the status of your submitted issues.</p>
        </div>
        
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select 
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-primary-500 outline-none"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="All">All Types</option>
            <option value={ComplaintType.COMPLAINT}>Complaints</option>
            <option value={ComplaintType.SUGGESTION}>Suggestions</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
            <p className="text-gray-500">No records found matching your criteria.</p>
          </div>
        ) : (
          filtered.map((complaint) => (
            <div key={complaint.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${complaint.type === ComplaintType.COMPLAINT ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>
                    {complaint.type}
                  </span>
                  <span className="text-xs text-gray-400 font-medium px-2 py-1 bg-gray-50 rounded">
                    {complaint.category}
                  </span>
                </div>
                <StatusBadge status={complaint.status} />
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{complaint.title}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{complaint.description}</p>
              
              <div className="flex items-center text-xs text-gray-400 border-t pt-3">
                <Calendar className="w-3 h-3 mr-1" />
                {new Date(complaint.createdAt).toLocaleDateString()} at {new Date(complaint.createdAt).toLocaleTimeString()}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ComplaintList;
