import React, { useState } from 'react';
import { 
  UserPlus, 
  Shield, 
  FileSearch, 
  Users, 
  Stethoscope, 
  Building2, 
  Activity,
  LogOut,
  Bell,
  Search,
  Plus,
  Eye,
  CheckCircle
} from 'lucide-react';

const AdminDashboard = () => {
  const [notifications, setNotifications] = useState(3);
  const [searchQuery, setSearchQuery] = useState('');

  const stats = [
    { icon: Users, label: 'Registered Patients', value: '2,847', color: 'from-blue-500 to-blue-600' },
    { icon: Stethoscope, label: 'Verified Doctors', value: '156', color: 'from-green-500 to-green-600' },
    { icon: Building2, label: 'Insurance Partners', value: '23', color: 'from-purple-500 to-purple-600' },
    { icon: Activity, label: 'Active Claims', value: '489', color: 'from-orange-500 to-orange-600' }
  ];

  const actionCards = [
    {
      id: 'register',
      title: 'Register Patients',
      description: 'Add new patients to the system with automated email credentials and blockchain wallet creation',
      icon: UserPlus,
      color: 'from-blue-500 to-blue-600',
      features: ['Automated email notifications', 'Blockchain wallet creation', 'Secure credential generation'],
      action: 'Register New Patient'
    },
    {
      id: 'authorize',
      title: 'Authorize Healthcare Professionals',
      description: 'Verify and authorize doctors and insurance agents through wallet verification',
      icon: Shield,
      color: 'from-red-500 to-red-600',
      features: ['Wallet-based verification', 'Role-based permissions', 'Professional credentials check'],
      action: 'Manage Authorizations'
    },
    {
      id: 'audit',
      title: 'Audit Logs & Monitoring',
      description: 'Monitor all system activities with blockchain-based immutable audit trails',
      icon: FileSearch,
      color: 'from-amber-500 to-amber-600',
      features: ['On-chain logging', 'Real-time monitoring', 'Compliance tracking'],
      action: 'View Audit Logs'
    }
  ];

  const recentActivities = [
    { type: 'patient_registered', message: 'New patient John Doe registered', time: '5 minutes ago' },
    { type: 'doctor_verified', message: 'Dr. Sarah Wilson verified successfully', time: '12 minutes ago' },
    { type: 'claim_processed', message: 'Insurance claim #IC-2024-001 processed', time: '1 hour ago' },
    { type: 'audit_alert', message: 'Unusual access pattern detected', time: '2 hours ago' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">MedeSuit</h1>
                <p className="text-xs text-purple-200">Admin Dashboard</p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-lg mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search patients, doctors, claims..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-300 hover:text-white transition-colors">
                <Bell className="h-6 w-6" />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center">
                    {notifications}
                  </span>
                )}
              </button>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold">
                  A
                </div>
                <span className="text-white font-medium">Admin User</span>
                <button className="p-2 text-gray-300 hover:text-white transition-colors">
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Welcome back, Admin</h2>
          <p className="text-purple-200 text-lg">Empowering Healthcare with Transparency and Trust</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-200 text-sm font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg bg-gradient-to-r ${stat.color}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Action Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {actionCards.map((card) => (
            <div key={card.id} className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
              <div className="flex items-center mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${card.color} mr-4`}>
                  <card.icon className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{card.title}</h3>
                </div>
              </div>
              
              <p className="text-purple-200 mb-4">{card.description}</p>
              
              <div className="space-y-2 mb-6">
                {card.features.map((feature, index) => (
                  <div key={index} className="flex items-center text-sm text-purple-100">
                    <CheckCircle className="h-4 w-4 text-green-400 mr-2 flex-shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>
              
              <button className={`w-full py-3 px-4 bg-gradient-to-r ${card.color} text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 group-hover:scale-[1.02]`}>
                <Plus className="h-4 w-4 inline mr-2" />
                {card.action}
              </button>
            </div>
          ))}
        </div>

        {/* Recent Activities */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">Recent Activities</h3>
            <button className="text-purple-300 hover:text-white transition-colors">
              <Eye className="h-5 w-5 inline mr-1" />
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-white/10 last:border-b-0">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-4"></div>
                  <div>
                    <p className="text-white font-medium">{activity.message}</p>
                    <p className="text-purple-300 text-sm">{activity.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;