
const Privacy = () => {
  const sections = [
    {
      id: 1,
      title: 'Information Collection',
      icon: 'ri-shield-user-line',
      content: 'We collect personal information including: basic information provided during registration (name, email, phone), identity verification documents, transaction records, device information, and usage behavior data. This information is only used to provide services and ensure platform security.'
    },
    {
      id: 2,
      title: 'Information Usage',
      icon: 'ri-settings-3-line',
      content: 'Your personal information is used for: account management and identity verification, processing deposits and withdrawals, providing customer support, sending important notifications, preventing fraudulent activities, improving service quality, and complying with legal requirements.'
    },
    {
      id: 3,
      title: 'Information Sharing',
      icon: 'ri-share-line',
      content: 'We do not sell your personal information. We only share information in the following circumstances: with your explicit consent, legal requirements, cooperation with trusted service providers (such as payment processors), and protecting our and users\' legitimate interests.'
    },
    {
      id: 4,
      title: 'Data Security',
      icon: 'ri-lock-2-line',
      content: 'We employ industry-standard security measures to protect your data: SSL encrypted transmission, secure server storage, regular security audits, access control, and employee confidentiality agreements. However, please note that no system is 100% secure.'
    },
    {
      id: 5,
      title: 'Cookies Usage',
      icon: 'ri-cookie-line',
      content: 'We use cookies to: remember your login status, personalize your experience, analyze website usage, and provide relevant advertisements. You can control cookies through browser settings, but this may affect website functionality.'
    },
    {
      id: 6,
      title: 'Your Rights',
      icon: 'ri-user-settings-line',
      content: 'You have the right to: view and update personal information, delete account and data, limit information processing, data portability, and withdraw consent. To exercise these rights, please contact our customer service team.'
    },
    {
      id: 7,
      title: 'Data Retention',
      icon: 'ri-time-line',
      content: 'We retain your data according to legal requirements and business needs. Generally: active account data is retained during the account\'s existence, closed account data is retained for 7 years, and certain records may be retained longer due to regulatory requirements.'
    },
    {
      id: 8,
      title: 'Policy Updates',
      icon: 'ri-refresh-line',
      content: 'We may periodically update our privacy policy. Significant changes will be communicated via email or website announcements. Continued use of the service indicates acceptance of the updated policy. We recommend regularly checking this page.'
    }
  ];

  return (
    <div id="privacy" className="bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h2>
          <p className="text-xl text-gray-600">
            We are committed to protecting your privacy and personal information security
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Last updated: December 2024
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-white rounded-xl p-6 mb-8 shadow-sm border border-gray-200">
          <div className="flex items-start">
            <i className="ri-shield-check-line text-3xl text-[#00d4ff] mr-4 mt-1"></i>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Our Commitment</h3>
              <p className="text-gray-700 leading-relaxed">
                FC8AU understands the importance of personal information and we promise to strictly protect your privacy, collect and use your information only when necessary,
                and implement advanced security measures to ensure data safety. This privacy policy details how we collect, use, store, and protect your personal information.
              </p>
            </div>
          </div>
        </div>

        {/* Privacy Sections */}
        <div className="grid gap-6">
          {sections.map((section) => (
            <div key={section.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <div className="w-12 h-12 bg-[#00d4ff]/10 rounded-full flex items-center justify-center mr-4">
                  <i className={`${section.icon} text-[#00d4ff] text-xl`}></i>
                </div>
                <span>{section.id}. {section.title}</span>
              </h3>
              <p className="text-gray-700 leading-relaxed ml-16">
                {section.content}
              </p>
            </div>
          ))}
        </div>

        {/* Data Types */}
        <div className="bg-white rounded-xl p-6 mt-8 shadow-sm border border-gray-200">
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <i className="ri-database-2-line text-[#00d4ff] text-2xl mr-3"></i>
            Types of Information We Collect
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-800">Personal Identity Information</h4>
              <ul className="text-gray-600 space-y-1 text-sm">
                <li>• Name and contact details</li>
                <li>• Date of birth and age verification</li>
                <li>• Identity documentation</li>
                <li>• Address information</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-800">Technical Information</h4>
              <ul className="text-gray-600 space-y-1 text-sm">
                <li>• IP address and device information</li>
                <li>• Browser type and version</li>
                <li>• Visit times and page viewing records</li>
                <li>• Cookies and similar technologies</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-gradient-to-r from-[#00d4ff] to-[#0099cc] rounded-xl p-8 mt-8 text-center text-white">
          <i className="ri-customer-service-2-line text-4xl mb-4"></i>
          <h3 className="text-2xl font-bold mb-4">Privacy Questions & Inquiries</h3>
          <p className="text-lg mb-6 opacity-90">
            If you have any questions about our privacy policy or need to exercise your rights
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://fc8au.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#00d4ff] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 whitespace-nowrap"
            >
              Contact Data Protection Officer
            </a>
            <a
              href="https://fc8au.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#00d4ff] transition-colors duration-300 whitespace-nowrap"
            >
              Submit Privacy Request
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
