import React, { useState, useEffect } from 'react';
import { Mail, Phone, Building2, Users, Wrench, Package, Menu, X, ChevronDown } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-cover bg-center bg-no-repeat bg-fixed" style={{ backgroundImage: "url('/v915-wit-001-a.jpg')" }}>
      {/* Dark Overlay with a neutral tint */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-md border-b border-slate-700/50 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <img src="/1692957927987.jpeg" alt="Rupesh Raj Logo" className="h-10 w-10" />
              <span className="text-white font-bold text-xl">Rupesh Raj</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'services', label: 'Services' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 py-2 text-sm font-medium transition-all duration-300 hover:text-blue-400 hover:shadow-lg hover:shadow-blue-400/20 ${
                    activeSection === item.id ? 'text-blue-400' : 'text-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-300 hover:text-blue-400 transition-colors"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/98 backdrop-blur-md border-t border-slate-700/50">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'services', label: 'Services' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left px-3 py-2 text-base font-medium transition-all duration-300 hover:text-blue-400 hover:bg-slate-800/50 rounded-md ${
                    activeSection === item.id ? 'text-blue-400 bg-slate-800/30' : 'text-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
              <span className="block hover:text-slate-300 transition-all duration-500 cursor-default transform hover:scale-105 inline-block hover:shadow-neon">
                Rupesh Raj
              </span>
            </h1>
            <div className="h-1 w-24 bg-gradient-to-r from-blue-400 to-slate-400 mx-auto mb-6 rounded-full"></div>
            <p className="text-xl md:text-2xl text-slate-300 mb-2">
              Founder & CEO
            </p>
            <p className="text-lg md:text-xl text-blue-400 font-semibold mb-8">
              Digi SteelYard Tech Private Limited
            </p>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Modernizing steel supply and fabrication services with innovative solutions and industry expertise
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => scrollToSection('about')}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-500 hover:to-blue-600 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 transform hover:scale-105"
            >
              Learn More
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 border-2 border-slate-400 text-slate-300 font-semibold rounded-lg hover:border-blue-400 hover:text-blue-400 hover:shadow-xl hover:shadow-blue-400/20 transition-all duration-300 transform hover:scale-105"
            >
              Get in Touch
            </button>
          </div>
          
          <div className="mt-16 animate-bounce">
            <ChevronDown className="h-8 w-8 text-slate-400 mx-auto" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">About</h2>
            <div className="h-1 w-16 bg-gradient-to-r from-blue-400 to-slate-400 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="bg-slate-800/50 backdrop-blur-md p-8 rounded-2xl border border-slate-700/50 hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300">
                <h3 className="text-2xl font-bold text-white mb-4">Professional Background</h3>
                <div className="space-y-4 text-slate-300">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-blue-300">Education</p>
                      <p>MBA, Manipal University Jaipur (2025)</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-blue-300">Experience</p>
                      <p>5+ years in Retail Steel Segment</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-blue-300">Mission</p>
                      <p>To modernize steel supply and fabrication services</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-slate-800/50 backdrop-blur-md p-8 rounded-2xl border border-slate-700/50 hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300">
                <h3 className="text-2xl font-bold text-white mb-4">Company Overview</h3>
                <div className="space-y-4 text-slate-300">
                  <div>
                    <h4 className="text-xl font-semibold text-blue-300 mb-2">Digi SteelYard Tech Private Limited</h4>
                    <p className="mb-4">Leading innovator in the building materials supply industry, specializing in comprehensive steel solutions.</p>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    <div className="flex items-center space-x-3">
                      <Building2 className="h-5 w-5 text-blue-400 flex-shrink-0" />
                      <span><strong>Industry:</strong> Building Materials Supply</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Users className="h-5 w-5 text-blue-400 flex-shrink-0" />
                      <span><strong>Focus:</strong> Steel distribution & fabrication</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h2>
            <div className="h-1 w-16 bg-gradient-to-r from-blue-400 to-slate-400 mx-auto rounded-full"></div>
            <p className="text-xl text-slate-300 mt-6 max-w-3xl mx-auto">
              Comprehensive steel solutions designed to meet modern construction and industrial needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Package,
                title: "Steel Supply",
                description: "Premium quality steel materials sourced from trusted suppliers with competitive pricing and reliable delivery schedules."
              },
              {
                icon: Wrench,
                title: "Fabrication",
                description: "Custom steel fabrication services using advanced techniques and quality craftsmanship for diverse project requirements."
              },
              {
                icon: Building2,
                title: "Allied Solutions",
                description: "Comprehensive support services including consultation, project planning, and technical assistance for optimal outcomes."
              }
            ].map((service, index) => (
              <div
                key={index}
                className="group bg-slate-800/50 backdrop-blur-md p-8 rounded-2xl border border-slate-700/50 transition-all duration-500 transform hover:scale-105 hover:shadow-neon"
              >
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-blue-600/30 rounded-2xl flex items-center justify-center group-hover:from-blue-400/30 group-hover:to-blue-500/40 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-blue-400/30">
                    <service.icon className="h-8 w-8 text-blue-400 group-hover:text-blue-300 transition-colors" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-300 leading-relaxed group-hover:text-slate-200 transition-colors">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Get In Touch</h2>
            <div className="h-1 w-16 bg-gradient-to-r from-blue-400 to-slate-400 mx-auto rounded-full"></div>
            <p className="text-xl text-slate-300 mt-6">
              Ready to discuss your steel supply and fabrication needs? Let's connect.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-800/50 backdrop-blur-md p-8 rounded-2xl border border-slate-700/50 hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                    <Mail className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Email</p>
                    <a 
                      href="mailto:mail.rupeshraj@gmail.com"
                      className="text-white hover:text-blue-400 transition-colors font-medium"
                    >
                      mail.rupeshraj@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                    <Phone className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Phone</p>
                    <a 
                      href="tel:+919801846515"
                      className="text-white hover:text-blue-400 transition-colors font-medium"
                    >
                      +91 9801846515
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-md p-8 rounded-2xl border border-slate-700/50 hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300">
              <h3 className="text-2xl font-bold text-white mb-6">Let's Connect</h3>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Whether you're looking for reliable steel supply, custom fabrication services, or comprehensive project solutions, we're here to help bring your vision to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="mailto:mail.rupeshraj@gmail.com"
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-500 hover:to-blue-600 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 transform hover:scale-105 text-center"
                >
                  Send Email
                </a>
                <a
                  href="tel:+919801846515"
                  className="flex-1 px-6 py-3 border-2 border-slate-400 text-slate-300 font-semibold rounded-lg hover:border-blue-400 hover:text-blue-400 hover:shadow-xl hover:shadow-blue-400/20 transition-all duration-300 transform hover:scale-105 text-center"
                >
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-700/50">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Building2 className="h-6 w-6 text-blue-400" />
            <span className="text-white font-semibold text-lg">Digi SteelYard Tech Private Limited</span>
          </div>
          <p className="text-slate-400">
            © 2024 Digi SteelYard Tech Private Limited. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm mt-2">
            Founded by Rupesh Raj - Modernizing Steel Supply & Fabrication
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;