import React, { useState } from 'react';
import { Category, ComplaintType, Complaint, ComplaintStatus } from '../types';
import { analyzeComplaintContent, suggestCategory } from '../services/geminiService';
import { addComplaint } from '../services/storageService';
import { Sparkles, Loader2, Send } from 'lucide-react';

interface ComplaintFormProps {
  onSuccess: () => void;
}

const ComplaintForm: React.FC<ComplaintFormProps> = ({ onSuccess }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>(Category.ACADEMICS);
  const [type, setType] = useState<ComplaintType>(ComplaintType.COMPLAINT);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAnalyzingCat, setIsAnalyzingCat] = useState(false);

  const handleAutoCategorize = async () => {
    if (!description || description.length < 10) return;
    setIsAnalyzingCat(true);
    const suggested = await suggestCategory(description);
    if (suggested) {
      setCategory(suggested);
    }
    setIsAnalyzingCat(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // AI Analysis before submission
    const aiAnalysis = await analyzeComplaintContent(title, description, type);

    const newComplaint: Complaint = {
      id: crypto.randomUUID(),
      title,
      description,
      category,
      type,
      status: ComplaintStatus.PENDING,
      createdAt: Date.now(),
      aiAnalysis: aiAnalysis || undefined
    };

    addComplaint(newComplaint);
    setIsSubmitting(false);
    onSuccess();
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Submit a Report</h2>
        <p className="text-gray-500 mt-1">Help us improve the campus experience.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Type Selection */}
        <div className="flex space-x-4">
          <label className={`flex-1 cursor-pointer border rounded-lg p-4 text-center transition-all ${type === ComplaintType.COMPLAINT ? 'border-primary-500 bg-primary-50 text-primary-700 ring-1 ring-primary-500' : 'border-gray-200 hover:border-gray-300'}`}>
            <input 
              type="radio" 
              name="type" 
              className="hidden" 
              checked={type === ComplaintType.COMPLAINT} 
              onChange={() => setType(ComplaintType.COMPLAINT)} 
            />
            <span className="font-semibold">Complaint</span>
          </label>
          <label className={`flex-1 cursor-pointer border rounded-lg p-4 text-center transition-all ${type === ComplaintType.SUGGESTION ? 'border-primary-500 bg-primary-50 text-primary-700 ring-1 ring-primary-500' : 'border-gray-200 hover:border-gray-300'}`}>
            <input 
              type="radio" 
              name="type" 
              className="hidden" 
              checked={type === ComplaintType.SUGGESTION} 
              onChange={() => setType(ComplaintType.SUGGESTION)} 
            />
            <span className="font-semibold">Suggestion</span>
          </label>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input
            required
            type="text"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-shadow"
            placeholder="E.g., Broken fan in Room 101"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <div className="relative">
            <textarea
              required
              rows={5}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-shadow"
              placeholder="Describe the issue in detail..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            {description.length > 10 && (
              <button
                type="button"
                onClick={handleAutoCategorize}
                disabled={isAnalyzingCat}
                className="absolute bottom-3 right-3 text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-md border border-indigo-100 hover:bg-indigo-100 flex items-center transition-colors"
              >
                {isAnalyzingCat ? <Loader2 className="w-3 h-3 animate-spin mr-1" /> : <Sparkles className="w-3 h-3 mr-1" />}
                Auto-Suggest Category
              </button>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-white"
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
          >
            {Object.values(Category).map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
              Processing AI Analysis...
            </>
          ) : (
            <>
              <Send className="w-5 h-5 mr-2" />
              Submit Report
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default ComplaintForm;
