import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaGoogle } from 'react-icons/fa'; // Google icon for login
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase'; // Import your Firebase config

const PatientLanding = () => {
  // State for managing the consent buttons and error handling
  const [error, setError] = useState('');

  // Handle user logout
  const handleLogout = () => {
    signOut(auth)
      .then(() => {
        // On success, you can redirect to login page or show message
        console.log('Logged out');
      })
      .catch((error) => {
        setError('Failed to log out');
        console.error(error);
      });
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
        <div className="text-xl font-bold">MedeSuit</div>
        <nav>
          <ul className="flex space-x-6">
            <li><Link to="/dashboard" className="hover:underline">Dashboard</Link></li>
            <li><Link to="/records" className="hover:underline">Records</Link></li>
            <li><Link to="/insurance" className="hover:underline">Insurance</Link></li>
            <li><Link to="/settings" className="hover:underline">Settings</Link></li>
          </ul>
        </nav>
        <div className="flex items-center space-x-4">
          <span>John Doe</span>
          <img src="https://via.placeholder.com/40" alt="Profile" className="rounded-full" />
          <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
            Logout
          </button>
        </div>
      </header>

      <div className="flex flex-1">

        {/* Sidebar */}
        <div className="w-1/4 bg-white p-4 space-y-6 shadow-lg">
          <h2 className="text-xl font-semibold">Patient Menu</h2>
          <ul className="space-y-4">
            <li><Link to="/records" className="text-blue-600">My Records</Link></li>
            <li><Link to="/insurance" className="text-blue-600">Insurance</Link></li>
            <li><Link to="/claim-status" className="text-blue-600">Claim Status</Link></li>
            <li><Link to="/grant-access" className="text-blue-600">Grant Access</Link></li>
            <li><Link to="/health-trends" className="text-blue-600">Health Trends</Link></li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="w-3/4 p-8">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h1 className="text-2xl font-bold text-blue-600">Welcome, John Doe</h1>
            <p className="text-gray-600 mt-2">Here is your patient dashboard. Access your records, insurance claims, and grant access to healthcare professionals.</p>
          </div>

          {/* Personal Info & Health Status */}
          <div className="bg-white p-6 mt-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold text-blue-600">Personal Information</h2>
            <p>Name: John Doe</p>
            <p>Age: 32</p>
            <p>Gender: Male</p>
            <p>Email: john.doe@example.com</p>
          </div>

          {/* Medical History Timeline */}
          <div className="bg-white p-6 mt-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold text-blue-600">Medical History</h2>
            <ul className="space-y-4 mt-4">
              <li>2023-05-10: Blood Test - Normal</li>
              <li>2023-01-15: Surgery - Appendectomy</li>
              <li>2022-12-20: Diagnosis - Hypertension</li>
            </ul>
          </div>

          {/* Consent Management */}
          <div className="bg-white p-6 mt-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold text-blue-600">Consent Management</h2>
            <p className="mt-4">Doctors/Insurers with access:</p>
            <ul className="space-y-4 mt-4">
              <li>Dr. Smith - Cardiologist</li>
              <li>ABC Insurers</li>
            </ul>
            <button className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 mt-4">Grant Access</button>
            <button className="bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 mt-2">Revoke Access</button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white p-4 text-center">
        <p>© 2025 MedeSuit. All rights reserved.</p>
        <a href="#" className="text-blue-400 hover:underline">Privacy Policy</a> | <a href="#" className="text-blue-400 hover:underline">Terms of Service</a>
      </footer>
    </div>
  );
};

export default PatientLanding;
