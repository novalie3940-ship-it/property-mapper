import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  React.useEffect(() => {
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
            <Link to="/pricing" className="text-white hover:text-[#5E6AD2] transition-colors">Pricing</Link>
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

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // TODO: connect API endpoint /api/contact
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setSubmitStatus('success');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
    
    setTimeout(() => setSubmitStatus(null), 5000);
  };

  const contactInfo = [
    {
      icon: 'MapPin',
      title: 'Visit Us',
      details: ['123 Drone Avenue', 'San Francisco, CA 94105'],
      link: 'https://maps.google.com/?q=123+Drone+Avenue+San+Francisco+CA'
    },
    {
      icon: 'Phone',
      title: 'Call Us',
      details: ['+1 (555) 123-4567', 'Mon-Fri 9am-6pm PST'],
      link: 'tel:+15551234567'
    },
    {
      icon: 'Mail',
      title: 'Email Us',
      details: ['hello@dronemap.com', 'support@dronemap.com'],
      link: 'mailto:hello@dronemap.com'
    }
  ];

  const businessHours = [
    { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
    { day: 'Saturday', hours: '10:00 AM - 4:00 PM' },
    { day: 'Sunday', hours: 'Closed' }
  ];

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-24">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop&auto=format"
            alt="Office building"
            className="w-full h-full object-cover opacity-20"
            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1920x1080/1a1a2e/eaeaea?text=Office'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050506] via-[#050506]/80 to-[#050506]" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-[#5E6AD2] bg-clip-text text-transparent">
            Get In Touch
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto">
            Have questions about our drone mapping services? We're here to help you soar to new heights.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Send us a message</h2>
              
              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-green-500/20 border border-green-500/30 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Icon name="CheckCircle" className="w-5 h-5 text-green-400" />
                    <span className="text-green-400">Message sent successfully! We'll get back to you soon.</span>
                  </div>
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-white/80 mb-2">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#5E6AD2] transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-white/80 mb-2">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#5E6AD2] transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-white/80 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#5E6AD2] transition-all"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-white/80 mb-2">Subject</label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-all"
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="pricing">Pricing Questions</option>
                      <option value="technical">Technical Support</option>
                      <option value="partnership">Partnership Opportunities</option>
                      <option value="careers">Careers</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-white/80 mb-2">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#5E6AD2] transition-all resize-none"
                    placeholder="Tell us about your project or questions..."
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#5E6AD2] text-white rounded-xl font-semibold hover:bg-[#4A5AC0] transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Icon name="Loader" className="w-5 h-5 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Icon name="Send" className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
            
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
              
              <div className="space-y-8">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                      <Icon name={info.icon} className="w-6 h-6 text-[#5E6AD2]" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{info.title}</h3>
                      {info.details.map((detail, idx) => (
                        <a
                          key={idx}
                          href={info.link}
                          className="block text-white/60 hover:text-[#5E6AD2] transition-colors"
                        >
                          {detail}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Business Hours */}
              <div className="mt-12">
                <h3 className="text-xl font-semibold mb-6">Business Hours</h3>
                <div className="space-y-3">
                  {businessHours.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-white/10">
                      <span className="text-white/80">{schedule.day}</span>
                      <span className={schedule.hours === 'Closed' ? 'text-red-400' : 'text-white'}>
                        {schedule.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Social Links */}
              <div className="mt-8">
                <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  {['Twitter', 'Linkedin', 'Instagram', 'Facebook'].map((social) => (
                    <button
                      key={social}
                      className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all"
                    >
                      <Icon name={social} className="w-6 h-6 text-white/60 hover:text-[#5E6AD2] transition-colors" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 bg-gradient-to-b from-[#050506] to-[#0A0A0B]">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Find Us</h2>
          <div className="relative h-96 rounded-2xl overflow-hidden bg-white/10">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=800&fit=crop&auto=format"
              alt="Office location"
              className="w-full h-full object-cover opacity-40"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1200x800/1a1a2e/eaeaea?text=Location'; }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-[#0A0A0B]/90 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                <div className="flex items-center gap-3 mb-2">
                  <Icon name="MapPin" className="w-6 h-6 text-[#5E6AD2]" />
                  <span className="font-semibold">Our Office</span>
                </div>
                <p className="text-white/60">123 Drone Avenue</p>
                <p className="text-white/60">San Francisco, CA 94105</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-[#5E6AD2] to-[#4A5AC0]">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Get in touch with our team today and discover how drone mapping can transform your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-[#5E6AD2] rounded-xl font-semibold hover:bg-gray-100 transition-all active:scale-95">
              Schedule Consultation
            </button>
            <button className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-[#5E6AD2] transition-all active:scale-95">
              Request Quote
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;