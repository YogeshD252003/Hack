"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Home,
  Briefcase,
  User,
  MapPin,
  Search,
  Mic,
  Volume2,
  Shield,
  AlertTriangle,
  Wifi,
  WifiOff,
  Sun,
  Cloud,
  CloudRain,
  Navigation,
  DollarSign,
  CheckCircle,
  Clock,
  Settings,
  LogOut,
  Camera,
  Edit2,
  Award,
  TrendingUp,
  Filter,
  X,
  ChevronRight,
  Bell,
  Phone,
  Mail,
  Calendar,
  Star,
  Globe,
  HelpCircle,
  BookOpen,
  Moon,
  Eye,
  EyeOff
} from "lucide-react";

type Tab = "home" | "jobs" | "heatmap" | "profile";
type EmergencyType = "weather" | "safety" | "health" | null;

interface Job {
  id: number;
  employer: string;
  skill: string;
  wage: number;
  demandLevel: number;
  location: string;
  distance?: number;
  verified: boolean;
  postedTime: string;
  slots: number;
}

interface SafetyPreferences {
  noNight: boolean;
  localOnly: boolean;
  verifiedOnly: boolean;
  femaleFriendly: boolean;
  transportProvided: boolean;
}

interface UserProfile {
  name: string;
  age: string;
  gender: string;
  phone: string;
  alternatePhone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  skills: string[];
  experience: string;
  education: string;
  emergencyContact: string;
  emergencyRelation: string;
  languages: string[];
  profileImage: string;
  idProof: string;
  bankAccount: string;
  ifscCode: string;
  upiId: string;
}

interface Earnings {
  total: number;
  jobs: number;
  avg: number;
  weekly: number[];
  pending: number;
}

export default function JobSeekerDashboard() {
  // State Management
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("Thiruvallur");
  const [manualLocation, setManualLocation] = useState("");
  const [isOnline, setIsOnline] = useState(true);
  const [emergency, setEmergency] = useState<EmergencyType>(null);
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [lowLiteracyMode, setLowLiteracyMode] = useState(false);
  const [voiceInput, setVoiceInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [notifications, setNotifications] = useState(3);
  const [darkMode, setDarkMode] = useState(false);
  const [showProfilePreview, setShowProfilePreview] = useState(false);
  const [profileCompletion, setProfileCompletion] = useState(45);

  // Safety Preferences
  const [safetyPrefs, setSafetyPrefs] = useState<SafetyPreferences>({
    noNight: false,
    localOnly: false,
    verifiedOnly: false,
    femaleFriendly: false,
    transportProvided: false,
  });

  // User Profile State
  const [profile, setProfile] = useState<UserProfile>({
    name: "",
    age: "",
    gender: "",
    phone: "",
    alternatePhone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    skills: [],
    experience: "",
    education: "",
    emergencyContact: "",
    emergencyRelation: "",
    languages: [],
    profileImage: "",
    idProof: "",
    bankAccount: "",
    ifscCode: "",
    upiId: "",
  });

  // Jobs Data
  const jobs: Job[] = [
    { 
      id: 1, 
      employer: "Green Farm", 
      skill: "Farm Work", 
      wage: 650, 
      demandLevel: 9,
      location: "Thiruvallur",
      distance: 5,
      verified: true,
      postedTime: "2 hours ago",
      slots: 3
    },
    { 
      id: 2, 
      employer: "Village Builder", 
      skill: "Construction", 
      wage: 550, 
      demandLevel: 6,
      location: "Thiruvallur",
      distance: 8,
      verified: true,
      postedTime: "1 day ago",
      slots: 5
    },
    { 
      id: 3, 
      employer: "Organic Fields", 
      skill: "Farm Work", 
      wage: 700, 
      demandLevel: 8,
      location: "Chennai",
      distance: 12,
      verified: false,
      postedTime: "5 hours ago",
      slots: 2
    },
    { 
      id: 4, 
      employer: "Urban Developers", 
      skill: "Construction", 
      wage: 600, 
      demandLevel: 3,
      location: "Thiruvallur",
      distance: 3,
      verified: true,
      postedTime: "3 hours ago",
      slots: 8
    },
  ];

  // Earnings Data
  const earnings: Earnings = {
    total: 12500,
    jobs: 8,
    avg: 1562,
    weekly: [1800, 2100, 1900, 2300, 2000, 2200, 12500],
    pending: 3200,
  };

  // Network Detection
  useEffect(() => {
    setIsOnline(navigator.onLine);
    const online = () => setIsOnline(true);
    const offline = () => setIsOnline(false);
    window.addEventListener("online", online);
    window.addEventListener("offline", offline);
    return () => {
      window.removeEventListener("online", online);
      window.removeEventListener("offline", offline);
    };
  }, []);

  // GPS Location
  const handleUseGPS = () => {
    setIsLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation(
            `Lat ${pos.coords.latitude.toFixed(2)}, Lng ${pos.coords.longitude.toFixed(2)}`
          );
          setIsLoading(false);
        },
        (error) => {
          console.error("GPS Error:", error);
          setIsLoading(false);
          alert("Unable to get location. Please enter manually.");
        }
      );
    }
  };

  // Voice Input
  const startVoiceInput = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setIsListening(true);
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.lang = 'en-US';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setVoiceInput(transcript);
        setSearchTerm(transcript);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
        alert("Voice input failed. Please try again.");
      };

      recognition.start();
    } else {
      alert("Voice input is not supported in your browser.");
    }
  };

  // Filtered Jobs
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch = searchTerm === "" || 
        job.employer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.skill.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesSafety = !safetyPrefs.verifiedOnly || job.verified;
      const matchesDistance = !safetyPrefs.localOnly || (job.distance && job.distance <= 10);
      
      return matchesSearch && matchesSafety && matchesDistance;
    });
  }, [jobs, searchTerm, safetyPrefs]);

  // Heatmap Color Logic
  const getHeatGradient = (level: number) => {
    if (level >= 8) return "from-red-600 to-orange-500";
    if (level >= 5) return "from-orange-500 to-yellow-500";
    return "from-green-500 to-emerald-500";
  };

  // Weather Icon
  const getWeatherIcon = () => {
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 18) return <Sun className="h-5 w-5 text-yellow-500" />;
    return <Moon className="h-5 w-5 text-gray-500" />;
  };

  // Profile Completion Calculator
  const calculateProfileCompletion = () => {
    const fields = Object.values(profile).filter(value => 
      typeof value === 'string' ? value !== '' : 
      Array.isArray(value) ? value.length > 0 : true
    ).length;
    const totalFields = Object.keys(profile).length;
    return Math.round((fields / totalFields) * 100);
  };

  useEffect(() => {
    setProfileCompletion(calculateProfileCompletion());
  }, [profile]);

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-green-50 to-green-100'}`}>
      
      {/* Emergency Modal */}
      {showEmergencyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-red-600">Emergency Services</h3>
              <button onClick={() => setShowEmergencyModal(false)}>
                <X className="h-6 w-6 text-gray-500" />
              </button>
            </div>
            <div className="space-y-4">
              <button className="w-full bg-red-600 text-white p-4 rounded-xl text-lg font-semibold hover:bg-red-700 transition flex items-center justify-center space-x-2">
                <AlertTriangle className="h-5 w-5" />
                <span>Call Emergency (108)</span>
              </button>
              <button className="w-full bg-yellow-600 text-white p-4 rounded-xl text-lg font-semibold hover:bg-yellow-700 transition">
                Report Safety Issue
              </button>
              <button className="w-full bg-blue-600 text-white p-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition">
                Contact Helpline
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className={`sticky top-0 z-10 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <Award className={`h-8 w-8 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
              <h1 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-green-800'}`}>
                Rural Employment Finder
              </h1>
            </div>

            <div className="flex items-center space-x-3">
              {/* Network Status */}
              <div className={`p-2 rounded-full ${
                isOnline ? 'bg-green-100' : 'bg-yellow-100'
              }`}>
                {isOnline ? (
                  <Wifi className="h-5 w-5 text-green-600" />
                ) : (
                  <WifiOff className="h-5 w-5 text-yellow-600" />
                )}
              </div>

              {/* Notifications */}
              <button className="relative p-2">
                <Bell className={`h-5 w-5 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`} />
                {notifications > 0 && (
                  <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                    {notifications}
                  </span>
                )}
              </button>

              {/* Dark Mode Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full bg-gray-200"
              >
                {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Low Literacy Mode Toggle */}
          <div className="mt-2 flex items-center justify-between">
            <button
              onClick={() => setLowLiteracyMode(!lowLiteracyMode)}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-sm ${
                lowLiteracyMode 
                  ? 'bg-purple-600 text-white' 
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              <span>Low Literacy Mode</span>
            </button>

            {lowLiteracyMode && (
              <button
                onClick={startVoiceInput}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-full"
              >
                <Mic className={`h-4 w-4 ${isListening ? 'animate-pulse' : ''}`} />
                <span>{isListening ? 'Listening...' : 'Voice Search'}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-4 pb-24">
        
        {/* Emergency Banner */}
        {emergency && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg mb-4 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5" />
              <span>⚠️ {emergency === 'weather' ? 'Heavy Rain Warning' : 'Safety Alert'}</span>
            </div>
            <button
              onClick={() => setShowEmergencyModal(true)}
              className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-700"
            >
              Get Help
            </button>
          </div>
        )}

        {/* Search Bar (visible on jobs tab) */}
        {activeTab === "jobs" && (
          <div className="mb-4 space-y-2">
            <div className="flex space-x-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder={lowLiteracyMode ? "Tap mic or type job name..." : "Search jobs, skills, or location..."}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full pl-10 pr-12 p-3 border rounded-xl ${
                    darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white'
                  }`}
                />
                {lowLiteracyMode && (
                  <button
                    onClick={startVoiceInput}
                    className="absolute right-3 top-3"
                  >
                    <Mic className={`h-5 w-5 ${isListening ? 'text-red-500 animate-pulse' : 'text-gray-400'}`} />
                  </button>
                )}
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`p-3 rounded-xl border ${
                  darkMode ? 'border-gray-700' : ''
                }`}
              >
                <Filter className="h-5 w-5 text-gray-600" />
              </button>
            </div>

            {/* Filters */}
            {showFilters && (
              <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                <h3 className="font-semibold mb-3">Filters</h3>
                <div className="space-y-2">
                  {Object.entries(safetyPrefs).map(([key, value]) => (
                    <label key={key} className="flex items-center space-x-2 text-sm">
                      <input
                        type="checkbox"
                        checked={value}
                        onChange={() => setSafetyPrefs(prev => ({ ...prev, [key]: !value }))}
                        className="rounded"
                      />
                      <span>{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tabs */}
        <div className="flex justify-around mb-6">
          {[
            { id: "home", icon: Home, label: "Home" },
            { id: "jobs", icon: Briefcase, label: "Jobs" },
            { id: "heatmap", icon: TrendingUp, label: "Demand" },
            { id: "profile", icon: User, label: "Profile" },
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as Tab)}
              className={`flex flex-col items-center px-4 py-2 rounded-xl transition ${
                activeTab === id
                  ? darkMode
                    ? 'bg-green-600 text-white'
                    : 'bg-green-600 text-white shadow-md'
                  : darkMode
                  ? 'text-gray-400'
                  : 'text-gray-600'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-xs mt-1">{label}</span>
            </button>
          ))}
        </div>

        {/* HOME TAB */}
        {activeTab === "home" && (
          <div className="space-y-6">
            {/* Welcome Card */}
            <div className={`p-6 rounded-2xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold">Welcome back,</h2>
                  <p className="text-gray-600">{profile.name || "Job Seeker"}!</p>
                </div>
                {getWeatherIcon()}
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <MapPin className="h-4 w-4" />
                <span>{location}</span>
              </div>
            </div>

            {/* Earnings Dashboard */}
            <div>
              <h3 className="text-lg font-bold mb-3">Earnings Overview</h3>
              <div className="grid grid-cols-3 gap-3">
                <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow`}>
                  <DollarSign className="h-5 w-5 text-green-600 mb-2" />
                  <p className="text-xs text-gray-500">Total</p>
                  <p className="text-lg font-bold">₹{earnings.total}</p>
                </div>
                <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow`}>
                  <CheckCircle className="h-5 w-5 text-blue-600 mb-2" />
                  <p className="text-xs text-gray-500">Jobs</p>
                  <p className="text-lg font-bold">{earnings.jobs}</p>
                </div>
                <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow`}>
                  <TrendingUp className="h-5 w-5 text-purple-600 mb-2" />
                  <p className="text-xs text-gray-500">Avg.</p>
                  <p className="text-lg font-bold">₹{earnings.avg}</p>
                </div>
              </div>

              {/* Pending Earnings */}
              <div className={`mt-3 p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-yellow-50'} border border-yellow-200`}>
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Pending Payment</span>
                  <span className="text-yellow-600 font-bold">₹{earnings.pending}</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h3 className="text-lg font-bold mb-3">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setActiveTab("jobs")}
                  className="p-4 bg-green-600 text-white rounded-xl hover:bg-green-700 transition"
                >
                  Find Jobs
                </button>
                <button
                  onClick={() => setShowEmergencyModal(true)}
                  className="p-4 bg-red-600 text-white rounded-xl hover:bg-red-700 transition"
                >
                  Emergency
                </button>
              </div>
            </div>
          </div>
        )}

        {/* JOBS TAB */}
        {activeTab === "jobs" && (
          <div className="space-y-4">
            {filteredJobs.length === 0 ? (
              <div className={`p-8 text-center rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <Search className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">No jobs found matching your criteria</p>
              </div>
            ) : (
              filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className={`p-5 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md hover:shadow-lg transition cursor-pointer`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-lg">{job.employer}</h3>
                      <p className="text-sm text-gray-600">{job.skill}</p>
                    </div>
                    {job.verified && (
                      <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full flex items-center">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Verified
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-3 text-sm">
                    <div className="flex items-center text-gray-600">
                      <DollarSign className="h-4 w-4 mr-1 text-green-600" />
                      ₹{job.wage}/day
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="h-4 w-4 mr-1 text-red-600" />
                      {job.distance}km away
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="h-4 w-4 mr-1 text-orange-600" />
                      {job.postedTime}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <User className="h-4 w-4 mr-1 text-purple-600" />
                      {job.slots} slots
                    </div>
                  </div>

                  <div className="mt-4 flex space-x-2">
                    <button className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition">
                      Apply Now
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                      Details
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* HEATMAP TAB */}
        {activeTab === "heatmap" && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold">Job Demand Heat Map</h2>

            {/* Heat Map Grid */}
            <div className="grid grid-cols-2 gap-4">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${getHeatGradient(
                    job.demandLevel
                  )} p-4 text-white shadow-lg transform transition hover:scale-105`}
                >
                  <div className="relative z-10">
                    <h3 className="font-semibold text-lg">{job.employer}</h3>
                    <p className="text-sm opacity-90 mt-1">{job.skill}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-2xl font-bold">{job.demandLevel}</span>
                      <span className="text-sm opacity-90">/10</span>
                    </div>
                    <div className="mt-2 text-sm opacity-90">
                      ₹{job.wage}/day
                    </div>
                  </div>
                  {/* Background Pattern */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white opacity-10 rounded-full -mr-8 -mt-8"></div>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <h3 className="font-semibold mb-3">Demand Levels</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 rounded bg-gradient-to-r from-red-600 to-orange-500"></div>
                  <span>High Demand (8-10) - Immediate hiring</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 rounded bg-gradient-to-r from-orange-500 to-yellow-500"></div>
                  <span>Medium Demand (5-7) - Good opportunities</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 rounded bg-gradient-to-r from-green-500 to-emerald-500"></div>
                  <span>Low Demand (1-4) - Limited openings</span>
                </div>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-blue-50 p-4 rounded-xl">
              <h3 className="font-semibold text-blue-800 mb-2">💡 Pro Tip</h3>
              <p className="text-sm text-blue-700">
                Focus on high-demand areas (red zones) for better opportunities and wages!
              </p>
            </div>
          </div>
        )}

        {/* PROFILE TAB */}
        {activeTab === "profile" && (
          <div className="space-y-6 pb-10">
            {/* Profile Completion Bar */}
            <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold">Profile Completion</span>
                <span className="text-green-600 font-bold">{profileCompletion}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-green-600 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${profileCompletion}%` }}
                ></div>
              </div>
            </div>

            {/* Basic Information - Required Section */}
            <div className={`p-5 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold flex items-center">
                  <User className="h-5 w-5 mr-2 text-green-600" />
                  Basic Information
                  {profileCompletion < 100 && (
                    <span className="ml-2 text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                      Required
                    </span>
                  )}
                </h3>
                <button className="text-green-600 hover:text-green-700">
                  <Edit2 className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-4">
                {/* Profile Photo */}
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden">
                      {profile.profileImage ? (
                        <img src={profile.profileImage} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        <User className="h-10 w-10 text-gray-500" />
                      )}
                    </div>
                    <button className="absolute bottom-0 right-0 bg-green-600 text-white p-1.5 rounded-full hover:bg-green-700">
                      <Camera className="h-4 w-4" />
                    </button>
                  </div>
                  <div>
                    <p className="font-semibold">{profile.name || "Add Your Name"}</p>
                    <p className="text-sm text-gray-600">{profile.phone || "Add Phone Number"}</p>
                  </div>
                </div>

                {/* Required Fields Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Full Name *</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      placeholder="Enter your full name"
                      className={`w-full p-2.5 border rounded-lg ${
                        darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Age *</label>
                    <input
                      type="number"
                      value={profile.age}
                      onChange={(e) => setProfile({ ...profile, age: e.target.value })}
                      placeholder="Enter your age"
                      className={`w-full p-2.5 border rounded-lg ${
                        darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Gender *</label>
                    <select
                      value={profile.gender}
                      onChange={(e) => setProfile({ ...profile, gender: e.target.value })}
                      className={`w-full p-2.5 border rounded-lg ${
                        darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Phone Number *</label>
                    <div className="flex">
                      <span className="inline-flex items-center px-3 border border-r-0 rounded-l-lg bg-gray-50 text-gray-500">
                        +91
                      </span>
                      <input
                        type="tel"
                        value={profile.phone}
                        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                        placeholder="9876543210"
                        className={`w-full p-2.5 border rounded-r-lg ${
                          darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      placeholder="your@email.com"
                      className={`w-full p-2.5 border rounded-lg ${
                        darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Alternate Phone</label>
                    <input
                      type="tel"
                      value={profile.alternatePhone}
                      onChange={(e) => setProfile({ ...profile, alternatePhone: e.target.value })}
                      placeholder="Optional"
                      className={`w-full p-2.5 border rounded-lg ${
                        darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Address Section */}
            <div className={`p-5 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
              <h3 className="text-lg font-bold flex items-center mb-4">
                <MapPin className="h-5 w-5 mr-2 text-green-600" />
                Address Details
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-1">Address</label>
                  <input
                    type="text"
                    value={profile.address}
                    onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                    placeholder="Street address"
                    className={`w-full p-2.5 border rounded-lg ${
                      darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">City</label>
                  <input
                    type="text"
                    value={profile.city}
                    onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                    placeholder="City"
                    className={`w-full p-2.5 border rounded-lg ${
                      darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">State</label>
                  <input
                    type="text"
                    value={profile.state}
                    onChange={(e) => setProfile({ ...profile, state: e.target.value })}
                    placeholder="State"
                    className={`w-full p-2.5 border rounded-lg ${
                      darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Pincode</label>
                  <input
                    type="text"
                    value={profile.pincode}
                    onChange={(e) => setProfile({ ...profile, pincode: e.target.value })}
                    placeholder="Pincode"
                    className={`w-full p-2.5 border rounded-lg ${
                      darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
                    }`}
                  />
                </div>

                <div>
                  <button
                    onClick={handleUseGPS}
                    className="w-full bg-green-600 text-white p-2.5 rounded-lg hover:bg-green-700 transition flex items-center justify-center space-x-2"
                  >
                    <Navigation className="h-4 w-4" />
                    <span>Use GPS</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Skills & Experience */}
            <div className={`p-5 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
              <h3 className="text-lg font-bold flex items-center mb-4">
                <Award className="h-5 w-5 mr-2 text-green-600" />
                Skills & Experience
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Skills (Select multiple)</label>
                  <div className="flex flex-wrap gap-2">
                    {["Farm Work", "Construction", "Plumbing", "Electrical", "Carpentry", "Driving"].map((skill) => (
                      <button
                        key={skill}
                        onClick={() => {
                          const newSkills = profile.skills.includes(skill)
                            ? profile.skills.filter(s => s !== skill)
                            : [...profile.skills, skill];
                          setProfile({ ...profile, skills: newSkills });
                        }}
                        className={`px-3 py-1.5 rounded-full text-sm transition ${
                          profile.skills.includes(skill)
                            ? 'bg-green-600 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Years of Experience</label>
                  <input
                    type="number"
                    value={profile.experience}
                    onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
                    placeholder="e.g., 5"
                    className={`w-full p-2.5 border rounded-lg ${
                      darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Education</label>
                  <select
                    value={profile.education}
                    onChange={(e) => setProfile({ ...profile, education: e.target.value })}
                    className={`w-full p-2.5 border rounded-lg ${
                      darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select Education</option>
                    <option value="no-formal">No Formal Education</option>
                    <option value="primary">Primary School</option>
                    <option value="secondary">Secondary School</option>
                    <option value="higher-secondary">Higher Secondary</option>
                    <option value="graduate">Graduate</option>
                    <option value="diploma">Diploma</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Languages Known */}
            <div className={`p-5 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
              <h3 className="text-lg font-bold flex items-center mb-4">
                <Globe className="h-5 w-5 mr-2 text-green-600" />
                Languages Known
              </h3>

              <div className="flex flex-wrap gap-2">
                {["Tamil", "English", "Hindi", "Telugu", "Malayalam"].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      const newLanguages = profile.languages.includes(lang)
                        ? profile.languages.filter(l => l !== lang)
                        : [...profile.languages, lang];
                      setProfile({ ...profile, languages: newLanguages });
                    }}
                    className={`px-3 py-1.5 rounded-full text-sm transition ${
                      profile.languages.includes(lang)
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            {/* Emergency Contact */}
            <div className={`p-5 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
              <h3 className="text-lg font-bold flex items-center mb-4">
                <Phone className="h-5 w-5 mr-2 text-red-600" />
                Emergency Contact
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Contact Name</label>
                  <input
                    type="text"
                    value={profile.emergencyContact}
                    onChange={(e) => setProfile({ ...profile, emergencyContact: e.target.value })}
                    placeholder="Emergency contact name"
                    className={`w-full p-2.5 border rounded-lg ${
                      darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Relationship</label>
                  <input
                    type="text"
                    value={profile.emergencyRelation}
                    onChange={(e) => setProfile({ ...profile, emergencyRelation: e.target.value })}
                    placeholder="e.g., Spouse, Parent"
                    className={`w-full p-2.5 border rounded-lg ${
                      darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Bank Details */}
            <div className={`p-5 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
              <h3 className="text-lg font-bold flex items-center mb-4">
                <DollarSign className="h-5 w-5 mr-2 text-green-600" />
                Payment Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Bank Account Number</label>
                  <input
                    type="text"
                    value={profile.bankAccount}
                    onChange={(e) => setProfile({ ...profile, bankAccount: e.target.value })}
                    placeholder="Account number"
                    className={`w-full p-2.5 border rounded-lg ${
                      darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">IFSC Code</label>
                  <input
                    type="text"
                    value={profile.ifscCode}
                    onChange={(e) => setProfile({ ...profile, ifscCode: e.target.value })}
                    placeholder="IFSC code"
                    className={`w-full p-2.5 border rounded-lg ${
                      darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">UPI ID</label>
                  <input
                    type="text"
                    value={profile.upiId}
                    onChange={(e) => setProfile({ ...profile, upiId: e.target.value })}
                    placeholder="example@upi"
                    className={`w-full p-2.5 border rounded-lg ${
                      darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Safety Preferences */}
            <div className={`p-5 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
              <h3 className="text-lg font-bold flex items-center mb-4">
                <Shield className="h-5 w-5 mr-2 text-green-600" />
                Safety Preferences
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {Object.entries(safetyPrefs).map(([key, value]) => (
                  <label key={key} className="flex items-center space-x-2 text-sm">
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={() => setSafetyPrefs(prev => ({ ...prev, [key]: !value }))}
                      className="rounded"
                    />
                    <span className="capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Save Button */}
            <button className="w-full bg-green-600 text-white py-3 rounded-xl text-lg font-semibold hover:bg-green-700 transition">
              Save Profile
            </button>
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className={`fixed bottom-0 left-0 right-0 ${darkMode ? 'bg-gray-800' : 'bg-white'} border-t shadow-lg py-2 px-4`}>
        <div className="max-w-7xl mx-auto flex justify-around">
          {[
            { id: "home", icon: Home, label: "Home" },
            { id: "jobs", icon: Briefcase, label: "Jobs" },
            { id: "heatmap", icon: TrendingUp, label: "Demand" },
            { id: "profile", icon: User, label: "Profile" },
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as Tab)}
              className={`flex flex-col items-center ${
                activeTab === id 
                  ? 'text-green-600' 
                  : darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              <Icon className="h-6 w-6" />
              <span className="text-xs mt-1">{label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

// Add TypeScript declarations for Web Speech API
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}