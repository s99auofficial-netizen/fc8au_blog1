
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Games from './components/Games';
import Pokies from './components/Pokies';
import Promotions from './components/Promotions';
import LiveCasino from './components/LiveCasino';
import Sports from './components/Sports';
import Blog from './components/Blog';
import LiveTransactions from './components/LiveTransactions';
import Partners from './components/Partners';
import Footer from './components/Footer';
import PlayersReview from './components/PlayersReview';

const HomePage = () => {
  useEffect(() => {
    // Add smooth scrolling behavior for anchor links
    const handleAnchorClick = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const targetId = target.getAttribute('href')?.substring(1);
        if (targetId) {
          const targetElement = document.getElementById(targetId);
          if (targetElement) {
            targetElement.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <>
      {/* Semantic HTML Structure */}
      <header>
        <Navbar />
      </header>
      
      <main className="min-h-screen bg-[#0a0e27]">
        {/* Hero Section with H1 */}
        <section>
          <Hero />
        </section>
        
        {/* Features Section */}
        <section>
          <Features />
        </section>
        
        {/* Games Section */}
        <section>
          <Games />
        </section>
        
        {/* Promotions Section */}
        <section>
          <Promotions />
        </section>
        
        {/* Pokies Section */}
        <section>
          <Pokies />
        </section>
        
        {/* Live Casino Section */}
        <section>
          <LiveCasino />
        </section>
        
        {/* Sports Section */}
        <section>
          <Sports />
        </section>
        
        {/* Players Review Section */}
        <section>
          <PlayersReview />
        </section>
        
        {/* Live Transactions Section */}
        <section>
          <LiveTransactions />
        </section>
        
        {/* Blog Section */}
        <article>
          <Blog />
        </article>
        
        {/* Partners Section */}
        <section>
          <Partners />
        </section>
      </main>
      
      <footer>
        <Footer />
      </footer>
    </>
  );
};

export default HomePage;
