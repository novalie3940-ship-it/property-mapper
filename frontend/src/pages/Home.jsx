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
          <div className="text-white font-bold text-2xl">DroneMap</div>
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-white hover:text-[#5E6AD2] transition-colors">Home</Link>
            <Link to="/about" className="text-white hover:text-[#5E6AD2] transition-colors">About</Link>
            <Link to="/services" className="text-white hover:text-[#5E6AD2] transition-colors">Services</Link>
            <Link to="/contact" className="text-white hover:text-[#5E6AD2] transition-colors">Contact</Link>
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

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    // TODO: connect API endpoint for address search
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSearching(false);
  };

  const features = [
    { icon: 'Satellite', title: 'High-Resolution Imagery', desc: 'Capture detailed aerial views with our advanced drone technology.' },
    { icon: 'MapPin', title: 'Precise Mapping', desc: 'Accurate GPS-enabled mapping for professional surveying needs.' },
    { icon: 'Clock', title: 'Rapid Deployment', desc: 'Quick setup and deployment for time-sensitive projects.' },
    { icon: 'Shield', title: 'Fully Insured', desc: 'Comprehensive insurance coverage for all operations.' }
  ];

  const steps = [
    { step: 1, title: 'Enter Address', desc: 'Type in the location you want mapped' },
    { step: 2, title: 'Flight Planning', desc: 'Our AI plans the optimal flight path' },
    { step: 3, title: 'Drone Deployment', desc: 'Professional pilot executes the mission' },
    { step: 4, title: 'Data Delivery', desc: 'Receive high-resolution maps within 24 hours' }
  ];

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop&auto=format"
          alt="Aerial view"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1920x1080/1a1a2e/eaeaea?text=Aerial+View'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050506]/50 to-[#050506]" />
        
        <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white to-[#5E6AD2] bg-clip-text text-transparent">
            Map Any Location
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto">
            Professional drone mapping services with satellite precision. Get high-resolution aerial imagery for any address in minutes.
          </p>
          
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter any address, city, or landmark..."
                className="w-full px-6 py-4 pr-32 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#5E6AD2] transition-all"
              />
              <button
                type="submit"
                disabled={isSearching}
                className="absolute right-2 top-2 bottom-2 px-6 bg-[#5E6AD2] text-white rounded-xl hover:bg-[#4A5AC0] transition-all active:scale-95 disabled:opacity-50"
              >
                {isSearching ? <Icon name="Loader" className="w-5 h-5 animate-spin" /> : 'Map It'}
              </button>
            </div>
          </form>
          
          <div className="mt-12 flex flex-wrap justify-center gap-4 text-white/60">
            <span className="flex items-center gap-2"><Icon name="CheckCircle" className="w-4 h-4 text-[#5E6AD2]" /> Instant Quotes</span>
            <span className="flex items-center gap-2"><Icon name="CheckCircle" className="w-4 h-4 text-[#5E6AD2]" /> Licensed Pilots</span>
            <span className="flex items-center gap-2"><Icon name="CheckCircle" className="w-4 h-4 text-[#5E6AD2]" /> Nationwide Coverage</span>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gradient-to-b from-[#050506] to-[#0A0A0B]">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((item, idx) => (
              <div key={idx} className="text-center group">
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#5E6AD2] to-[#4A5AC0] flex items-center justify-center text-2xl font-bold group-hover:scale-110 transition-transform">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-white/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Benefits */}
      <section className="py-24 bg-[#0A0A0B]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Professional Drone Mapping</h2>
              <div className="space-y-6">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                      <Icon name={feature.icon} className="w-6 h-6 text-[#5E6AD2]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                      <p className="text-white/60">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&auto=format"
                alt="Drone mapping technology"
                className="w-full h-full object-cover"
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Drone+Mapping'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-[#5E6AD2] to-[#4A5AC0]">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Map Your World?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who trust DroneMap for their aerial surveying needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-[#5E6AD2] rounded-xl font-semibold hover:bg-gray-100 transition-all active:scale-95">
              Get Started Now
            </button>
            <button className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-[#5E6AD2] transition-all active:scale-95">
              Schedule Demo
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;