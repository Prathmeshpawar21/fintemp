/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

import React, { useState, useRef } from 'react';
import { 
  User, Camera, Edit3, Save, X, Mail, Phone, MapPin, Calendar,
  Briefcase, DollarSign, Building, Award, TrendingUp, Target, Clock
} from 'lucide-react';

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  occupation: string;
  company: string;
  address: string;
  city: string;
  pincode: string;
  monthlyIncome: number;
  profilePicture: string;
  bio: string;
  joinDate: string;
}

const Profile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    firstName: 'Prathamesh',
    lastName: 'Pawar',
    email: 'prathmeshpawar212002@gmail.com',
    phone: '+91 8698844006',
    dateOfBirth: '2025-01-21',
    occupation: 'Full Stack Gen-AI Engineer',
    company: 'Omnineura AI Technology',
    address: '123, MG Road',
    city: 'Maharashtra',
    pincode: '560001',
    monthlyIncome: 130000,
    profilePicture: '',
    bio: 'Passionate about technology and personal finance. Always looking for ways to optimize my savings and investments.',
    joinDate: '2025-04-01'
  });

  const handleProfileUpdate = () => {
    // API call to update profile
    setIsEditing(false);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUserProfile(prev => ({
          ...prev,
          profilePicture: e.target?.result as string
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const profileStats = [
    { label: 'Days Active', value: Math.floor((new Date().getTime() - new Date(userProfile.joinDate).getTime()) / (1000 * 60 * 60 * 24)), icon: Clock, color: 'text-blue-600 bg-blue-50' },
    { label: 'Goals Achieved', value: 3, icon: Target, color: 'text-green-600 bg-green-50' },
    { label: 'Savings Rate', value: '38.5%', icon: TrendingUp, color: 'text-purple-600 bg-purple-50' },
    { label: 'Financial Score', value: 85, icon: Award, color: 'text-orange-600 bg-orange-50' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">My Profile</h1>
          <p className="text-gray-600 mt-1">Manage your personal information and preferences</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-colors ${
            isEditing 
              ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {isEditing ? <X className="h-5 w-5" /> : <Edit3 className="h-5 w-5" />}
          <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
        </button>
      </div>

      {/* Profile Header Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-6">
          {/* Profile Picture */}
          <div className="relative">
            <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 text-4xl font-bold border-4 border-white">
              {userProfile.profilePicture ? (
                <img 
                  src={userProfile.profilePicture} 
                  alt="Profile" 
                  className="w-32 h-32 rounded-full object-cover"
                />
              ) : (
                `${userProfile.firstName[0] || ''}${userProfile.lastName[0] || ''}`
              )}
            </div>
            {isEditing && (
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute -bottom-2 -right-2 bg-white text-blue-600 p-3 rounded-full hover:bg-gray-100 transition-colors border border-gray-200 shadow"
              >
                <Camera className="h-5 w-5" />
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>
          {/* Profile Info */}
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-2 text-gray-900">
              {userProfile.firstName} {userProfile.lastName}
            </h2>
            <p className="text-xl text-gray-700 mb-1">{userProfile.occupation}</p>
            <p className="text-gray-600 mb-4">{userProfile.company}</p>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center space-x-2 text-gray-600">
                <MapPin className="h-4 w-4" />
                <span>{userProfile.city}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Calendar className="h-4 w-4" />
                <span>Joined {new Date(userProfile.joinDate).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-600">85</div>
              <div className="text-sm text-gray-500">Health Score</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-green-600">38.5%</div>
              <div className="text-sm text-gray-500">Savings Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {profileStats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
            <p className="text-sm text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Profile Information */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-xl font-semibold mb-6">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
            <div className="relative">
              <User className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={userProfile.firstName}
                onChange={(e) => setUserProfile(prev => ({ ...prev, firstName: e.target.value }))}
                disabled={!isEditing}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
            <div className="relative">
              <User className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={userProfile.lastName}
                onChange={(e) => setUserProfile(prev => ({ ...prev, lastName: e.target.value }))}
                disabled={!isEditing}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <div className="relative">
              <Mail className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                value={userProfile.email}
                onChange={(e) => setUserProfile(prev => ({ ...prev, email: e.target.value }))}
                disabled={!isEditing}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
            <div className="relative">
              <Phone className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="tel"
                value={userProfile.phone}
                onChange={(e) => setUserProfile(prev => ({ ...prev, phone: e.target.value }))}
                disabled={!isEditing}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
            <div className="relative">
              <Calendar className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="date"
                value={userProfile.dateOfBirth}
                onChange={(e) => setUserProfile(prev => ({ ...prev, dateOfBirth: e.target.value }))}
                disabled={!isEditing}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Monthly Income (₹)</label>
            <div className="relative">
              <DollarSign className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="number"
                value={userProfile.monthlyIncome}
                onChange={(e) => setUserProfile(prev => ({ ...prev, monthlyIncome: parseFloat(e.target.value) }))}
                disabled={!isEditing}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Occupation</label>
            <div className="relative">
              <Briefcase className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={userProfile.occupation}
                onChange={(e) => setUserProfile(prev => ({ ...prev, occupation: e.target.value }))}
                disabled={!isEditing}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
            <div className="relative">
              <Building className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={userProfile.company}
                onChange={(e) => setUserProfile(prev => ({ ...prev, company: e.target.value }))}
                disabled={!isEditing}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
              />
            </div>
          </div>
        </div>
        {/* Address Section */}
        <div className="mt-8">
          <h4 className="text-lg font-semibold mb-4">Address Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
              <div className="relative">
                <MapPin className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={userProfile.address}
                  onChange={(e) => setUserProfile(prev => ({ ...prev, address: e.target.value }))}
                  disabled={!isEditing}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
              <input
                type="text"
                value={userProfile.city}
                onChange={(e) => setUserProfile(prev => ({ ...prev, city: e.target.value }))}
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Pincode</label>
              <input
                type="text"
                value={userProfile.pincode}
                onChange={(e) => setUserProfile(prev => ({ ...prev, pincode: e.target.value }))}
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
              />
            </div>
          </div>
        </div>
        {/* Bio Section */}
        <div className="mt-8">
          <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
          <textarea
            value={userProfile.bio}
            onChange={(e) => setUserProfile(prev => ({ ...prev, bio: e.target.value }))}
            disabled={!isEditing}
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
            placeholder="Tell us about yourself..."
          />
        </div>
        {isEditing && (
          <div className="mt-8 flex space-x-3">
            <button
              onClick={handleProfileUpdate}
              className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Save className="h-5 w-5" />
              <span>Save Changes</span>
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
export default Profile;
















// import React, { useState, useRef } from 'react';
// import { 
//   User,
//   Camera,
//   Edit3,
//   Save,
//   X,
//   Mail,
//   Phone,
//   MapPin,
//   Calendar,
//   Briefcase,
//   DollarSign,
//   Building,
//   Award,
//   TrendingUp,
//   Target,
//   Clock
// } from 'lucide-react';

// interface UserProfile {
//   firstName: string;
//   lastName: string;
//   email: string;
//   phone: string;
//   dateOfBirth: string;
//   occupation: string;
//   company: string;
//   address: string;
//   city: string;
//   pincode: string;
//   monthlyIncome: number;
//   profilePicture: string;
//   bio: string;
//   joinDate: string;
// }

// const Profile: React.FC = () => {
//   const [isEditing, setIsEditing] = useState(false);
//   const fileInputRef = useRef<HTMLInputElement>(null);

//   const [userProfile, setUserProfile] = useState<UserProfile>({
//     firstName: 'Prathamesh',
//     lastName: 'Pawar',
//     email: 'prathmeshpawar212002@gmail.com',
//     phone: '+91 8698844006',
//     dateOfBirth: '21-01-2002',
//     occupation: 'Full Stack Gen-AI Engineer',
//     company: 'Omnineura AI Technology',
//     address: '123, MG Road',
//     city: 'Maharashtra',
//     pincode: '560001',
//     monthlyIncome: 130000,
//     profilePicture: '',
//     bio: 'Passionate about technology and personal finance. Always looking for ways to optimize my savings and investments.',
//     joinDate: '2025-04-01'
//   });

//   const handleProfileUpdate = () => {
//     // API call to update profile
//     console.log('Updating profile:', userProfile);
//     setIsEditing(false);
//   };

//   const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const file = event.target.files?.[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = (e) => {
//         setUserProfile(prev => ({
//           ...prev,
//           profilePicture: e.target?.result as string
//         }));
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   // Mock stats for profile dashboard
//   const profileStats = [
//     { label: 'Days Active', value: Math.floor((new Date().getTime() - new Date(userProfile.joinDate).getTime()) / (1000 * 60 * 60 * 24)), icon: Clock, color: 'text-blue-600 bg-blue-50' },
//     { label: 'Goals Achieved', value: 3, icon: Target, color: 'text-green-600 bg-green-50' },
//     { label: 'Savings Rate', value: '38.5%', icon: TrendingUp, color: 'text-purple-600 bg-purple-50' },
//     { label: 'Financial Score', value: 85, icon: Award, color: 'text-orange-600 bg-orange-50' }
//   ];

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
//           <p className="text-gray-600 mt-1">Manage your personal information and preferences</p>
//         </div>
//         <button
//           onClick={() => setIsEditing(!isEditing)}
//           className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-colors ${
//             isEditing 
//               ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
//               : 'bg-blue-600 text-white hover:bg-blue-700'
//           }`}
//         >
//           {isEditing ? <X className="h-5 w-5" /> : <Edit3 className="h-5 w-5" />}
//           <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
//         </button>
//       </div>

//       {/* Profile Header Card */}
//       <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
//         <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-6">
//           {/* Profile Picture */}
//           <div className="relative">
//             <div className="w-32 h-32 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white text-4xl font-bold border-4 border-white/30">
//               {userProfile.profilePicture ? (
//                 <img 
//                   src={userProfile.profilePicture} 
//                   alt="Profile" 
//                   className="w-32 h-32 rounded-full object-cover"
//                 />
//               ) : (
//                 `${userProfile.firstName[0]}${userProfile.lastName[0]}`
//               )}
//             </div>
//             {isEditing && (
//               <button
//                 onClick={() => fileInputRef.current?.click()}
//                 className="absolute -bottom-2 -right-2 bg-white text-blue-600 p-3 rounded-full hover:bg-gray-100 transition-colors shadow-lg"
//               >
//                 <Camera className="h-5 w-5" />
//               </button>
//             )}
//             <input
//               ref={fileInputRef}
//               type="file"
//               accept="image/*"
//               onChange={handleImageUpload}
//               className="hidden"
//             />
//           </div>

//           {/* Profile Info */}
//           <div className="flex-1">
//             <h2 className="text-3xl font-bold mb-2">
//               {userProfile.firstName} {userProfile.lastName}
//             </h2>
//             <p className="text-xl text-white/90 mb-1">{userProfile.occupation}</p>
//             <p className="text-white/80 mb-4">{userProfile.company}</p>
//             <div className="flex flex-wrap gap-4 text-sm">
//               <div className="flex items-center space-x-2">
//                 <MapPin className="h-4 w-4" />
//                 <span>{userProfile.city}</span>
//               </div>
//               <div className="flex items-center space-x-2">
//                 <Calendar className="h-4 w-4" />
//                 <span>Joined {new Date(userProfile.joinDate).toLocaleDateString()}</span>
//               </div>
//             </div>
//           </div>

//           {/* Quick Stats */}
//           <div className="grid grid-cols-2 gap-4 text-center">
//             <div className="bg-white/20 backdrop-blur rounded-lg p-4">
//               <div className="text-2xl font-bold">85</div>
//               <div className="text-sm text-white/80">Health Score</div>
//             </div>
//             <div className="bg-white/20 backdrop-blur rounded-lg p-4">
//               <div className="text-2xl font-bold">38.5%</div>
//               <div className="text-sm text-white/80">Savings Rate</div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Profile Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         {profileStats.map((stat, index) => (
//           <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
//             <div className="flex items-center justify-between mb-4">
//               <div className={`p-3 rounded-lg ${stat.color}`}>
//                 <stat.icon className="h-6 w-6" />
//               </div>
//             </div>
//             <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
//             <p className="text-sm text-gray-600">{stat.label}</p>
//           </div>
//         ))}
//       </div>

//       {/* Profile Information */}
//       <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
//         <h3 className="text-xl font-semibold mb-6">Personal Information</h3>
        
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
//             <div className="relative">
//               <User className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//               <input
//                 type="text"
//                 value={userProfile.firstName}
//                 onChange={(e) => setUserProfile(prev => ({ ...prev, firstName: e.target.value }))}
//                 disabled={!isEditing}
//                 className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
//             <div className="relative">
//               <User className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//               <input
//                 type="text"
//                 value={userProfile.lastName}
//                 onChange={(e) => setUserProfile(prev => ({ ...prev, lastName: e.target.value }))}
//                 disabled={!isEditing}
//                 className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
//             <div className="relative">
//               <Mail className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//               <input
//                 type="email"
//                 value={userProfile.email}
//                 onChange={(e) => setUserProfile(prev => ({ ...prev, email: e.target.value }))}
//                 disabled={!isEditing}
//                 className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
//             <div className="relative">
//               <Phone className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//               <input
//                 type="tel"
//                 value={userProfile.phone}
//                 onChange={(e) => setUserProfile(prev => ({ ...prev, phone: e.target.value }))}
//                 disabled={!isEditing}
//                 className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
//             <div className="relative">
//               <Calendar className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//               <input
//                 type="date"
//                 value={userProfile.dateOfBirth}
//                 onChange={(e) => setUserProfile(prev => ({ ...prev, dateOfBirth: e.target.value }))}
//                 disabled={!isEditing}
//                 className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Monthly Income (₹)</label>
//             <div className="relative">
//               <DollarSign className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//               <input
//                 type="number"
//                 value={userProfile.monthlyIncome}
//                 onChange={(e) => setUserProfile(prev => ({ ...prev, monthlyIncome: parseFloat(e.target.value) }))}
//                 disabled={!isEditing}
//                 className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Occupation</label>
//             <div className="relative">
//               <Briefcase className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//               <input
//                 type="text"
//                 value={userProfile.occupation}
//                 onChange={(e) => setUserProfile(prev => ({ ...prev, occupation: e.target.value }))}
//                 disabled={!isEditing}
//                 className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
//             <div className="relative">
//               <Building className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//               <input
//                 type="text"
//                 value={userProfile.company}
//                 onChange={(e) => setUserProfile(prev => ({ ...prev, company: e.target.value }))}
//                 disabled={!isEditing}
//                 className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Address Section */}
//         <div className="mt-8">
//           <h4 className="text-lg font-semibold mb-4">Address Information</h4>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
//               <div className="relative">
//                 <MapPin className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                 <input
//                   type="text"
//                   value={userProfile.address}
//                   onChange={(e) => setUserProfile(prev => ({ ...prev, address: e.target.value }))}
//                   disabled={!isEditing}
//                   className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
//               <input
//                 type="text"
//                 value={userProfile.city}
//                 onChange={(e) => setUserProfile(prev => ({ ...prev, city: e.target.value }))}
//                 disabled={!isEditing}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Pincode</label>
//               <input
//                 type="text"
//                 value={userProfile.pincode}
//                 onChange={(e) => setUserProfile(prev => ({ ...prev, pincode: e.target.value }))}
//                 disabled={!isEditing}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Bio Section */}
//         <div className="mt-8">
//           <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
//           <textarea
//             value={userProfile.bio}
//             onChange={(e) => setUserProfile(prev => ({ ...prev, bio: e.target.value }))}
//             disabled={!isEditing}
//             rows={4}
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500"
//             placeholder="Tell us about yourself..."
//           />
//         </div>

//         {isEditing && (
//           <div className="mt-8 flex space-x-3">
//             <button
//               onClick={handleProfileUpdate}
//               className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
//             >
//               <Save className="h-5 w-5" />
//               <span>Save Changes</span>
//             </button>
//             <button
//               onClick={() => setIsEditing(false)}
//               className="bg-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-400 transition-colors"
//             >
//               Cancel
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Profile;
