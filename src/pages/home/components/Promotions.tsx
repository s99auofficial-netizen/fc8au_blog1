
const Promotions = () => {
  const promotions = [
    {
      title: 'Welcome Bonus',
      subtitle: 'New Players Only',
      amount: 'AUD 500',
      description: 'Get up to AUD 500 bonus on your first deposit plus 100 free spins on selected pokies',
      icon: 'ri-gift-line',
      color: 'from-[#ffd700] to-[#ffed4e]',
      badge: 'NEW'
    },
    {
      title: 'Daily Cashback',
      subtitle: 'Every Day',
      amount: '15%',
      description: 'Receive up to 15% cashback on your daily losses automatically credited to your account',
      icon: 'ri-money-dollar-circle-line',
      color: 'from-[#00d4ff] to-[#0099ff]',
      badge: 'HOT'
    },
    {
      title: 'Refer a Friend',
      subtitle: 'Unlimited Rewards',
      amount: 'AUD 300',
      description: 'Earn AUD 300 for every friend you refer who makes their first deposit',
      icon: 'ri-user-add-line',
      color: 'from-[#ffd700] to-[#ffed4e]',
      badge: 'POPULAR'
    },
    {
      title: 'Lucky Draw',
      subtitle: 'Weekly Prize',
      amount: 'AUD 10K',
      description: 'Every AUD 20 deposit gets you a lucky number for our weekly AUD 10,000 prize draw',
      icon: 'ri-trophy-line',
      color: 'from-[#00d4ff] to-[#0099ff]',
      badge: 'WEEKLY'
    }
  ];

  return (
    <section id="promotions" className="py-20 bg-gradient-to-b from-[#1a1f3a] to-[#0a0e27]">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00d4ff]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#ffd700]/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Exclusive <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] to-[#ffed4e]">Promotions</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            <strong>Maximize your winnings with our generous bonuses, cashback offers, and exciting promotional campaigns</strong>
          </p>
        </div>

        {/* Promotions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {promotions.map((promo, index) => (
            <div 
              key={index}
              className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:border-[#00d4ff]/50 transition-all duration-300 overflow-hidden"
            >
              {/* Badge */}
              <div className={`absolute top-6 right-6 px-4 py-1 bg-gradient-to-r ${promo.color} rounded-full text-[#0a0e27] font-bold text-xs`}>
                {promo.badge}
              </div>

              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-br ${promo.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <i className={`${promo.icon} text-white text-3xl`}></i>
              </div>

              {/* Content */}
              <div className="mb-4">
                <div className="text-gray-400 text-sm font-semibold mb-1">{promo.subtitle}</div>
                <h3 className="text-white font-black text-2xl mb-2">{promo.title}</h3>
                <div className={`text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r ${promo.color} mb-4`}>
                  {promo.amount}
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {promo.description}
                </p>
              </div>

              {/* CTA Button */}
              <a 
                href="https://t.ly/mBD_v"
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full px-6 py-3 bg-gradient-to-r ${promo.color} text-[#0a0e27] rounded-full font-bold hover:shadow-lg transition-all duration-300 whitespace-nowrap text-center inline-block`}
              >
                Claim Now
                <i className="ri-arrow-right-line ml-2"></i>
              </a>
            </div>
          ))}
        </div>

        {/* Promo Banner */}
        <div className="relative bg-gradient-to-r from-[#00d4ff]/20 to-[#ffd700]/20 border border-[#00d4ff]/30 rounded-3xl p-8 md:p-12 overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://fc8au.com/media/ddcb1035dcf861ca01a3e.jpg')] opacity-10 bg-cover bg-center"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-3xl md:text-4xl font-black text-white mb-3">
                VIP Loyalty Program
              </h3>
              <p className="text-gray-300 text-lg mb-4">
                <strong>Join our exclusive VIP club and enjoy premium benefits, higher limits, personal account manager, and special bonuses</strong>
              </p>
            </div>
            <a 
              href="https://t.ly/mBD_v"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] text-[#0a0e27] rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-[#ffd700]/50 transition-all duration-300 transform hover:scale-105 whitespace-nowrap"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Promotions;
