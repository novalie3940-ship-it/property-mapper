import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#050506]/90 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="text-white font-bold text-2xl">DroneMap</Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-white hover:text-[#5E6AD2] transition-colors">Home</Link>
            <Link to="/map" className="text-white hover:text-[#5E6AD2] transition-colors">Map</Link>
            <Link to="/requests" className="text-white hover:text-[#5E6AD2] transition-colors">My Requests</Link>
            <Link to="/about" className="text-white hover:text-[#5E6AD2] transition-colors">About</Link>
          </nav>
          <div className="flex items-center gap-4">
            <button className="text-white hover:text-[#5E6AD2] transition-colors">
              <Icon name="User" className="w-6 h-6" />
            </button>
            <button className="bg-[#5E6AD2] text-white px-6 py-2 rounded-lg hover:bg-[#4A5AC0] transition-colors active:scale-95">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#050506] border-t border-white/10 py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-white font-bold text-2xl mb-4">DroneMap</div>
            <p className="text-white/60">Precision aerial mapping and surveying services.</p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-white/60">
              <li><Link to="/services" className="hover:text-[#5E6AD2]">Drone Mapping</Link></li>
              <li><Link to="/services" className="hover:text-[#5E6AD2]">Aerial Survey</Link></li>
              <li><Link to="/services" className="hover:text-[#5E6AD2]">3D Modeling</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-white/60">
              <li><Link to="/about" className="hover:text-[#5E6AD2]">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-[#5E6AD2]">Contact</Link></li>
              <li><Link to="/" className="hover:text-[#5E6AD2]">Careers</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex gap-4">
              <Icon name="Twitter" className="w-6 h-6 text-white/60 hover:text-[#5E6AD2] cursor-pointer" />
              <Icon name="Linkedin" className="w-6 h-6 text-white/60 hover:text-[#5E6AD2] cursor-pointer" />
              <Icon name="Instagram" className="w-6 h-6 text-white/60 hover:text-[#5E6AD2] cursor-pointer" />
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-white/40">
          <p>© 2024 DroneMap. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const MyRequests = () => {
  const [requests, setRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [filter, setFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  const mockRequests = [
    {
      id: 'REQ-2024-001',
      status: 'completed',
      property: {
        address: '123 Main St, New York, NY',
        image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop&auto=format'
      },
      serviceType: 'Standard Mapping',
      requestedDate: '2024-01-15',
      completedDate: '2024-01-17',
      price: '$299',
      pilot: 'John Smith',
      notes: 'High-resolution imagery of residential property'
    },
    {
      id: 'REQ-2024-002',
      status: 'in-progress',
      property: {
        address: '456 Sunset Blvd, Los Angeles, CA',
        image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=300&fit=crop&auto=format'
      },
      serviceType: 'Premium 3D Modeling',
      requestedDate: '2024-01-18',
      estimatedCompletion: '2024-01-22',
      price: '$599',
      pilot: 'Sarah Johnson',
      notes: 'Commercial property with detailed elevation mapping'
    },
    {
      id: 'REQ-2024-003',
      status: 'pending',
      property: {
        address: '789 Lake Shore Dr, Chicago, IL',
        image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=400&h=300&fit=crop&auto=format'
      },
      serviceType: 'Thermal Imaging',
      requestedDate: '2024-01-20',
      estimatedCompletion: '2024-01-25',
      price: '$449',
      pilot: 'Assigned on confirmation',
      notes: 'Agricultural land survey for irrigation analysis'
    },
    {
      id: 'REQ-2024-004',
      status: 'cancelled',
      property: {
        address: '321 Ocean Ave, Miami, FL',
        image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=300&fit=crop&auto=format'
      },
      serviceType: 'Standard Mapping',
      requestedDate: '2024-01-10',
      cancelledDate: '2024-01-12',
      price: '$299',
      notes: 'Client requested cancellation due to schedule conflict'
    }
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      // TODO: connect API endpoint /api/user/requests
      setRequests(mockRequests);
      setIsLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'in-progress': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'pending': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'cancelled': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return 'CheckCircle';
      case 'in-progress': return 'Clock';
      case 'pending': return 'Hourglass';
      case 'cancelled': return 'XCircle';
      default: return 'HelpCircle';
    }
  };

  const filteredRequests = requests.filter(request => {
    if (filter === 'all') return true;
    return request.status === filter;
  });

  const handleCancelRequest = (requestId) => {
    setRequests(requests.map(req => 
      req.id === requestId ? { ...req, status: 'cancelled', cancelledDate: new Date().toISOString().split('T')[0] } : req
    ));
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <Header />
      
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">My Requests</h1>
          <p className="text-white/60">Track and manage your drone footage requests</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {['all', 'pending', 'in-progress', 'completed', 'cancelled'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-xl border transition-all ${
                filter === status
                  ? 'bg-[#5E6AD2] border-[#5E6AD2] text-white'
                  : 'bg-white/10 border-white/20 text-white/60 hover:bg-white/20'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
            </button>
          ))}
        </div>

        {/* Requests Grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white/10 rounded-2xl p-6 animate-pulse">
                <div className="h-48 bg-white/10 rounded-xl mb-4" />
                <div className="h-4 bg-white/10 rounded mb-2" />
                <div className="h-4 bg-white/10 rounded w-3/4 mb-4" />
                <div className="h-6 bg-white/10 rounded mb-2" />
                <div className="h-4 bg-white/10 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRequests.map((request) => (
              <div
                key={request.id}
                className="bg-white/10 rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all cursor-pointer"
                onClick={() => setSelectedRequest(request)}
              >
                <div className="relative mb-4 rounded-xl overflow-hidden">
                  <img
                    src={request.property.image}
                    alt={request.property.address}
                    className="w-full h-48 object-cover"
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x300/1a1a2e/eaeaea?text=Property'; }}
                  />
                  <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1 ${getStatusColor(request.status)}`}>
                    <Icon name={getStatusIcon(request.status)} className="w-3 h-3" />
                    {request.status.replace('-', ' ')}
                  </div>
                </div>

                <h3 className="font-semibold text-lg mb-2">{request.property.address}</h3>
                <p className="text-white/60 text-sm mb-3">{request.serviceType}</p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-white/60">Request ID:</span>
                    <span>{request.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Requested:</span>
                    <span>{new Date(request.requestedDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Price:</span>
                    <span className="font-semibold">{request.price}</span>
                  </div>
                </div>

                {request.status === 'pending' && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCancelRequest(request.id);
                    }}
                    className="w-full mt-4 py-2 bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl hover:bg-red-500/30 transition-all"
                  >
                    Cancel Request
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {filteredRequests.length === 0 && !isLoading && (
          <div className="text-center py-16">
            <Icon name="Inbox" className="w-16 h-16 text-white/40 mx-auto mb-4" />
            <p className="text-white/60 text-lg">No requests found</p>
            <p className="text-white/40 mt-2">Try adjusting your filter or create a new request</p>
          </div>
        )}
      </div>

      {/* Request Details Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0A0A0B] rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Request Details</h2>
              <button
                onClick={() => setSelectedRequest(null)}
                className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all"
              >
                <Icon name="X" className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <img
                  src={selectedRequest.property.image}
                  alt={selectedRequest.property.address}
                  className="w-full h-64 object-cover rounded-xl"
                  onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x400/1a1a2e/eaeaea?text=Property'; }}
                />
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">{selectedRequest.property.address}</h3>
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(selectedRequest.status)}`}>
                  <Icon name={getStatusIcon(selectedRequest.status)} className="w-4 h-4" />
                  {selectedRequest.status.replace('-', ' ')}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-white/60 text-sm mb-1">Service Type</h4>
                  <p className="font-medium">{selectedRequest.serviceType}</p>
                </div>
                <div>
                  <h4 className="text-white/60 text-sm mb-1">Request ID</h4>
                  <p className="font-medium">{selectedRequest.id}</p>
                </div>
                <div>
                  <h4 className="text-white/60 text-sm mb-1">Requested Date</h4>
                  <p className="font-medium">{new Date(selectedRequest.requestedDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <h4 className="text-white/60 text-sm mb-1">Price</h4>
                  <p className="font-medium">{selectedRequest.price}</p>
                </div>
                {selectedRequest.pilot && selectedRequest.status !== 'pending' && (
                  <div>
                    <h4 className="text-white/60 text-sm mb-1">Assigned Pilot</h4>
                    <p className="font-medium">{selectedRequest.pilot}</p>
                  </div>
                )}
                {selectedRequest.completedDate && (
                  <div>
                    <h4 className="text-white/60 text-sm mb-1">Completed Date</h4>
                    <p className="font-medium">{new Date(selectedRequest.completedDate).toLocaleDateString()}</p>
                  </div>
                )}
                {selectedRequest.estimatedCompletion && selectedRequest.status !== 'completed' && (
                  <div>
                    <h4 className="text-white/60 text-sm mb-1">Estimated Completion</h4>
                    <p className="font-medium">{new Date(selectedRequest.estimatedCompletion).toLocaleDateString()}</p>
                  </div>
                )}
                {selectedRequest.cancelledDate && (
                  <div>
                    <h4 className="text-white/60 text-sm mb-1">Cancelled Date</h4>
                    <p className="font-medium">{new Date(selectedRequest.cancelledDate).toLocaleDateString()}</p>
                  </div>
                )}
              </div>

              {selectedRequest.notes && (
                <div>
                  <h4 className="text-white/60 text-sm mb-2">Notes</h4>
                  <p className="text-white/80">{selectedRequest.notes}</p>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                {selectedRequest.status === 'completed' && (
                  <>
                    <button className="flex-1 py-3 bg-[#5E6AD2] text-white rounded-xl hover:bg-[#4A5AC0] transition-all active:scale-95 flex items-center justify-center gap-2">
                      <Icon name="Download" className="w-5 h-5" />
                      Download
                    </button>
                    <button className="flex-1 py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-all active:scale-95 flex items-center justify-center gap-2">
                      <Icon name="Share" className="w-5 h-5" />
                      Share
                    </button>
                  </>
                )}
                {selectedRequest.status === 'pending' && (
                  <button
                    onClick={() => {
                      handleCancelRequest(selectedRequest.id);
                      setSelectedRequest(null);
                    }}
                    className="flex-1 py-3 bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl hover:bg-red-500/30 transition-all"
                  >
                    Cancel Request
                  </button>
                )}
                {(selectedRequest.status === 'in-progress' || selectedRequest.status === 'completed') && (
                  <button className="flex-1 py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-all active:scale-95 flex items-center justify-center gap-2">
                    <Icon name="MessageCircle" className="w-5 h-5" />
                    Contact Pilot
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default MyRequests;