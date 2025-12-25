
const Sports = () => {
  const sportsCategories = [
    {
      id: 1,
      name: "Football Betting",
      description: "AFL, NRL, FIFA World Cup & Premier League",
      matches: 156,
      image: "https://readdy.ai/api/search-image?query=dynamic%20Australian%20football%20action%20shot%20with%20AFL%20players%20in%20mid%20game%20intense%20competition%20under%20stadium%20lights%20with%20modern%20betting%20interface%20overlay%20showing%20live%20odds%20and%20statistics%20professional%20sports%20photography%20high%20resolution&width=400&height=300&seq=sports1&orientation=landscape",
      icon: "ri-football-line",
      featured: true
    },
    {
      id: 2,
      name: "Cricket Betting",
      description: "Big Bash League, Test Matches & T20 World Cup",
      matches: 89,
      image: "https://readdy.ai/api/search-image?query=spectacular%20cricket%20match%20moment%20with%20Australian%20team%20batsman%20hitting%20six%20against%20dramatic%20stadium%20backdrop%20with%20crowd%20cheering%20and%20modern%20digital%20scoreboard%20showing%20live%20betting%20odds%20professional%20sports%20photography&width=400&height=300&seq=sports2&orientation=landscape",
      icon: "ri-trophy-line",
      featured: true
    },
    {
      id: 3,
      name: "Tennis Betting",
      description: "Australian Open, Wimbledon & Grand Slams",
      matches: 67,
      image: "https://readdy.ai/api/search-image?query=intense%20tennis%20match%20at%20Australian%20Open%20with%20professional%20player%20serving%20ace%20shot%20on%20blue%20hard%20court%20with%20packed%20stadium%20crowd%20and%20modern%20betting%20statistics%20display%20overlay%20professional%20sports%20photography&width=400&height=300&seq=sports3&orientation=landscape",
      icon: "ri-ping-pong-line",
      featured: false
    },
    {
      id: 4,
      name: "Horse Racing",
      description: "Melbourne Cup, Sydney Cup & Metropolitan races",
      matches: 124,
      image: "https://readdy.ai/api/search-image?query=thrilling%20horse%20racing%20action%20at%20Flemington%20racecourse%20with%20thoroughbreds%20racing%20toward%20finish%20line%20jockeys%20in%20colorful%20silks%20dramatic%20lighting%20and%20betting%20odds%20display%20professional%20equestrian%20photography&width=400&height=300&seq=sports4&orientation=landscape",
      icon: "ri-run-line",
      featured: false
    },
    {
      id: 5,
      name: "Basketball Betting",
      description: "NBL, NBA Finals & Olympic Championships",
      matches: 78,
      image: "https://readdy.ai/api/search-image?query=dynamic%20basketball%20action%20with%20Australian%20NBL%20players%20dunking%20in%20packed%20arena%20with%20dramatic%20lighting%20and%20digital%20betting%20interface%20showing%20live%20scores%20and%20odds%20professional%20sports%20photography%20high%20quality&width=400&height=300&seq=sports5&orientation=landscape",
      icon: "ri-basketball-line",
      featured: false
    },
    {
      id: 6,
      name: "Rugby Betting",
      description: "State of Origin, Super Rugby & World Cup",
      matches: 92,
      image: "https://readdy.ai/api/search-image?query=powerful%20rugby%20league%20action%20with%20players%20in%20fierce%20tackle%20during%20State%20of%20Origin%20match%20under%20stadium%20lights%20with%20passionate%20crowd%20and%20modern%20scoreboard%20showing%20betting%20markets%20professional%20sports%20photography&width=400&height=300&seq=sports6&orientation=landscape",
      icon: "ri-team-line",
      featured: false
    }
  ];

  const liveMatches = [
    {
      id: 1,
      homeTeam: "Brisbane Lions",
      awayTeam: "Richmond Tigers",
      homeOdds: "1.85",
      awayOdds: "2.10",
      drawOdds: "3.40",
      time: "LIVE 67'",
      score: "72-68",
      sport: "AFL"
    },
    {
      id: 2,
      homeTeam: "Australia",
      awayTeam: "England",
      homeOdds: "2.25",
      awayOdds: "1.75",
      drawOdds: "4.50",
      time: "Day 2, 45.3 overs",
      score: "234/4",
      sport: "Cricket"
    },
    {
      id: 3,
      homeTeam: "Nick Kyrgios",
      awayTeam: "Rafael Nadal",
      homeOdds: "3.20",
      awayOdds: "1.35",
      drawOdds: null,
      time: "Set 2, 4-3",
      score: "6-4, 4-3",
      sport: "Tennis"
    }
  ];

  const features = [
    {
      icon: "ri-live-line",
      title: "Live Betting",
      description: "Bet on matches as they happen with real-time odds and instant settlements."
    },
    {
      icon: "ri-bar-chart-line",
      title: "Best Odds",
      description: "Get competitive odds across all major sporting events and leagues."
    },
    {
      icon: "ri-smartphone-line",
      title: "Mobile Betting",
      description: "Place bets anywhere, anytime with our responsive mobile platform."
    },
    {
      icon: "ri-cash-line",
      title: "Cash Out",
      description: "Take control of your bets with our early cash-out feature."
    }
  ];

  return (
    <section id="sports" className="py-24 bg-gradient-to-b from-[#0a0e27] to-[#060918]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-green-500/10 border border-green-500/30 rounded-full px-6 py-2 mb-6">
            <i className="ri-football-line text-green-500 text-xl"></i>
            <span className="text-green-500 font-semibold text-sm">SPORTS BETTING</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <strong>Premium Sports Betting</strong>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Experience the thrill of <strong>Australian sports betting</strong> with competitive odds, live betting, and comprehensive coverage of <strong>AFL, NRL, Cricket, Tennis</strong> and more.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:border-green-500/50 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className={`${feature.icon} text-white text-2xl`}></i>
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Live Matches Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-3 animate-pulse"></div>
            <strong>Live Matches</strong>
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {liveMatches.map((match) => (
              <div key={match.id} className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-green-500/50 transition-all duration-300">
                <div className="flex justify-between items-center mb-4">
                  <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {match.time}
                  </span>
                  <span className="text-gray-400 text-sm font-semibold">{match.sport}</span>
                </div>
                
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between items-center">
                    <span className="text-white font-semibold">{match.homeTeam}</span>
                    <span className="text-green-400 font-bold">{match.homeOdds}</span>
                  </div>
                  {match.drawOdds && (
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Draw</span>
                      <span className="text-yellow-400 font-bold">{match.drawOdds}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center">
                    <span className="text-white font-semibold">{match.awayTeam}</span>
                    <span className="text-green-400 font-bold">{match.awayOdds}</span>
                  </div>
                </div>

                <div className="text-center py-2 bg-white/5 rounded-lg mb-4">
                  <span className="text-white font-bold text-lg">{match.score}</span>
                </div>

                <a 
                  href="https://fc8au.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 whitespace-nowrap text-center inline-block"
                >
                  Place Bet
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Sports Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sportsCategories.map((sport) => (
            <div key={sport.id} className={`group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-green-500/50 transition-all duration-500 hover:transform hover:scale-[1.02] cursor-pointer ${sport.featured ? 'lg:col-span-2 md:col-span-2' : ''}`}>
              {/* Sport Image */}
              <div className={`relative overflow-hidden ${sport.featured ? 'h-64' : 'h-48'}`}>
                <img 
                  src={sport.image}
                  alt={sport.name}
                  title={`${sport.name} - Australian Sports Betting`}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4">
                  {sport.featured && (
                    <span className="bg-yellow-500 text-black font-bold text-xs px-3 py-1 rounded-full mr-2">
                      FEATURED
                    </span>
                  )}
                  <span className="bg-green-500 text-white font-bold text-xs px-3 py-1 rounded-full">
                    {sport.matches} MATCHES
                  </span>
                </div>
                <div className="absolute bottom-4 left-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                      <i className={`${sport.icon} text-white text-2xl`}></i>
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-xl group-hover:text-green-400 transition-colors duration-300">
                        <strong>{sport.name}</strong>
                      </h3>
                      <p className="text-gray-300 text-sm">{sport.description}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sport Info */}
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center space-x-2 text-gray-400 text-sm">
                    <i className="ri-calendar-line"></i>
                    <span>Available 24/7</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-400 text-sm">
                    <i className="ri-trophy-line"></i>
                    <span>Live & Pre-match</span>
                  </div>
                </div>

                <a 
                  href="https://fc8au.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 whitespace-nowrap"
                >
                  <i className="ri-arrow-right-line"></i>
                  <span>View Markets</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-green-500/20 to-green-600/20 border border-green-500/30 rounded-2xl p-8">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Join Australia's Premier <strong>Sports Betting Platform</strong>
            </h3>
            <p className="text-gray-400 text-lg mb-6 max-w-2xl mx-auto">
              Get the best odds, live betting action, and exclusive promotions on all your favorite Australian sports.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <a 
                href="https://fc8au.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 flex items-center space-x-2 whitespace-nowrap"
              >
                <i className="ri-football-line"></i>
                <span>Start Betting Now</span>
              </a>
              <a 
                href="https://fc8au.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-green-500/50 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 flex items-center space-x-2 whitespace-nowrap"
              >
                <i className="ri-bar-chart-line"></i>
                <span>View All Odds</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sports;
