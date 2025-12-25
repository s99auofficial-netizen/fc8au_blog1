
const Footer = () => {
  return (
    <footer className="bg-[#0a0e27] text-white py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-[#00d4ff] to-[#0099cc] rounded-lg flex items-center justify-center mr-3">
                <i className="ri-trophy-line text-white text-xl"></i>
              </div>
              <span className="text-2xl font-bold">FC8AU</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Australia's premier online casino destination offering the best pokies, live casino games, and sports betting experience.
            </p>
            <div className="flex space-x-4">
              <a href="https://t.ly/mBD_v" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#00d4ff] transition-colors duration-300">
                <i className="ri-facebook-fill text-xl"></i>
              </a>
              <a href="https://t.ly/mBD_v" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#00d4ff] transition-colors duration-300">
                <i className="ri-twitter-fill text-xl"></i>
              </a>
              <a href="https://t.ly/mBD_v" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#00d4ff] transition-colors duration-300">
                <i className="ri-instagram-line text-xl"></i>
              </a>
              <a href="https://t.ly/mBD_v" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#00d4ff] transition-colors duration-300">
                <i className="ri-youtube-fill text-xl"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#games" className="text-gray-400 hover:text-[#00d4ff] transition-colors duration-300 text-sm">Casino Games</a></li>
              <li><a href="#pokies" className="text-gray-400 hover:text-[#00d4ff] transition-colors duration-300 text-sm">Pokies</a></li>
              <li><a href="#live-casino" className="text-gray-400 hover:text-[#00d4ff] transition-colors duration-300 text-sm">Live Casino</a></li>
              <li><a href="#sports" className="text-gray-400 hover:text-[#00d4ff] transition-colors duration-300 text-sm">Sports Betting</a></li>
              <li><a href="#promotions" className="text-gray-400 hover:text-[#00d4ff] transition-colors duration-300 text-sm">Promotions</a></li>
              <li><a href="#blog" className="text-gray-400 hover:text-[#00d4ff] transition-colors duration-300 text-sm">Gaming Blog &amp; News</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Support</h3>
            <ul className="space-y-2">
              <li>
                <a href="/help" className="text-gray-400 hover:text-[#00d4ff] transition-colors duration-300 text-sm">
                  Help Center
                </a>
              </li>
              <li>
                <a href="/support#faq" className="text-gray-400 hover:text-[#00d4ff] transition-colors duration-300 text-sm">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <a href="/support#terms" className="text-gray-400 hover:text-[#00d4ff] transition-colors duration-300 text-sm">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="/support#privacy" className="text-gray-400 hover:text-[#00d4ff] transition-colors duration-300 text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/support#responsible-gaming" className="text-gray-400 hover:text-[#00d4ff] transition-colors duration-300 text-sm">
                  Responsible Gaming
                </a>
              </li>
              <li>
                <a href="/support#payment-methods" className="text-gray-400 hover:text-[#00d4ff] transition-colors duration-300 text-sm">
                  Payment Methods
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <i className="ri-customer-service-2-line text-[#00d4ff] mr-3"></i>
                <span className="text-gray-400 text-sm">24/7 Live Support</span>
              </div>
              <div className="flex items-center">
                <i className="ri-mail-line text-[#00d4ff] mr-3"></i>
                <span className="text-gray-400 text-sm">support@fc8au.com</span>
              </div>
              <div className="flex items-center">
                <i className="ri-phone-line text-[#00d4ff] mr-3"></i>
                <span className="text-gray-400 text-sm">1800 FC8 AUS</span>
              </div>
              <div className="flex items-center">
                <i className="ri-time-line text-[#00d4ff] mr-3"></i>
                <span className="text-gray-400 text-sm">Available 24/7</span>
              </div>
            </div>
            <div className="mt-4">
              <a
                href="https://t.ly/mBD_v"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#00d4ff] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#0099cc] transition-colors duration-300 text-sm whitespace-nowrap inline-block"
              >
                Contact Support
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 FC8AU. All rights reserved. Licensed and regulated gaming operator.
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <i className="ri-shield-check-line text-[#00d4ff]"></i>
              <span className="text-gray-400 text-sm">Secure Gaming</span>
            </div>
            <div className="flex items-center space-x-2">
              <i className="ri-award-line text-[#00d4ff]"></i>
              <span className="text-gray-400 text-sm">Licensed Operator</span>
            </div>
            <a 
              href="https://readdy.ai/?origin=logo" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-500 hover:text-[#00d4ff] transition-colors duration-300 text-xs"
            >
              Website Builder
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
