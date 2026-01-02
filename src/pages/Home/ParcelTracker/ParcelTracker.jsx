import React, { useState } from 'react';
import { Package, MapPin, Clock, User, Phone, CheckCircle, Truck, FileText } from 'lucide-react';
import { backend_url } from '../../../Constants.js';
import SectionHeader from '../../../Components/SectionHeader.jsx';

export default function ParcelTracking() {
  const [trackingId, setTrackingId] = useState('');
  const [parcelData, setParcelData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async () => {
    if (!trackingId.trim()) {
      setError('Please enter a tracking ID');
      return;
    }

    setLoading(true);
    setError('');
    setParcelData(null);

    try {
      const response = await fetch(`${backend_url}/track/${trackingId.toUpperCase()}`);
      const result = await response.json();

      if (!response.ok || !result.success) {
        setError(result.message || 'Parcel not found. Please check your tracking ID.');
        return;
      }

      setParcelData(result.data);
      
      // Save to recent searches
      const recent = JSON.parse(localStorage.getItem('recentSearches') || '[]');
      const updated = [trackingId.toUpperCase(), ...recent.filter(id => id !== trackingId.toUpperCase())].slice(0, 5);
      localStorage.setItem('recentSearches', JSON.stringify(updated));
      
    } catch (err) {
      setError('Failed to connect to server. Please try again.');
      console.error('Tracking error:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateObj) => {
    if (!dateObj) return 'N/A';
    const date = dateObj.$date ? new Date(dateObj.$date) : new Date(dateObj);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'delivered': return 'bg-green-500 text-white';
      case 'in_transit': return 'bg-blue-500 text-white';
      case 'submitted': return 'bg-yellow-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getStatusLabel = (status) => {
    switch(status) {
      case 'delivered': return 'Delivered';
      case 'in_transit': return 'In Transit';
      case 'submitted': return 'Submitted';
      default: return status;
    }
  };

  const StatusTimeline = ({ history }) => {
    const steps = [
      { status: 'submitted', label: 'Parcel Booked', icon: FileText },
      { status: 'in_transit', label: 'In Transit', icon: Truck },
      { status: 'delivered', label: 'Delivered', icon: CheckCircle }
    ];

    return (
      <div className="py-12 text-secondary">
        {steps.map((step, index) => {
          const historyItem = history.find(h => h.status === step.status);
          const isCompleted = !!historyItem;
          const Icon = step.icon;

          return (
            <div key={step.status} className="flex items-start">
              <div className="flex flex-col items-center mr-4">
                <div className={`w-12 h-12 flex rounded-full items-center justify-center ${
                  isCompleted ? getStatusColor(step.status) : ''
                } text-secondary`}>
                  <Icon className="w-6 h-6" />
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-0.5 h-16 mt-2 ${isCompleted ? 'bg-blue-500' : 'bg-gray-300'}`} />
                )}
              </div>
              <div className="flex-1 pb-8">
                <h3 className={`font-semibold text-lg ${isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>
                  {step.label}
                </h3>
                {historyItem && (
                  <p className="text-sm text-gray-600 mt-1">
                    {formatDate(historyItem.timestamp)}
                  </p>
                )}
                {!historyItem && (
                  <p className="text-sm text-gray-400 mt-1">Pending</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="text-secondary ">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <Package className="w-16 h-16 text-primary" />
          </div>
          <SectionHeader 
          title="Track Your Parcel"
          description="Enter your tracking ID to see real-time delivery status"
           />
        </div>

        {/* Search Form */}
        <div className="mb-10">
          <div className="bg-white text-secondary shadow-xl p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                placeholder="Enter Tracking ID (e.g., PK-20251210134935369-5AF5)"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value.toUpperCase())}
                onKeyPress={(e) => e.key === 'Enter' && handleTrack()}
                className="flex-1 px-6 py-4 text-secondary text-lg border-2 border-secondary  focus:border-primary focus:outline-none"
              />
              <button
                onClick={handleTrack}
                disabled={loading}
                className="px-8 py-4 bg-primary text-black rounded-lg text-lg font-semibold transition duration-300  hover:bg-secondary hover:text-secondary disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 text-secondary border-white border-t-transparent rounded-full animate-spin" />
                    Tracking...
                  </>
                ) : (
                  <>
                    <Package className="w-5 h-5" />
                    Track Parcel
                  </>
                )}
              </button>
            </div>
            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 text-center">{error}</p>
              </div>
            )}
          </div>
        </div>

        {/* Tracking Results */}
        {parcelData && (
          <div className="space-y-6">
            {/* Status Card */}
            <div className="bg-white  shadow-xl p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-secondary mb-2">
                    {parcelData.trackingId}
                  </h2>
                  <p className="text-gray-600">{parcelData.title}</p>
                </div>
                <span className={`px-6 py-3 rounded-lg bg-success text-secondary font-semibold text-lg ${
                  getStatusColor(parcelData.delivery_status)
                }`}>
                  {getStatusLabel(parcelData.delivery_status)}
                </span>
              </div>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-gray-100  p-4">
                  <p className="text-sm text-gray-600 mb-1">Weight</p>
                  <p className="text-xl font-semibold text-gray-900">{parcelData.weight} kg</p>
                </div>
                <div className="bg-gray-100  p-4">
                  <p className="text-sm text-gray-600 mb-1">Cost</p>
                  <p className="text-xl font-semibold text-gray-900">৳ {parcelData.cost}</p>
                </div>
                <div className="bg-gray-100  p-4">
                  <p className="text-sm text-gray-600 mb-1">Payment</p>
                  <p className="text-xl font-semibold text-green-600 capitalize">{parcelData.payment_status}</p>
                </div>
              </div>

              {/* Timeline */}
              <div className="border-t pt-8">
                <h3 className="text-2xl font-bold text-gsecondary mb-6">Delivery Timeline</h3>
                <StatusTimeline history={parcelData.status_history} />
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Sender Info */}
              <div className="bg-white  shadow-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <MapPin className="w-6 h-6  text-secondary" />
                  Sender Location
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600">Region</p>
                    <p className="text-lg font-semibold text-gray-900">{parcelData.senderRegion}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">District</p>
                    <p className="text-lg font-semibold text-gray-900">{parcelData.senderDistrict}</p>
                  </div>
                </div>
              </div>

              {/* Receiver Info */}
              <div className="bg-white shadow-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-green-600" />
                  Receiver Location
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600">Name</p>
                    <p className="text-lg font-semibold text-gray-900">{parcelData.receiverName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Region</p>
                    <p className="text-lg font-semibold text-gray-900">{parcelData.receiverRegion}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">District</p>
                    <p className="text-lg font-semibold text-gray-900">{parcelData.receiverDistrict}</p>
                  </div>
                </div>
              </div>

              {/* Rider Info */}
              {parcelData.assigned_rider && (
                <div className="bg-white shadow-xl p-6 md:col-span-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <User className="w-6 h-6 text-blue-600" />
                    Assigned Rider
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Name</p>
                      <p className="text-lg font-semibold text-gray-900">{parcelData.assigned_rider.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Phone</p>
                      <p className="text-lg font-semibold text-gray-900">{parcelData.assigned_rider.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Assigned At</p>
                      <p className="text-lg font-semibold text-gray-900">{formatDate(parcelData.assignedAt)}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Dates Info */}
              <div className="bg-white shadow-xl p-6 md:col-span-2">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Clock className="w-6 h-6 text-purple-600" />
                  Important Dates
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Created</p>
                    <p className="text-base font-semibold text-gray-900">{formatDate(parcelData.createdAt)}</p>
                  </div>
                  {parcelData.payment_date && (
                    <div>
                      <p className="text-sm text-gray-600">Payment Date</p>
                      <p className="text-base font-semibold text-gray-900">{formatDate(parcelData.payment_date)}</p>
                    </div>
                  )}
                  {parcelData.updatedAt && (
                    <div>
                      <p className="text-sm text-gray-600">Last Updated</p>
                      <p className="text-base font-semibold text-gray-900">{formatDate(parcelData.updatedAt)}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Help Section */}
        {!parcelData && !loading && (
          <div className="bg-white shadow-xl p-8 text-center">
            <h3 className="text-2xl font-bold text-secondary mb-4">Need Help?</h3>
            <p className="text-gray-600 mb-4">
              If you're having trouble finding your parcel, please contact our support team.
            </p>
            <button className="px-6 py-3 bg-primary text-black font-semibold rounded-xl transition duration-300 hover:bg-secondary hover:text-secondary">
              Contact Support
            </button>
          </div>
        )}
      </div>
    </div>
  );
}