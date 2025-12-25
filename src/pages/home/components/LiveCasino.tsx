
const LiveCasino = () => {
  const liveGames = [
    {
      id: 1,
      name: "Live Blackjack Premium",
      dealer: "Isabella Rodriguez",
      players: 147,
      minBet: "$10",
      maxBet: "$5,000",
      image: "https://readdy.ai/api/search-image?query=elegant%20professional%20female%20casino%20dealer%20in%20luxurious%20black%20attire%20dealing%20blackjack%20cards%20at%20premium%20mahogany%20table%20with%20multiple%20camera%20angles%20golden%20lighting%20sophisticated%20casino%20interior%20with%20crystal%20chandeliers%20and%20marble%20columns%20high%20quality%20photography&width=400&height=300&seq=live1&orientation=landscape",
      category: "Blackjack",
      status: "live"
    },
    {
      id: 2,
      name: "European Roulette VIP",
      dealer: "Marcus Thompson",
      players: 89,
      minBet: "$25",
      maxBet: "$10,000",
      image: "https://readdy.ai/api/search-image?query=sophisticated%20male%20casino%20dealer%20in%20elegant%20tuxedo%20operating%20premium%20European%20roulette%20wheel%20with%20golden%20ball%20in%20motion%20luxury%20casino%20environment%20with%20velvet%20drapes%20crystal%20glasses%20and%20ambient%20lighting%20professional%20photography&width=400&height=300&seq=live2&orientation=landscape",
      category: "Roulette",
      status: "live"
    },
    {
      id: 3,
      name: "Baccarat Prestige",
      dealer: "Sophia Chen",
      players: 124,
      minBet: "$50",
      maxBet: "$15,000",
      image: "https://readdy.ai/api/search-image?query=elegant%20Asian%20female%20dealer%20in%20sophisticated%20casino%20uniform%20dealing%20baccarat%20cards%20at%20luxurious%20green%20felt%20table%20with%20gold%20trim%20multiple%20HD%20cameras%20premium%20casino%20setting%20with%20marble%20columns%20and%20ambient%20lighting&width=400&height=300&seq=live3&orientation=landscape",
      category: "Baccarat",
      status: "live"
    },
    {
      id: 4,
      name: "Live Poker Championship",
      dealer: "Alexander King",
      players: 203,
      minBet: "$100",
      maxBet: "$25,000",
      image: "https://readdy.ai/api/search-image?query=professional%20male%20poker%20dealer%20in%20premium%20casino%20attire%20dealing%20cards%20at%20championship%20poker%20table%20with%20multiple%20players%20luxury%20casino%20atmosphere%20with%20dramatic%20lighting%20and%20high%20end%20furnishings%20professional%20photography&width=400&height=300&seq=live4&orientation=landscape",
      category: "Poker",
      status: "live"
    },
    {
      id: 5,
      name: "Dragon Tiger Elite",
      dealer: "Emma Watson",
      players: 76,
      minBet: "$20",
      maxBet: "$8,000",
      image: "https://readdy.ai/api/search-image?query=beautiful%20professional%20female%20casino%20dealer%20in%20elegant%20uniform%20dealing%20Dragon%20Tiger%20cards%20at%20premium%20gaming%20table%20with%20Asian%20inspired%20decorations%20golden%20dragons%20and%20sophisticated%20lighting%20luxury%20casino%20interior&width=400&height=300&seq=live5&orientation=landscape",
      category: "Dragon Tiger",
      status: "live"
    },
    {
      id: 6,
      name: "Sic Bo Royale",
      dealer: "David Park",
      players: 98,
      minBet: "$15",
      maxBet: "$6,000",
      image: "https://readdy.ai/api/search-image?query=experienced%20male%20casino%20dealer%20operating%20premium%20Sic%20Bo%20dice%20game%20table%20with%20traditional%20Chinese%20elements%20and%20modern%20luxury%20casino%20design%20golden%20accents%20jade%20decorations%20and%20professional%20lighting%20setup&width=400&height=300&seq=live6&orientation=landscape",
      category: "Sic Bo",
      status: "live"
    }
  ];

  const features = [
    {
      icon: "ri-live-line",
      title: "Real-Time Gaming",
      description: "Experience authentic casino atmosphere with professional dealers broadcasting live in HD quality."
    },
    {
      icon: "ri-shield-check-line",
      title: "Certified Fair Play",
      description: "All games are monitored and certified by independent gaming authorities for complete fairness."
    },
    {
      icon: "ri-chat-3-line",
      title: "Interactive Chat",
      description: "Communicate with dealers and other players in real-time for an immersive social experience."
    },
    {
      icon: "ri-trophy-line",
      title: "VIP Tables",
      description: "Access exclusive high-limit tables with premium service and personalized gaming experience."
    }
  ];

  return (
    <section id="live-casino" className="py-24 bg-gradient-to-b from-[#060918] to-[#0a0e27]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-red-500/10 border border-red-500/30 rounded-full px-6 py-2 mb-6">
            <i className="ri-live-line text-red-500 text-xl"></i>
            <span className="text-red-500 font-semibold text-sm">LIVE NOW</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <strong>Live Casino Experience</strong>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Immerse yourself in the ultimate <strong>live casino experience</strong> with professional dealers, <strong>real-time gaming</strong>, and authentic casino atmosphere from the comfort of your home.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:border-red-500/50 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className={`${feature.icon} text-white text-2xl`}></i>
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Live Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {liveGames.map((game) => (
            <div key={game.id} className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-red-500/50 transition-all duration-500 hover:transform hover:scale-[1.02] cursor-pointer">
              {/* Game Image */}
              <div className="relative w-full h-48 overflow-hidden">
                <img 
                  src={game.image}
                  alt={game.name}
                  title={`${game.name} - Live Casino Game`}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-red-500 text-white font-bold text-xs px-3 py-1 rounded-full flex items-center space-x-1">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    <span>LIVE</span>
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-black/70 text-white font-semibold text-xs px-3 py-1 rounded-full">
                    {game.category}
                  </span>
                </div>
              </div>

              {/* Game Info */}
              <div className="p-6">
                <h3 className="text-white font-bold text-xl mb-3 group-hover:text-red-500 transition-colors duration-300">
                  <strong>{game.name}</strong>
                </h3>
                
                {/* Dealer Info */}
                <div className="flex items-center space-x-3 mb-4 pb-4 border-b border-white/10">
                  <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
                    <i className="ri-user-line text-white"></i>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{game.dealer}</p>
                    <p className="text-gray-400 text-xs">Professional Dealer</p>
                  </div>
                </div>

                {/* Game Stats */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Players Online</span>
                    <span className="text-white font-semibold">{game.players}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Betting Range</span>
                    <span className="text-white font-semibold">{game.minBet} - {game.maxBet}</span>
                  </div>
                </div>

                {/* Join Button */}
                <a 
                  href="https://fc8au.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full mt-6 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 whitespace-nowrap"
                >
                  <i className="ri-play-line"></i>
                  <span>Join Table</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-red-500/20 to-red-600/20 border border-red-500/30 rounded-2xl p-8">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready for the Ultimate <strong>Live Casino Experience</strong>?
            </h3>
            <p className="text-gray-400 text-lg mb-6 max-w-2xl mx-auto">
              Join thousands of players enjoying authentic casino games with professional dealers, real-time interaction, and exclusive VIP tables.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <a 
                href="https://fc8au.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 flex items-center space-x-2 whitespace-nowrap"
              >
                <i className="ri-live-line"></i>
                <span>Enter Live Casino</span>
              </a>
              <a 
                href="https://fc8au.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-red-500/50 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 flex items-center space-x-2 whitespace-nowrap"
              >
                <i className="ri-play-circle-line"></i>
                <span>Watch Demo</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveCasino;
