
import { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Smooth scroll function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    } else if (sectionId === 'home') {
      // Scroll to top of page for home
      window.scrollTo({ 
        top: 0, 
        behavior: 'smooth' 
      });
    }
    setIsMenuOpen(false); // Close mobile menu after clicking
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src="https://fc8au.com/media/1940994496d6609c9b1bc.png" 
              alt="FC8AU Logo" 
              className="h-12 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-white hover:text-[#00d4ff] transition-colors duration-300 font-medium whitespace-nowrap"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('games')}
              className="text-white hover:text-[#00d4ff] transition-colors duration-300 font-medium whitespace-nowrap"
            >
              Games
            </button>
            <button 
              onClick={() => scrollToSection('promotions')}
              className="text-white hover:text-[#00d4ff] transition-colors duration-300 font-medium whitespace-nowrap"
            >
              Promotions
            </button>
            <button 
              onClick={() => scrollToSection('pokies')}
              className="text-white hover:text-[#00d4ff] transition-colors duration-300 font-medium whitespace-nowrap"
            >
              Pokies
            </button>
            <button 
              onClick={() => scrollToSection('live-casino')}
              className="text-white hover:text-[#00d4ff] transition-colors duration-300 font-medium whitespace-nowrap"
            >
              Live Casino
            </button>
            <button 
              onClick={() => scrollToSection('sports')}
              className="text-white hover:text-[#00d4ff] transition-colors duration-300 font-medium whitespace-nowrap"
            >
              Sports
            </button>
            <button 
              onClick={() => scrollToSection('players-review')}
              className="text-white hover:text-[#00d4ff] transition-colors duration-300 font-medium whitespace-nowrap"
            >
              Reviews
            </button>
          </div>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <a 
              href="https://t.ly/mBD_v"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#00d4ff] font-medium px-6 py-2 rounded-lg border border-white/20 hover:border-[#00d4ff]/50 transition-all duration-300 whitespace-nowrap cursor-pointer"
            >
              Login
            </a>
            <a 
              href="https://t.ly/mBD_v"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] hover:from-[#00b8e6] hover:to-[#0052cc] text-white font-bold px-6 py-2 rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer"
            >
              Register
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-white p-2"
          >
            <i className={`text-2xl ${isMenuOpen ? 'ri-close-line' : 'ri-menu-line'}`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-sm border-t border-white/10">
            <div className="px-6 py-4 space-y-4">
              <button 
                onClick={() => {
                  scrollToSection('home');
                  setIsMenuOpen(false);
                }}
                className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-300 w-full text-left whitespace-nowrap"
              >
                Home
              </button>
              <button 
                onClick={() => {
                  scrollToSection('games');
                  setIsMenuOpen(false);
                }}
                className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-300 w-full text-left whitespace-nowrap"
              >
                Games
              </button>
              <button 
                onClick={() => {
                  scrollToSection('promotions');
                  setIsMenuOpen(false);
                }}
                className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-300 w-full text-left whitespace-nowrap"
              >
                Promotions
              </button>
              <button 
                onClick={() => {
                  scrollToSection('pokies');
                  setIsMenuOpen(false);
                }}
                className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-300 w-full text-left whitespace-nowrap"
              >
                Pokies
              </button>
              <button 
                onClick={() => {
                  scrollToSection('live-casino');
                  setIsMenuOpen(false);
                }}
                className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-300 w-full text-left whitespace-nowrap"
              >
                Live Casino
              </button>
              <button 
                onClick={() => {
                  scrollToSection('sports');
                  setIsMenuOpen(false);
                }}
                className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-300 w-full text-left whitespace-nowrap"
              >
                Sports
              </button>
              <button 
                onClick={() => {
                  scrollToSection('players-review');
                  setIsMenuOpen(false);
                }}
                className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-300 w-full text-left whitespace-nowrap"
              >
                Reviews
              </button>
              <div className="pt-4 border-t border-white/10 space-y-3">
                <a 
                  href="https://t.ly/mBD_v"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-white hover:text-[#00d4ff] font-medium px-4 py-2 rounded-lg border border-white/20 hover:border-[#00d4ff]/50 transition-all duration-300 cursor-pointer text-center"
                >
                  Login
                </a>
                <a 
                  href="https://t.ly/mBD_v"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-gradient-to-r from-[#00d4ff] to-[#0066ff] hover:from-[#00b8e6] hover:to-[#0052cc] text-white font-bold px-4 py-2 rounded-lg transition-all duration-300 cursor-pointer text-center"
                >
                  Register
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
