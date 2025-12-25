
import { useState } from 'react';

const HelpCenter = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Issues', icon: 'ri-question-line' },
    { id: 'account', name: 'Account Management', icon: 'ri-user-line' },
    { id: 'payments', name: 'Payment Related', icon: 'ri-bank-card-line' },
    { id: 'games', name: 'Game Guide', icon: 'ri-gamepad-line' },
    { id: 'technical', name: 'Technical Support', icon: 'ri-settings-line' }
  ];

  const helpArticles = [
    {
      id: 1,
      category: 'account',
      title: 'How to Create a New Account?',
      content: 'Creating an FC8AU account is simple - just click the register button and fill in your basic information to start playing.',
      tags: ['Registration', 'New User', 'Account']
    },
    {
      id: 2,
      category: 'account',
      title: 'Forgot Your Password?',
      content: 'Click the "Forgot Password" link on the login page, enter your email address, and we\'ll send you a password reset link.',
      tags: ['Password', 'Reset', 'Login']
    },
    {
      id: 3,
      category: 'account',
      title: 'How to Verify My Account?',
      content: 'Account verification is required for security. Upload your ID document and proof of address through your account settings.',
      tags: ['Verification', 'KYC', 'Security']
    },
    {
      id: 4,
      category: 'account',
      title: 'How to Update Profile Information?',
      content: 'Login to your account, go to Profile Settings, and update your personal information as needed.',
      tags: ['Profile', 'Update', 'Settings']
    },
    {
      id: 5,
      category: 'payments',
      title: 'What Deposit Methods Are Supported?',
      content: 'FC8AU supports multiple secure and convenient payment methods including bank cards, e-wallets, and cryptocurrencies.',
      tags: ['Deposit', 'Payment', 'Bank Card']
    },
    {
      id: 6,
      category: 'payments',
      title: 'How Long Do Withdrawals Take?',
      content: 'Most withdrawal requests are processed within 24 hours, with specific times depending on the payment method.',
      tags: ['Withdrawal', 'Time', 'Processing']
    },
    {
      id: 7,
      category: 'payments',
      title: 'Are There Any Deposit Fees?',
      content: 'FC8AU does not charge any fees for deposits. However, your payment provider may apply their own charges.',
      tags: ['Fees', 'Deposit', 'Charges']
    },
    {
      id: 8,
      category: 'payments',
      title: 'What is the Minimum Deposit Amount?',
      content: 'The minimum deposit amount varies by payment method, typically starting from $10 AUD.',
      tags: ['Minimum', 'Deposit', 'Amount']
    },
    {
      id: 9,
      category: 'games',
      title: 'How to Start Playing Pokies Games?',
      content: 'Choose your favorite pokies game, set your bet amount, then click the spin button to start playing.',
      tags: ['Pokies', 'Games', 'Betting']
    },
    {
      id: 10,
      category: 'games',
      title: 'What Are RTP and Volatility?',
      content: 'RTP (Return to Player) shows the percentage returned to players over time. Volatility indicates how often and how much games pay out.',
      tags: ['RTP', 'Volatility', 'Game Theory']
    },
    {
      id: 11,
      category: 'games',
      title: 'How Do Progressive Jackpots Work?',
      content: 'Progressive jackpots grow with each bet placed until someone wins. The jackpot then resets to a base amount.',
      tags: ['Progressive', 'Jackpot', 'Winning']
    },
    {
      id: 12,
      category: 'games',
      title: 'Can I Play Games for Free?',
      content: 'Yes! Most games offer a demo mode where you can play with virtual credits to practice before playing with real money.',
      tags: ['Demo', 'Free Play', 'Practice']
    },
    {
      id: 13,
      category: 'technical',
      title: 'What to Do If Games Load Slowly?',
      content: 'Please check your network connection, clear your browser cache, or try accessing with a different browser.',
      tags: ['Loading', 'Slow', 'Browser']
    },
    {
      id: 14,
      category: 'technical',
      title: 'Mobile App Not Working Properly?',
      content: 'Try updating the app to the latest version, restart your device, or reinstall the application.',
      tags: ['Mobile', 'App', 'Troubleshooting']
    },
    {
      id: 15,
      category: 'technical',
      title: 'Browser Compatibility Issues?',
      content: 'FC8AU works best with Chrome, Firefox, Safari, and Edge. Make sure your browser is updated to the latest version.',
      tags: ['Browser', 'Compatibility', 'Update']
    },
    {
      id: 16,
      category: 'technical',
      title: 'Connection Timeout Errors?',
      content: 'Check your internet connection stability. If the problem persists, try switching to a different network or contact support.',
      tags: ['Connection', 'Timeout', 'Network']
    }
  ];

  const filteredArticles = helpArticles.filter(article => {
    const matchesCategory = activeCategory === 'all' || article.category === activeCategory;
    const matchesSearch = searchTerm === '' || 
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Help Center</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find the answers you need with our comprehensive help and support resources
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <input
              type="text"
              placeholder="Search help articles..."
              className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00d4ff] focus:border-transparent text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <i className="ri-search-line absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center px-6 py-3 rounded-full transition-all duration-300 whitespace-nowrap ${
                activeCategory === category.id
                  ? 'bg-[#00d4ff] text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <i className={`${category.icon} mr-2`}></i>
              {category.name}
            </button>
          ))}
        </div>

        {/* Help Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <div key={article.id} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {article.title}
              </h3>
              <p className="text-gray-600 mb-4 text-sm">
                {article.content}
              </p>
              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag, index) => (
                  <span key={index} className="px-3 py-1 bg-[#00d4ff]/10 text-[#00d4ff] rounded-full text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-12">
            <i className="ri-search-line text-4xl text-gray-400 mb-4"></i>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No Related Content Found</h3>
            <p className="text-gray-500">Try searching with different keywords or browse by category</p>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-gradient-to-br from-[#00d4ff] to-[#0099cc] rounded-2xl p-6 text-white text-center">
            <i className="ri-message-3-line text-3xl mb-4"></i>
            <h3 className="text-lg font-bold mb-2">Live Chat</h3>
            <p className="text-sm opacity-90 mb-4">Get instant help from our support team</p>
            <a
              href="https://fc8au.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#00d4ff] px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 whitespace-nowrap inline-block"
            >
              Start Chat
            </a>
          </div>

          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 text-white text-center">
            <i className="ri-mail-line text-3xl mb-4"></i>
            <h3 className="text-lg font-bold mb-2">Email Support</h3>
            <p className="text-sm opacity-90 mb-4">Send us your questions via email</p>
            <a
              href="https://fc8au.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white px-6 py-2 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors duration-300 whitespace-nowrap inline-block"
            >
              Email Us
            </a>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white text-center">
            <i className="ri-phone-line text-3xl mb-4"></i>
            <h3 className="text-lg font-bold mb-2">Phone Support</h3>
            <p className="text-sm opacity-90 mb-4">Call us for immediate assistance</p>
            <a
              href="https://fc8au.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-green-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 whitespace-nowrap inline-block"
            >
              Call Now
            </a>
          </div>
        </div>

        {/* Contact Support CTA */}
        <div className="bg-gradient-to-r from-[#00d4ff] to-[#0099cc] rounded-2xl p-8 mt-12 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Still Need Help?</h3>
          <p className="text-lg mb-6 opacity-90">
            Our customer service team is available 24/7 to assist you with any questions or concerns
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://fc8au.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#00d4ff] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 whitespace-nowrap"
            >
              Contact Support
            </a>
            <a
              href="https://fc8au.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#00d4ff] transition-colors duration-300 whitespace-nowrap"
            >
              Register Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
