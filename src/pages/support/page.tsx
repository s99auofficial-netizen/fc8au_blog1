
import { useState, useEffect } from 'react';
import FAQ from './components/FAQ';
import Terms from './components/Terms';
import Privacy from './components/Privacy';
import ResponsibleGaming from './components/ResponsibleGaming';
import PaymentMethods from './components/PaymentMethods';

const SupportPage = () => {
  const [activeSection, setActiveSection] = useState('faq');

  const sections = [
    { id: 'faq', title: 'FAQ', icon: 'ri-question-line' },
    { id: 'terms', title: 'Terms of Service', icon: 'ri-file-list-3-line' },
    { id: 'privacy', title: 'Privacy Policy', icon: 'ri-shield-user-line' },
    { id: 'responsible-gaming', title: 'Responsible Gaming', icon: 'ri-shield-check-line' },
    { id: 'payment-methods', title: 'Payment Methods', icon: 'ri-bank-card-line' }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  useEffect(() => {
    // Update page title and meta description for SEO
    document.title = 'Support Center - FC8AU | FAQ, Terms, Privacy & Responsible Gaming';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'FC8AU Support Center - Find answers in our FAQ, read Terms of Service, Privacy Policy, Responsible Gaming guidelines, and Payment Methods. Complete support for Australian online casino players.');
    }
    
    // Add canonical URL
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', 'https://fc8au.com/support');
    }
    
    // Handle hash navigation
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1);
      if (hash && sections.find(s => s.id === hash)) {
        setTimeout(() => scrollToSection(hash), 100);
      }
    };

    // Check initial hash
    handleHashChange();
    
    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900"><strong>FC8AU Support Center</strong></h1>
            </div>
            <a
              href="/"
              className="text-[#00d4ff] hover:text-[#0099cc] font-medium transition-colors duration-300"
              rel="nofollow"
            >
              ← Back to Home
            </a>
          </div>
          
          {/* Navigation */}
          <nav className="flex space-x-1 pb-4 overflow-x-auto" aria-label="Support sections">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(section.id);
                }}
                className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors duration-300 ${
                  activeSection === section.id
                    ? 'bg-[#00d4ff] text-white'
                    : 'text-gray-600 hover:text-[#00d4ff] hover:bg-[#00d4ff]/10'
                }`}
                aria-current={activeSection === section.id ? 'page' : undefined}
              >
                <i className={`${section.icon} mr-2`} aria-hidden="true"></i>
                {section.title}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-full">
        <FAQ />
        <Terms />
        <Privacy />
        <ResponsibleGaming />
        <PaymentMethods />
      </main>
    </div>
  );
};

export default SupportPage;
