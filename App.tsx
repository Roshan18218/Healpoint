import React, { useState } from 'react';
import { UserRole } from './types';
import { PatientDashboard } from './components/PatientDashboard';
import { DoctorDashboard } from './components/DoctorDashboard';
import { Stethoscope, User } from 'lucide-react';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(UserRole.NONE);
  // For demo purposes, we hardcode the patient ID to match the dummy data in storageService
  const [currentPatientId] = useState('1'); 

  if (role === UserRole.PATIENT) {
    return <PatientDashboard currentPatientId={currentPatientId} onLogout={() => setRole(UserRole.NONE)} />;
  }

  if (role === UserRole.DOCTOR) {
    return <DoctorDashboard onLogout={() => setRole(UserRole.NONE)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-500 to-blue-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-4xl w-full text-center">
        <div className="mb-10">
           <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600 mb-2">
             Heal Point
           </h1>
           <p className="text-slate-500">Advanced Healthcare Management System</p>
        </div>

        <h2 className="text-xl font-semibold mb-8 text-slate-700">Please select your portal</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <button 
            onClick={() => setRole(UserRole.DOCTOR)}
            className="group relative p-8 rounded-xl border-2 border-slate-100 hover:border-blue-500 transition-all duration-300 hover:shadow-xl bg-slate-50 hover:bg-white text-left"
          >
            <div className="h-16 w-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Stethoscope size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Doctor Portal</h3>
            <p className="text-slate-500 text-sm">Manage patients, prescribe medication, and review reports.</p>
          </button>

          <button 
            onClick={() => setRole(UserRole.PATIENT)}
            className="group relative p-8 rounded-xl border-2 border-slate-100 hover:border-teal-500 transition-all duration-300 hover:shadow-xl bg-slate-50 hover:bg-white text-left"
          >
            <div className="h-16 w-16 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <User size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Patient Portal</h3>
            <p className="text-slate-500 text-sm">View your records, track health, and access emergency services.</p>
          </button>
        </div>
        
        <div className="mt-12 text-slate-400 text-xs">
          © 2025 Heal Point. All rights reserved. <br/>
          Secure • Reliable • Intelligent
        </div>
      </div>
    </div>
  );
};

export default App;
