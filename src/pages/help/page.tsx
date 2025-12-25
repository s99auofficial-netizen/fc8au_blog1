
import { useEffect } from 'react';
import HelpCenter from './components/HelpCenter';
import Navbar from '../home/components/Navbar';
import Footer from '../home/components/Footer';

const HelpPage = () => {
  useEffect(() => {
    // Update page title and meta description for SEO
    document.title = 'Help Center - FC8AU | Customer Support & Gaming Guides';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Get instant help with FC8AU Help Center. Find answers to account management, payments, gaming guides, and technical support. 24/7 customer service available for Australian players.');
    }
    
    // Add canonical URL
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', 'https://fc8au.com/help');
    }
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <header>
        <Navbar />
      </header>
      
      <main className="pt-20">
        <h1 className="sr-only"><strong>FC8AU Help Center - Customer Support</strong></h1>
        <HelpCenter />
      </main>
      
      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default HelpPage;
