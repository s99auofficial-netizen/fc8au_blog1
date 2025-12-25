
const Terms = () => {
  const sections = [
    {
      id: 1,
      title: 'Acceptance of Terms',
      content: 'By accessing and using the FC8AU website and services, you agree to comply with these Terms of Service. If you do not agree to these terms, please do not use our services.'
    },
    {
      id: 2,
      title: 'Account Registration',
      content: 'You must be at least 18 years old to register an account. All information provided during registration must be accurate, complete, and kept up to date. Each user may only have one account.'
    },
    {
      id: 3,
      title: 'Account Security',
      content: 'You are responsible for protecting your account security, including safeguarding your login credentials. If you discover any unusual account activity, please contact customer service immediately. We are not liable for account losses due to your negligence.'
    },
    {
      id: 4,
      title: 'Gaming Rules',
      content: 'All games must be played according to established rules. The use of any cheating methods or external software is prohibited. We have the right to investigate suspicious activities and take appropriate measures.'
    },
    {
      id: 5,
      title: 'Deposits & Withdrawals',
      content: 'All financial transactions must be made using accounts in your own name. We have the right to request identity verification documents. Withdrawals may take 1-5 business days to process, depending on the payment method.'
    },
    {
      id: 6,
      title: 'Bonus Terms',
      content: 'All bonuses have specific usage conditions and wagering requirements. Bonuses cannot be withdrawn directly and must meet corresponding conditions. We reserve the right to modify or cancel promotional activities.'
    },
    {
      id: 7,
      title: 'Responsible Gaming',
      content: 'We are committed to promoting responsible gaming behavior. If you believe you may have a gambling problem, please use our self-limitation tools or seek professional help.'
    },
    {
      id: 8,
      title: 'Intellectual Property',
      content: 'All content on the FC8AU website, including software, images, and text, is protected by intellectual property laws. Unauthorized copying, distribution, or modification is prohibited.'
    },
    {
      id: 9,
      title: 'Service Changes',
      content: 'We reserve the right to modify, suspend, or terminate services at any time. Significant changes will be communicated to users in advance. Continued use of the service indicates acceptance of modified terms.'
    },
    {
      id: 10,
      title: 'Dispute Resolution',
      content: 'Disputes arising from the use of this service will be resolved according to Australian law. Both parties should first attempt friendly negotiation, and if unsuccessful, will resolve through arbitration or court litigation.'
    }
  ];

  return (
    <div id="terms" className="bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h2>
          <p className="text-xl text-gray-600">
            Please carefully read the following terms and conditions
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Last updated: December 2024
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-[#00d4ff]/5 rounded-xl p-6 mb-8 border-l-4 border-[#00d4ff]">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Important Notice</h3>
          <p className="text-gray-700 leading-relaxed">
            These Terms of Service constitute a legally binding agreement between you and FC8AU. Using our services indicates that you have read, understood, and agree to comply with these terms.
            Please check this page regularly as we may update these terms.
          </p>
        </div>

        {/* Terms Sections */}
        <div className="space-y-8">
          {sections.map((section) => (
            <div key={section.id} className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-[#00d4ff] text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  {section.id}
                </span>
                {section.title}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {section.content}
              </p>
            </div>
          ))}
        </div>

        {/* Important Notes */}
        <div className="bg-yellow-50 rounded-xl p-6 mt-8 border border-yellow-200">
          <div className="flex items-start">
            <i className="ri-information-line text-2xl text-yellow-600 mr-3 mt-1"></i>
            <div>
              <h4 className="text-lg font-semibold text-yellow-800 mb-2">Important Information</h4>
              <ul className="text-yellow-700 space-y-2 text-sm">
                <li>• These terms apply to all FC8AU services and products</li>
                <li>• Violating terms may result in account suspension or termination</li>
                <li>• If you have questions, please contact our customer service team</li>
                <li>• FC8AU reserves the right to interpret these terms</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="text-center mt-12 p-8 bg-gray-100 rounded-xl">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Need Help Understanding the Terms?</h3>
          <p className="text-gray-600 mb-6">
            If you have any questions about these terms, our customer service team is happy to help
          </p>
          <a
            href="https://fc8au.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#00d4ff] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#0099cc] transition-colors duration-300 whitespace-nowrap"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default Terms;
