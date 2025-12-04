import React, { useState } from 'react';
import Header from './components/Header';
import ComplaintForm from './components/ComplaintForm';
import ComplaintList from './components/ComplaintList';
import AdminDashboard from './components/AdminDashboard';
import { ViewState } from './types';
import { ShieldCheck, Zap, Users } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('landing');

  const renderView = () => {
    switch (currentView) {
      case 'submit':
        return (
          <ComplaintForm onSuccess={() => setCurrentView('track')} />
        );
      case 'track':
        return <ComplaintList />;
      case 'admin':
        return <AdminDashboard />;
      case 'landing':
      default:
        return (
          <div className="text-center space-y-12">
            <div className="space-y-4 pt-10">
              <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight">
                Make Your Campus <span className="text-primary-600">Better</span>
              </h1>
              <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-500">
                A transparent, AI-powered platform for students to voice concerns and for administration to resolve them faster.
              </p>
              <div className="flex justify-center gap-4 pt-4">
                <button 
                  onClick={() => setCurrentView('submit')}
                  className="px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg shadow-lg hover:bg-primary-700 hover:-translate-y-0.5 transition-all"
                >
                  Submit a Complaint
                </button>
                <button 
                  onClick={() => setCurrentView('track')}
                  className="px-8 py-3 bg-white text-primary-700 border border-primary-200 font-semibold rounded-lg shadow-sm hover:bg-gray-50 transition-all"
                >
                  Track Status
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 text-left max-w-5xl mx-auto px-4">
              <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 text-blue-600">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Fast Resolution</h3>
                <p className="text-gray-500">Direct line to the right department means issues get fixed quicker than ever.</p>
              </div>
              <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 text-purple-600">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Anonymous & Secure</h3>
                <p className="text-gray-500">Your privacy matters. Submit concerns without fear of judgment.</p>
              </div>
              <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4 text-emerald-600">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Community Driven</h3>
                <p className="text-gray-500">Vote on suggestions and see what improvements are coming to campus.</p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header currentView={currentView} onNavigate={setCurrentView} />
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderView()}
      </main>
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-400 text-sm">
            © {new Date().getFullYear()} SEA CampusVoice. Powered by Gemini AI.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;