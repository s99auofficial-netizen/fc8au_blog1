import { Link } from 'react-router-dom';

const Pokies = () => {
  const pokiesCategories = [
    {
      id: 1,
      name: "Classic Slots",
      slug: "classic-slots",
      description: "Traditional 3-reel slot machines with simple and easy gameplay",
      image: "https://readdy.ai/api/search-image?query=classic%20vintage%20three%20reel%20slot%20machine%20with%20traditional%20fruit%20symbols%20cherries%20lemons%20bars%20and%20lucky%20sevens%20in%20golden%20bronze%20color%20scheme%20with%20elegant%20casino%20lighting%20professional%20photography&width=400&height=400&seq=pokies1&orientation=squarish",
      games: 150,
      popular: false
    },
    {
      id: 2,
      name: "Video Slots",
      slug: "video-slots",
      description: "5-reel multi-line slots with rich bonus features",
      image: "https://readdy.ai/api/search-image?query=modern%20colorful%20five%20reel%20video%20slot%20machine%20with%20animated%20characters%20magical%20themes%20and%20multiple%20paylines%20glowing%20effects%20dark%20background%20with%20cyan%20and%20gold%20accents%20professional%20casino%20photography&width=400&height=400&seq=pokies2&orientation=squarish",
      games: 280,
      popular: true
    },
    {
      id: 3,
      name: "Progressive Jackpots",
      slug: "progressive-jackpots",
      description: "Massive progressive prizes, life-changing opportunities",
      image: "https://readdy.ai/api/search-image?query=progressive%20jackpot%20slot%20machine%20with%20massive%20golden%20coins%20falling%20and%20bright%20glowing%20jackpot%20counter%20showing%20millions%20spectacular%20light%20effects%20dark%20elegant%20background%20professional%20photography&width=400&height=400&seq=pokies3&orientation=squarish",
      games: 45,
      popular: true
    },
    {
      id: 4,
      name: "Themed Slots",
      slug: "themed-slots",
      description: "Movie, anime and other themed premium slot machines",
      image: "https://readdy.ai/api/search-image?query=themed%20slot%20machine%20with%20movie%20characters%20adventure%20themes%20and%20cinematic%20graphics%20featuring%20heroes%20villains%20and%20epic%20storylines%20with%20dramatic%20lighting%20effects%20professional%20gaming%20photography&width=400&height=400&seq=pokies4&orientation=squarish",
      games: 120,
      popular: false
    },
    {
      id: 5,
      name: "Aussie Special",
      slug: "aussie-special",
      description: "Localized slot machines designed specifically for Australian players",
      image: "https://readdy.ai/api/search-image?query=Australian%20themed%20slot%20machine%20featuring%20kangaroos%20koalas%20outback%20landscapes%20and%20Sydney%20Opera%20House%20with%20Southern%20Cross%20stars%20golden%20wattle%20flowers%20vibrant%20colors%20professional%20photography&width=400&height=400&seq=pokies5&orientation=squarish",
      games: 85,
      popular: false
    },
    {
      id: 6,
      name: "Megaways™",
      slug: "megaways",
      description: "Revolutionary million-ways-to-win system",
      image: "https://readdy.ai/api/search-image?query=innovative%20megaways%20slot%20machine%20with%20dynamic%20reels%20showing%20thousands%20of%20ways%20to%20win%20cascading%20symbols%20and%20explosive%20winning%20combinations%20with%20futuristic%20holographic%20effects%20professional%20photography&width=400&height=400&seq=pokies6&orientation=squarish",
      games: 65,
      popular: true
    }
  ];

  const pokiesFeatures = [
    {
      icon: "ri-money-dollar-circle-line",
      title: "High RTP",
      description: "Industry-leading RTP rates, up to 98.5%"
    },
    {
      icon: "ri-gift-line",
      title: "Free Spins",
      description: "Rich free spins and bonus round features"
    },
    {
      icon: "ri-trophy-line",
      title: "Massive Prizes",
      description: "Progressive jackpots worth millions of AUD"
    },
    {
      icon: "ri-smartphone-line",
      title: "Mobile Optimized",
      description: "Perfectly optimized for mobile and tablet devices"
    }
  ];

  return (
    <section id="pokies" className="py-24 bg-gradient-to-b from-[#060918] to-[#0a0e27]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#ffd700]/10 border border-[#ffd700]/30 rounded-full px-6 py-2 mb-6">
            <i className="ri-gamepad-line text-[#ffd700] text-xl"></i>
            <span className="text-[#ffd700] font-semibold text-sm">Pokies Games</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            <strong>Australia's Most Popular</strong>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] to-[#ff8c00]"> Pokies Games</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-4xl mx-auto leading-relaxed">
            Experience Australia's most beloved <strong>slot machine games</strong>, from classic 3-reel slots to innovative Megaways™ systems.
            Over <strong>800 premium games</strong> await your exploration, enjoy <strong>up to 98.5% RTP</strong> and generous progressive jackpots.
          </p>
        </div>

        {/* Pokies Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {pokiesCategories.map((category) => (
            <div key={category.id} className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-[#ffd700]/50 transition-all duration-500 hover:transform hover:scale-[1.02] cursor-pointer">
              {/* Popular Badge */}
              {category.popular && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="bg-gradient-to-r from-[#ff6b35] to-[#ff8c00] text-white font-bold text-xs px-3 py-1 rounded-full shadow-lg">
                    Popular
                  </span>
                </div>
              )}

              {/* Image */}
              <div className="relative w-full h-64 overflow-hidden">
                <img 
                  src={category.image}
                  alt={category.name}
                  title={`${category.name} - FC8AU Pokies`}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-[#ffd700] hover:bg-[#ffed4e] text-[#0a0e27] font-bold px-8 py-3 rounded-full shadow-xl transform scale-90 group-hover:scale-100 transition-all duration-300 whitespace-nowrap">
                    <i className="ri-play-fill mr-2"></i>
                    Play Now
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-white font-bold text-xl mb-2 group-hover:text-[#ffd700] transition-colors duration-300">
                  <strong>{category.name}</strong>
                </h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {category.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <i className="ri-gamepad-2-line text-[#ffd700]"></i>
                    <span className="text-gray-300 text-sm font-semibold">{category.games} Games</span>
                  </div>
                  <Link 
                    to={`/pokies?category=${category.slug}`}
                    className="text-[#00d4ff] font-semibold text-sm flex items-center space-x-1 hover:space-x-2 transition-all duration-300 whitespace-nowrap"
                  >
                    <span>View More</span>
                    <i className="ri-arrow-right-line"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pokies Features */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">
            <strong>Why Choose FC8AU's Pokies Games?</strong>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pokiesFeatures.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-[#ffd700] to-[#ff8c00] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <i className={`${feature.icon} text-[#0a0e27] text-2xl`}></i>
                </div>
                <h4 className="text-white font-bold text-lg mb-2">
                  <strong>{feature.title}</strong>
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Pokies Strategy Article */}
        <div className="bg-gradient-to-r from-[#ffd700]/10 to-[#ff8c00]/10 border border-[#ffd700]/20 rounded-3xl p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 bg-[#ffd700]/20 border border-[#ffd700]/30 rounded-full px-4 py-2 mb-6">
                <i className="ri-lightbulb-line text-[#ffd700]"></i>
                <span className="text-[#ffd700] font-semibold text-sm">Gaming Strategy</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                <strong>Ultimate Pokies Gaming Guide</strong>
              </h3>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  <strong>Understand RTP Rates:</strong> Choose games with RTP above 96%, meaning better long-term returns.
                  Our <strong>video slots</strong> average 97.2% RTP, making them your best choice.
                </p>
                <p>
                  <strong>Manage Your Bankroll:</strong> Set gaming budgets and stick to them strictly. Recommend single bets
                  not exceeding 1-2% of total funds, extending playtime and increasing winning chances.
                </p>
                <p>
                  <strong>Utilize Free Spins:</strong> Make full use of <strong>free spin features</strong> and bonus rounds in games,
                  these are excellent opportunities to win prizes without additional bets.
                </p>
                <p>
                  <strong>Choose Suitable Games:</strong> Beginners recommended to start with <strong>classic slots</strong>, then try
                  <strong>progressive jackpots</strong> and <strong>Megaways™</strong> advanced games after learning the rules.
                </p>
              </div>
              <div className="mt-8">
                <button className="bg-gradient-to-r from-[#ffd700] to-[#ff8c00] hover:from-[#ffed4e] hover:to-[#ffa500] text-[#0a0e27] font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap">
                  <i className="ri-play-circle-line mr-2"></i>
                  Start Playing
                </button>
              </div>
            </div>
            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=professional%20Australian%20casino%20player%20studying%20pokies%20strategy%20with%20multiple%20slot%20machines%20screens%20showing%20winning%20combinations%20and%20statistical%20analysis%20charts%20in%20modern%20gaming%20environment%20with%20golden%20lighting&width=600&height=500&seq=pokies-strategy&orientation=landscape"
                alt="Pokies Gaming Strategy"
                title="FC8AU Pokies Gaming Strategy Guide"
                className="w-full h-full object-cover object-top rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
            <strong>Ready to Experience Australia's Best Pokies Games?</strong>
          </h3>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Register with FC8AU now and enjoy <strong>200% Welcome Bonus</strong> and <strong>200 Free Spins</strong>,
            start your <strong>lucky journey</strong> today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="https://fc8au.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] hover:from-[#00bfff] hover:to-[#0080ff] text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap"
            >
              <i className="ri-user-add-line mr-2"></i>
              Register Now
            </a>
            <a 
              href="https://fc8au.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#ffd700]/50 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 whitespace-nowrap"
            >
              <i className="ri-play-line mr-2"></i>
              Free Play
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pokies;
