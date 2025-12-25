const Features = () => {
  const features = [
    {
      icon: "ri-gamepad-line",
      title: "5000+ Premium Games",
      description: "Access Australia's largest collection of online pokies, live casino games, table games, and sports betting options from world-class providers.",
      color: "from-[#00d4ff] to-[#0066ff]",
      stats: "5000+ Games"
    },
    {
      icon: "ri-customer-service-2-line",
      title: "24/7 Live Support",
      description: "Our dedicated Australian support team is available around the clock via live chat, WhatsApp, and email to assist with any queries.",
      color: "from-[#ffd700] to-[#ffaa00]",
      stats: "24/7 Available"
    },
    {
      icon: "ri-flashlight-line",
      title: "Instant Deposits & Withdrawals",
      description: "Enjoy lightning-fast transactions with multiple payment methods including bank transfer, credit cards, e-wallets, and cryptocurrency.",
      color: "from-[#ff6b6b] to-[#ff4757]",
      stats: "&lt;5 Min Processing"
    },
    {
      icon: "ri-shield-check-line",
      title: "100% Secure Gaming",
      description: "Play with confidence using advanced SSL encryption, licensed gaming software, and responsible gambling tools to protect your experience.",
      color: "from-[#00ff88] to-[#00cc6a]",
      stats: "Bank-Level Security"
    }
  ];

  return (
    <section id="features" className="py-24 bg-gradient-to-b from-[#0a0e27] to-[#060918] relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#00d4ff]/10 border border-[#00d4ff]/30 rounded-full px-6 py-2 mb-6">
            <i className="ri-star-line text-[#00d4ff] text-xl"></i>
            <span className="text-[#00d4ff] font-semibold text-sm">Why Choose FC8AU</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <strong>Premium Online Casino Experience</strong>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Discover why thousands of Australian players trust <strong>FC8AU</strong> for their <strong>online casino gaming</strong>, <strong>sports betting</strong>, and <strong>live dealer entertainment</strong> needs.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-[#00d4ff]/50 transition-all duration-500 hover:transform hover:scale-105 cursor-pointer"
            >
              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <i className={`${feature.icon} text-white text-3xl`}></i>
              </div>

              {/* Content */}
              <h3 className="text-white font-bold text-xl mb-3">
                <strong>{feature.title}</strong>
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                {feature.description}
              </p>

              {/* Stats Badge */}
              <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-2">
                <i className="ri-check-line text-[#00ff88] text-sm"></i>
                <span className="text-gray-300 text-xs font-semibold" dangerouslySetInnerHTML={{ __html: feature.stats }}></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;