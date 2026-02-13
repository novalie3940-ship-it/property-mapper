import React, { useState, useEffect, useRef } from 'react';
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

const MapView = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [requestForm, setRequestForm] = useState({
    name: '',
    email: '',
    serviceType: 'standard',
    urgency: 'normal',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const mapRef = useRef(null);

  const mockProperties = [
    { id: 1, lat: 40.7128, lng: -74.0060, address: '123 Main St, New York, NY', value: '$1.2M', size: '0.25 acres' },
    { id: 2, lat: 34.0522, lng: -118.2437, address: '456 Sunset Blvd, Los Angeles, CA', value: '$2.8M', size: '0.5 acres' },
    { id: 3, lat: 41.8781, lng: -87.6298, address: '789 Lake Shore Dr, Chicago, IL', value: '$950K', size: '0.3 acres' }
  ];

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    // TODO: connect API endpoint for geocoding
    const mockProperty = mockProperties[Math.floor(Math.random() * mockProperties.length)];
    setSelectedProperty(mockProperty);
  };

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // TODO: connect API endpoint /api/drone-requests
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setShowRequestForm(false);
    alert('Drone request submitted successfully!');
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <Header />
      
      <div className="flex h-screen pt-20">
        {/* Map Container */}
        <div className="flex-1 relative">
          {/* Search Bar */}
          <div className="absolute top-4 left-4 right-4 z-10">
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for any address..."
                  className="w-full px-6 py-4 pr-32 rounded-2xl bg-[#0A0A0B]/90 backdrop-blur-lg border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#5E6AD2] transition-all"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-2 bottom-2 px-6 bg-[#5E6AD2] text-white rounded-xl hover:bg-[#4A5AC0] transition-all active:scale-95"
                >
                  <Icon name="Search" className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>

          {/* Satellite Map Placeholder */}
          <div className="w-full h-full bg-gradient-to-br from-[#0A0A0B] to-[#1A1A2E] relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&h=1080&fit=crop&auto=format"
              alt="Satellite imagery"
              className="w-full h-full object-cover opacity-40"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1920x1080/1a1a2e/eaeaea?text=Satellite+View'; }}
            />
            
            {/* Map Grid Overlay */}
            <div className="absolute inset-0 opacity-20">
              <div className="grid grid-cols-12 grid-rows-8 h-full">
                {Array.from({ length: 96 }).map((_, i) => (
                  <div key={i} className="border border-white/10" />
                ))}
              </div>
            </div>

            {/* Property Markers */}
            {mockProperties.map((property) => (
              <div
                key={property.id}
                className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${20 + property.id * 25}%`,
                  top: `${30 + property.id * 15}%`
                }}
                onClick={() => setSelectedProperty(property)}
              >
                <div className="relative">
                  <div className="w-12 h-12 bg-[#5E6AD2] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                    <Icon name="MapPin" className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-[#5E6AD2]" />
                </div>
              </div>
            ))}

            {/* Map Controls */}
            <div className="absolute bottom-8 right-8 flex flex-col gap-4">
              <button className="w-12 h-12 bg-[#0A0A0B]/90 backdrop-blur-lg border border-white/20 rounded-xl flex items-center justify-center hover:bg-white/10 transition-all">
                <Icon name="ZoomIn" className="w-6 h-6" />
              </button>
              <button className="w-12 h-12 bg-[#0A0A0B]/90 backdrop-blur-lg border border-white/20 rounded-xl flex items-center justify-center hover:bg-white/10 transition-all">
                <Icon name="ZoomOut" className="w-6 h-6" />
              </button>
              <button className="w-12 h-12 bg-[#0A0A0B]/90 backdrop-blur-lg border border-white/20 rounded-xl flex items-center justify-center hover:bg-white/10 transition-all">
                <Icon name="Maximize" className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Property Details Panel */}
        <div className="w-96 bg-[#0A0A0B] border-l border-white/10 p-6 overflow-y-auto">
          {selectedProperty ? (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Property Details</h2>
                <button
                  onClick={() => setSelectedProperty(null)}
                  className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all"
                >
                  <Icon name="X" className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-sm text-white/60 mb-2">Address</h3>
                  <p className="text-white">{selectedProperty.address}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-sm text-white/60 mb-2">Estimated Value</h3>
                    <p className="text-white font-semibold">{selectedProperty.value}</p>
                  </div>
                  <div>
                    <h3 className="text-sm text-white/60 mb-2">Lot Size</h3>
                    <p className="text-white font-semibold">{selectedProperty.size}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm text-white/60 mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <button
                      onClick={() => setShowRequestForm(true)}
                      className="w-full py-3 bg-[#5E6AD2] text-white rounded-xl hover:bg-[#4A5AC0] transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                      <Icon name="Drone" className="w-5 h-5" />
                      Request Drone Footage
                    </button>
                    <button className="w-full py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-all active:scale-95 flex items-center justify-center gap-2">
                      <Icon name="Download" className="w-5 h-5" />
                      Download Report
                    </button>
                    <button className="w-full py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-all active:scale-95 flex items-center justify-center gap-2">
                      <Icon name="Share" className="w-5 h-5" />
                      Share Location
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm text-white/60 mb-4">Property Images</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="aspect-square rounded-xl overflow-hidden bg-white/10">
                        <img
                          src={`https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=400&fit=crop&auto=format`}
                          alt={`Property view ${i}`}
                          className="w-full h-full object-cover"
                          onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x400/1a1a2e/eaeaea?text=Property'; }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <Icon name="MapPin" className="w-16 h-16 text-white/40 mx-auto mb-4" />
              <p className="text-white/60">Select a property on the map to view details</p>
            </div>
          )}
        </div>
      </div>

      {/* Drone Request Modal */}
      {showRequestForm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0A0A0B] rounded-2xl p-8 max-w-md w-full border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Request Drone Footage</h3>
              <button
                onClick={() => setShowRequestForm(false)}
                className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all"
              >
                <Icon name="X" className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleRequestSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-white/60 mb-2">Full Name</label>
                <input
                  type="text"
                  value={requestForm.name}
                  onChange={(e) => setRequestForm({...requestForm, name: e.target.value})}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#5E6AD2] transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-white/60 mb-2">Email Address</label>
                <input
                  type="email"
                  value={requestForm.email}
                  onChange={(e) => setRequestForm({...requestForm, email: e.target.value})}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#5E6AD2] transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-white/60 mb-2">Service Type</label>
                <select
                  value={requestForm.serviceType}
                  onChange={(e) => setRequestForm({...requestForm, serviceType: e.target.value})}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-all"
                >
                  <option value="standard">Standard Mapping</option>
                  <option value="premium">Premium 3D Modeling</option>
                  <option value="thermal">Thermal Imaging</option>
                  <option value="agricultural">Agricultural Survey</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-white/60 mb-2">Urgency</label>
                <select
                  value={requestForm.urgency}
                  onChange={(e) => setRequestForm({...requestForm, urgency: e.target.value})}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-all"
                >
                  <option value="normal">Normal (3-5 days)</option>
                  <option value="express">Express (24-48 hours)</option>
                  <option value="emergency">Emergency (Same day)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-white/60 mb-2">Additional Notes</label>
                <textarea
                  value={requestForm.notes}
                  onChange={(e) => setRequestForm({...requestForm, notes: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#5E6AD2] transition-all resize-none"
                  placeholder="Any specific requirements or details..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-[#5E6AD2] text-white rounded-xl hover:bg-[#4A5AC0] transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Icon name="Loader" className="w-5 h-5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Submit Request'
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapView;