
import { useState } from 'react';

const PaymentMethods = () => {
  const [activeTab, setActiveTab] = useState('deposit');

  const depositMethods = [
    {
      id: 1,
      name: 'Bank Cards',
      types: ['Visa', 'Mastercard'],
      minAmount: '$10',
      maxAmount: '$5,000',
      processingTime: 'Instant',
      fees: 'Free',
      icon: 'ri-bank-card-line',
      popular: true
    },
    {
      id: 2,
      name: 'Bank Transfer',
      types: ['Direct Bank Transfer'],
      minAmount: '$20',
      maxAmount: '$10,000',
      processingTime: '1-2 Business Days',
      fees: 'Free',
      icon: 'ri-bank-line',
      popular: false
    },
    {
      id: 3,
      name: 'E-Wallets',
      types: ['PayPal', 'Skrill', 'Neteller'],
      minAmount: '$10',
      maxAmount: '$3,000',
      processingTime: 'Instant',
      fees: 'Free',
      icon: 'ri-wallet-3-line',
      popular: true
    },
    {
      id: 4,
      name: 'Prepaid Cards',
      types: ['Paysafecard'],
      minAmount: '$10',
      maxAmount: '$1,000',
      processingTime: 'Instant',
      fees: 'Free',
      icon: 'ri-gift-card-line',
      popular: false
    },
    {
      id: 5,
      name: 'Cryptocurrency',
      types: ['Bitcoin', 'Ethereum', 'Litecoin'],
      minAmount: '$20',
      maxAmount: 'Unlimited',
      processingTime: '10-30 Minutes',
      fees: 'Network Fees',
      icon: 'ri-bit-coin-line',
      popular: true
    }
  ];

  const withdrawalMethods = [
    {
      id: 1,
      name: 'Bank Transfer',
      minAmount: '$50',
      maxAmount: '$10,000',
      processingTime: '1-5 Business Days',
      fees: 'Free',
      icon: 'ri-bank-line'
    },
    {
      id: 2,
      name: 'E-Wallets',
      minAmount: '$20',
      maxAmount: '$5,000',
      processingTime: '2-24 Hours',
      fees: 'Free',
      icon: 'ri-wallet-3-line'
    },
    {
      id: 3,
      name: 'Cryptocurrency',
      minAmount: '$50',
      maxAmount: 'Unlimited',
      processingTime: '30 Minutes - 2 Hours',
      fees: 'Network Fees',
      icon: 'ri-bit-coin-line'
    }
  ];

  const securityFeatures = [
    {
      title: 'SSL Encryption',
      description: 'All transactions protected by 256-bit SSL encryption',
      icon: 'ri-shield-check-line'
    },
    {
      title: 'PCI Compliant',
      description: 'Complies with Payment Card Industry Data Security Standards',
      icon: 'ri-verified-badge-line'
    },
    {
      title: 'Identity Verification',
      description: 'Strict KYC processes ensure account security',
      icon: 'ri-user-search-line'
    },
    {
      title: 'Anti-Money Laundering',
      description: 'AML compliance monitoring all financial transactions',
      icon: 'ri-eye-line'
    }
  ];

  return (
    <div id="payment-methods" className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Payment Methods</h2>
          <p className="text-xl text-gray-600">
            Secure, fast, and convenient payment options
          </p>
        </div>

        {/* Security Banner */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-6 mb-8 text-white">
          <div className="flex items-center justify-center text-center">
            <i className="ri-shield-check-line text-3xl mr-4"></i>
            <div>
              <h3 className="text-xl font-bold mb-2">100% Security Guarantee</h3>
              <p className="opacity-90">All payments are protected by bank-level security encryption</p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-sm border border-gray-200">
            <button
              onClick={() => setActiveTab('deposit')}
              className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 whitespace-nowrap ${
                activeTab === 'deposit'
                  ? 'bg-[#00d4ff] text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Deposit Methods
            </button>
            <button
              onClick={() => setActiveTab('withdrawal')}
              className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 whitespace-nowrap ${
                activeTab === 'withdrawal'
                  ? 'bg-[#00d4ff] text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Withdrawal Methods
            </button>
          </div>
        </div>

        {/* Payment Methods */}
        {activeTab === 'deposit' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {depositMethods.map((method) => (
              <div key={method.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-lg transition-shadow duration-300 relative">
                {method.popular && (
                  <div className="absolute -top-3 left-4">
                    <span className="bg-[#00d4ff] text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Popular
                    </span>
                  </div>
                )}
                
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-[#00d4ff]/10 rounded-full flex items-center justify-center mr-4">
                    <i className={`${method.icon} text-[#00d4ff] text-xl`}></i>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{method.name}</h3>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Supported Types:</span>
                    <span className="font-semibold text-gray-900">{method.types.join(', ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Min Amount:</span>
                    <span className="font-semibold text-gray-900">{method.minAmount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Max Amount:</span>
                    <span className="font-semibold text-gray-900">{method.maxAmount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Processing Time:</span>
                    <span className="font-semibold text-green-600">{method.processingTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fees:</span>
                    <span className="font-semibold text-gray-900">{method.fees}</span>
                  </div>
                </div>

                <a
                  href="https://fc8au.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#00d4ff] text-white py-2 rounded-lg font-semibold hover:bg-[#0099cc] transition-colors duration-300 mt-4 block text-center whitespace-nowrap"
                >
                  Deposit Now
                </a>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'withdrawal' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {withdrawalMethods.map((method) => (
              <div key={method.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-[#00d4ff]/10 rounded-full flex items-center justify-center mr-4">
                    <i className={`${method.icon} text-[#00d4ff] text-xl`}></i>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{method.name}</h3>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Min Amount:</span>
                    <span className="font-semibold text-gray-900">{method.minAmount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Max Amount:</span>
                    <span className="font-semibold text-gray-900">{method.maxAmount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Processing Time:</span>
                    <span className="font-semibold text-green-600">{method.processingTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fees:</span>
                    <span className="font-semibold text-gray-900">{method.fees}</span>
                  </div>
                </div>

                <a
                  href="https://fc8au.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#00d4ff] text-white py-2 rounded-lg font-semibold hover:bg-[#0099cc] transition-colors duration-300 mt-4 block text-center whitespace-nowrap"
                >
                  Request Withdrawal
                </a>
              </div>
            ))}
          </div>
        )}

        {/* Security Features */}
        <div className="bg-white rounded-xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Security Features</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {securityFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className={`${feature.icon} text-green-600 text-2xl`}></i>
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h4>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Important Notes */}
        <div className="bg-yellow-50 rounded-xl p-6 mt-8 border border-yellow-200">
          <h4 className="text-lg font-semibold text-yellow-800 mb-4 flex items-center">
            <i className="ri-information-line text-yellow-600 mr-3"></i>
            Important Reminders
          </h4>
          <div className="grid md:grid-cols-2 gap-4">
            <ul className="text-yellow-700 space-y-2 text-sm">
              <li>• First-time withdrawals require identity verification completion</li>
              <li>• Withdrawals can only be made to accounts in your own name</li>
              <li>• Some payment methods may require additional verification</li>
            </ul>
            <ul className="text-yellow-700 space-y-2 text-sm">
              <li>• Processing times may be extended due to bank holidays</li>
              <li>• Large transactions may require additional review time</li>
              <li>• Contact customer service if you have any questions</li>
            </ul>
          </div>
        </div>

        {/* Contact Support */}
        <div className="text-center mt-12">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Need Payment Help?</h3>
          <p className="text-gray-600 mb-6">
            Our payment specialist team is available to resolve any issues
          </p>
          <a
            href="https://fc8au.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#00d4ff] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#0099cc] transition-colors duration-300 whitespace-nowrap"
          >
            Contact Payment Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethods;
