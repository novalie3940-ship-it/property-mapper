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

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [selectedTier, setSelectedTier] = useState(null);

  const tiers = [
    {
      name: 'Basic',
      price: { monthly: 299, yearly: 299 * 10 },
      description: 'Perfect for small residential properties',
      features: [
        'Up to 0.5 acres coverage',
        'Standard resolution imagery',
        '2D mapping',
        '24-hour delivery',
        'Basic support',
        '1 revision included'
      ],
      popular: false,
      icon: 'Home'
    },
    {
      name: 'Professional',
      price: { monthly: 599, yearly: 599 * 10 },
      description: 'Ideal for commercial properties and large estates',
      features: [
        'Up to 2 acres coverage',
        'High-resolution imagery',
        '2D & 3D mapping',
        '12-hour delivery',
        'Priority support',
        '3 revisions included',
        'Thermal imaging available',
        'Measurement tools'
      ],
      popular: true,
      icon: 'Building'
    },
    {
      name: 'Enterprise',
      price: { monthly: 1299, yearly: 1299 * 10 },
      description: 'For large-scale projects and ongoing surveys',
      features: [
        'Unlimited acreage',
        'Ultra-high resolution',
        'Full 3D modeling',
        '6-hour delivery',
        '24/7 dedicated support',
        'Unlimited revisions',
        'Advanced analytics',
        'Custom integrations',
        'Multi-site management',
        'White-label reports'
      ],
      popular: false,
      icon: 'Briefcase'
    }
  ];

  const allFeatures = [
    { name: 'Coverage Area', basic: '0.5 acres', professional: '2 acres', enterprise: 'Unlimited' },
    { name: 'Resolution', basic: 'Standard', professional: 'High', enterprise: 'Ultra-high' },
    { name: 'Mapping Type', basic: '2D only', professional: '2D & 3D', enterprise: 'Full 3D + Analytics' },
    { name: 'Delivery Time', basic: '24 hours', professional: '12 hours', enterprise: '6 hours' },
    { name: 'Support Level', basic: 'Basic', professional: 'Priority', enterprise: '24/7 Dedicated' },
    { name: 'Revisions', basic: '1', professional: '3', enterprise: 'Unlimited' },
    { name: 'Thermal Imaging', basic: '—', professional: 'Available', enterprise: 'Included' },
    { name: 'Measurement Tools', basic: '—', professional: 'Basic', enterprise: 'Advanced' },
    { name: 'Multi-site Management', basic: '—', professional: '—', enterprise: 'Included' },
    { name: 'White-label Reports', basic: '—', professional: '—', enterprise: 'Included' }
  ];

  const faqs = [
    {
      question: 'What areas do you service?',
      answer: 'We provide drone mapping services nationwide across the United States. Our licensed pilots are available in all major metropolitan areas and most rural regions.'
    },
    {
      question: 'How quickly can I get my footage?',
      answer: 'Delivery times depend on your selected plan: Basic (24 hours), Professional (12 hours), or Enterprise (6 hours). Express delivery options are available for urgent requests.'
    },
    {
      question: 'Are your pilots licensed and insured?',
      answer: 'Yes, all our pilots are FAA Part 107 certified and fully insured. We maintain comprehensive liability coverage for all operations.'
    },
    {
      question: 'What file formats do you provide?',
      answer: 'We deliver in multiple formats including GeoTIFF, KML, OBJ, and standard image/video formats. Enterprise plans include custom format support.'
    },
    {
      question: 'Can I request revisions?',
      answer: 'Yes, all plans include revision requests. Basic includes 1 revision, Professional includes 3, and Enterprise includes unlimited revisions.'
    },
    {
      question: 'Do you offer volume discounts?',
      answer: 'Yes, Enterprise plans include volume pricing for multiple properties or ongoing projects. Contact our sales team for custom pricing.'
    }
  ];

  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-24">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&h=1080&fit=crop&auto=format"
            alt="Aerial mapping technology"
            className="w-full h-full object-cover opacity-20"
            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1920x1080/1a1a2e/eaeaea?text=Technology'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050506] via-[#050506]/80 to-[#050506]" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-[#5E6AD2] bg-clip-text text-transparent">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto">
            Choose the perfect plan for your aerial mapping needs. No hidden fees, cancel anytime.
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-16">
            <span className={`${billingCycle === 'monthly' ? 'text-white' : 'text-white/60'}`}>Monthly</span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
              className="relative w-16 h-8 bg-white/20 rounded-full p-1 transition-all"
            >
              <div className={`absolute top-1 w-6 h-6 bg-[#5E6AD2] rounded-full transition-transform ${billingCycle === 'yearly' ? 'translate-x-8' : 'translate-x-0'}`} />
            </button>
            <span className={`${billingCycle === 'yearly' ? 'text-white' : 'text-white/60'}`}>Yearly</span>
            <span className="bg-[#5E6AD2]/20 text-[#5E6AD2] px-3 py-1 rounded-full text-sm font-medium">
              Save 17%
            </span>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-2xl p-8 border transition-all ${
                  tier.popular
                    ? 'bg-gradient-to-b from-[#5E6AD2]/20 to-transparent border-[#5E6AD2] shadow-2xl shadow-[#5E6AD2]/20'
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-[#5E6AD2] text-white px-4 py-2 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/10 flex items-center justify-center">
                    <Icon name={tier.icon} className="w-8 h-8 text-[#5E6AD2]" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                  <p className="text-white/60 mb-6">{tier.description}</p>
                  
                  <div className="mb-6">
                    <span className="text-4xl font-bold">
                      ${tier.price[billingCycle]}
                    </span>
                    <span className="text-white/60">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                  </div>
                  
                  <button
                    onClick={() => setSelectedTier(tier.name)}
                    className={`w-full py-3 rounded-xl font-medium transition-all ${
                      tier.popular
                        ? 'bg-[#5E6AD2] text-white hover:bg-[#4A5AC0] active:scale-95'
                        : 'bg-white/10 text-white hover:bg-white/20 active:scale-95'
                    }`}
                  >
                    Get Started
                  </button>
                </div>
                
                <ul className="space-y-3">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <Icon name="Check" className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span className="text-white/80">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-24 bg-gradient-to-b from-[#050506] to-[#0A0A0B]">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Compare Plans</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left py-4 px-6">Features</th>
                  <th className="text-center py-4 px-6">Basic</th>
                  <th className="text-center py-4 px-6">Professional</th>
                  <th className="text-center py-4 px-6">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {allFeatures.map((feature, index) => (
                  <tr key={index} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-6 font-medium">{feature.name}</td>
                    <td className="py-4 px-6 text-center">
                      {feature.basic === '—' ? (
                        <span className="text-white/40">—</span>
                      ) : (
                        <span className="text-white/80">{feature.basic}</span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {feature.professional === '—' ? (
                        <span className="text-white/40">—</span>
                      ) : (
                        <span className="text-white/80">{feature.professional}</span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {feature.enterprise === '—' ? (
                        <span className="text-white/40">—</span>
                      ) : (
                        <span className="text-[#5E6AD2] font-medium">{feature.enterprise}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Frequently Asked Questions</h2>
          
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white/10 rounded-2xl border border-white/10 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <h3 className="font-semibold">{faq.question}</h3>
                  <Icon
                    name={openFaq === index ? 'ChevronUp' : 'ChevronDown'}
                    className="w-5 h-5 text-white/60"
                  />
                </button>
                
                {openFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-white/80">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="text-white/60 mb-4">Still have questions?</p>
            <Link to="/contact" className="text-[#5E6AD2] hover:text-[#4A5AC0] transition-colors font-medium">
              Contact our sales team →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-[#5E6AD2] to-[#4A5AC0]">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who trust DroneMap for their aerial surveying needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-[#5E6AD2] rounded-xl font-semibold hover:bg-gray-100 transition-all active:scale-95">
              Start Free Trial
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

export default Pricing;