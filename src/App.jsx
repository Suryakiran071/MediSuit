// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './Pages/Auth/Login'; 
import Signup from './Pages/Auth/Signup';
import PatientLanding from './Pages/PatientLanding/PatientLanding';
import AdminLanding from './Pages/AdminLanding/adminLanding';
import PatientRegistration from './Pages/PatientRegistration/PatientRegistration';



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/patientlanding" element={<PatientLanding />} />
        <Route path="/patient-registration" element={<PatientRegistration />} />
        <Route path="/admin-landing" element={<AdminLanding />} />

      </Routes>
    </Router>
  );
}

export default App;
