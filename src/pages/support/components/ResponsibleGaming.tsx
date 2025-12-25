
import { useState } from 'react';

const ResponsibleGaming = () => {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  const tools = [
    {
      id: 'deposit-limit',
      title: 'Deposit Limits',
      description: 'Set daily, weekly, or monthly deposit limits',
      icon: 'ri-wallet-3-line'
    },
    {
      id: 'session-limit',
      title: 'Session Time Limits',
      description: 'Control the duration of individual gaming sessions',
      icon: 'ri-time-line'
    },
    {
      id: 'loss-limit',
      title: 'Loss Limits',
      description: 'Set maximum acceptable loss amounts',
      icon: 'ri-shield-line'
    },
    {
      id: 'self-exclusion',
      title: 'Self-Exclusion',
      description: 'Temporarily or permanently suspend account access',
      icon: 'ri-forbid-line'
    }
  ];

  const warningSignsData = [
    'Gaming longer than expected',
    'Borrowing money to gamble',
    'Neglecting work or family responsibilities',
    'Trying to chase losses',
    'Lying about gambling results',
    'Emotions severely affected by game outcomes',
    'Unable to control gambling urges',
    'Financial difficulties due to gambling'
  ];

  const helpResources = [
    {
      name: 'Gambling Help Online',
      description: 'Official Australian gambling help service',
      phone: '1800 858 858',
      website: 'https://gamblinghelponline.org.au',
      available: '24/7'
    },
    {
      name: 'Lifeline Australia',
      description: 'Crisis support and suicide prevention service',
      phone: '13 11 14',
      website: 'https://lifeline.org.au',
      available: '24/7'
    },
    {
      name: 'Gambler\'s Help',
      description: 'Professional gambling problem counseling service',
      phone: '1800 156 789',
      website: 'https://gamblershelp.com.au',
      available: 'Monday-Friday 9AM-5PM'
    }
  ];

  return (
    <div id="responsible-gaming" className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Responsible Gaming</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are committed to providing a safe and responsible gaming environment, helping you maintain healthy gaming habits
          </p>
        </div>

        {/* Key Message */}
        <div className="bg-green-50 rounded-xl p-6 mb-12 border-l-4 border-green-500">
          <div className="flex items-start">
            <i className="ri-heart-pulse-line text-3xl text-green-600 mr-4 mt-1"></i>
            <div>
              <h3 className="text-lg font-semibold text-green-800 mb-2">Gaming Should Be Entertainment</h3>
              <p className="text-green-700 leading-relaxed">
                Gambling should be a form of entertainment, not a way to solve financial problems or make money. Always play within your means,
                set budgets and stick to them strictly. If you find yourself unable to control your gaming behavior, please seek help immediately.
              </p>
            </div>
          </div>
        </div>

        {/* Self-Control Tools */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Self-Control Tools</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tools.map((tool) => (
              <div 
                key={tool.id}
                className={`bg-gray-50 rounded-xl p-6 cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  selectedTool === tool.id ? 'ring-2 ring-[#00d4ff] bg-[#00d4ff]/5' : ''
                }`}
                onClick={() => setSelectedTool(selectedTool === tool.id ? null : tool.id)}
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#00d4ff]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className={`${tool.icon} text-[#00d4ff] text-2xl`}></i>
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">{tool.title}</h4>
                  <p className="text-gray-600 text-sm">{tool.description}</p>
                  
                  {selectedTool === tool.id && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <a
                        href="https://fc8au.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#00d4ff] text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-[#0099cc] transition-colors duration-300 whitespace-nowrap"
                      >
                        Set Limits
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Warning Signs */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-red-50 rounded-xl p-6 border border-red-200">
            <h3 className="text-xl font-bold text-red-800 mb-6 flex items-center">
              <i className="ri-alert-line text-2xl mr-3"></i>
              Problem Gambling Warning Signs
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {warningSignsData.map((sign, index) => (
                <div key={index} className="flex items-center text-red-700">
                  <i className="ri-checkbox-circle-line text-red-600 mr-3"></i>
                  <span className="text-sm">{sign}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
            <h3 className="text-xl font-bold text-blue-800 mb-6 flex items-center">
              <i className="ri-lightbulb-line text-2xl mr-3"></i>
              Healthy Gaming Tips
            </h3>
            <div className="space-y-3">
              <div className="flex items-start text-blue-700">
                <i className="ri-check-line text-blue-600 mr-3 mt-1"></i>
                <span className="text-sm">Set time and money budgets and stick to them strictly</span>
              </div>
              <div className="flex items-start text-blue-700">
                <i className="ri-check-line text-blue-600 mr-3 mt-1"></i>
                <span className="text-sm">Don't gamble when emotionally unstable</span>
              </div>
              <div className="flex items-start text-blue-700">
                <i className="ri-check-line text-blue-600 mr-3 mt-1"></i>
                <span className="text-sm">Take regular breaks and maintain life balance</span>
              </div>
              <div className="flex items-start text-blue-700">
                <i className="ri-check-line text-blue-600 mr-3 mt-1"></i>
                <span className="text-sm">Don't chase losses, accept game outcomes</span>
              </div>
              <div className="flex items-start text-blue-700">
                <i className="ri-check-line text-blue-600 mr-3 mt-1"></i>
                <span className="text-sm">Maintain open communication with friends and family</span>
              </div>
              <div className="flex items-start text-blue-700">
                <i className="ri-check-line text-blue-600 mr-3 mt-1"></i>
                <span className="text-sm">Regularly evaluate your gaming habits</span>
              </div>
            </div>
          </div>
        </div>

        {/* Help Resources */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Get Help</h3>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {helpResources.map((resource, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">{resource.name}</h4>
                <p className="text-gray-600 text-sm mb-4">{resource.description}</p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <i className="ri-phone-line text-[#00d4ff] mr-2"></i>
                    <span className="font-semibold">{resource.phone}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <i className="ri-time-line text-gray-400 mr-2"></i>
                    <span>{resource.available}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Emergency Contact */}
          <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl p-8 text-center text-white">
            <i className="ri-phone-line text-4xl mb-4"></i>
            <h3 className="text-2xl font-bold mb-4">Need Immediate Help?</h3>
            <p className="text-lg mb-6 opacity-90">
              If you are experiencing a gambling-related crisis, please call the help hotline immediately
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:1800858858"
                className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 whitespace-nowrap"
              >
                Call 1800 858 858
              </a>
              <a
                href="https://fc8au.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors duration-300 whitespace-nowrap"
              >
                Online Counseling
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResponsibleGaming;
