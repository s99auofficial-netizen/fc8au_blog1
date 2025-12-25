
import { useState } from 'react';

const Games = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Games', icon: 'ri-apps-line' },
    { id: 'slots', name: 'Slots', icon: 'ri-gamepad-line' },
    { id: 'live', name: 'Live Casino', icon: 'ri-live-line' },
    { id: 'table', name: 'Table Games', icon: 'ri-layout-grid-line' },
    { id: 'sports', name: 'Sports', icon: 'ri-football-line' }
  ];

  const games = [
    { 
      name: 'MEGA H5', 
      provider: 'MG888', 
      image: 'https://readdy.ai/api/search-image?query=Vibrant%20neon%20slot%20machine%20with%20golden%20MEGA%20H5%20logo%2C%20electric%20blue%20and%20gold%20lightning%20effects%2C%20futuristic%20digital%20display%20showing%20jackpot%20symbols%2C%20dark%20casino%20background%20with%20glowing%20circuits%20and%20energy%20particles%2C%20modern%20gaming%20interface%20design%2C%20premium%20casino%20aesthetic%20with%20metallic%20textures%20and%20bright%20neon%20accents&width=400&height=400&seq=megah5001&orientation=squarish', 
      category: 'slots' 
    },
    { 
      name: 'JILI Slots', 
      provider: 'JILI', 
      image: 'https://readdy.ai/api/search-image?query=Colorful%20Asian-themed%20slot%20machine%20with%20JILI%20branding%2C%20traditional%20Chinese%20golden%20dragons%20wrapped%20around%20spinning%20reels%2C%20red%20and%20gold%20color%20scheme%20with%20lucky%20symbols%20like%20coins%20and%20fortune%20wheels%2C%20ornate%20temple%20background%20with%20glowing%20lanterns%2C%20premium%20casino%20gaming%20interface%20with%20jade%20and%20gold%20decorative%20elements&width=400&height=400&seq=jilislots001&orientation=squarish', 
      category: 'slots' 
    },
    { 
      name: 'VPOWER', 
      provider: 'VP', 
      image: 'https://readdy.ai/api/search-image?query=High-energy%20slot%20machine%20with%20VPOWER%20logo%2C%20electric%20purple%20and%20blue%20lightning%20bolts%2C%20powerful%20energy%20core%20in%20center%20with%20spinning%20reels%2C%20futuristic%20cyberpunk%20aesthetic%20with%20neon%20glows%2C%20dark%20metallic%20background%20with%20electric%20current%20effects%2C%20modern%20gaming%20interface%20with%20power%20symbols%20and%20energy%20particles&width=400&height=400&seq=vpower001&orientation=squarish', 
      category: 'slots' 
    },
    { 
      name: 'BOOONGO', 
      provider: 'BNG', 
      image: 'https://readdy.ai/api/search-image?query=Mystical%20slot%20machine%20with%20BOOONGO%20branding%2C%20magical%20tribal%20totems%20and%20ancient%20symbols%2C%20earthy%20brown%20and%20gold%20color%20palette%20with%20glowing%20mystical%20runes%2C%20jungle%20temple%20background%20with%20stone%20carvings%2C%20premium%20casino%20interface%20with%20wooden%20and%20gold%20textures%2C%20enchanted%20forest%20ambiance%20with%20magical%20particles&width=400&height=400&seq=booongo001&orientation=squarish', 
      category: 'slots' 
    },
    { 
      name: 'Live Baccarat', 
      provider: 'Evolution', 
      image: 'https://readdy.ai/api/search-image?query=Elegant%20live%20baccarat%20table%20with%20professional%20dealer%20in%20formal%20attire%2C%20luxurious%20casino%20setting%20with%20golden%20cards%20and%20chips%2C%20sophisticated%20dark%20green%20felt%20table%20surface%2C%20ornate%20chandelier%20lighting%2C%20premium%20casino%20atmosphere%20with%20rich%20velvet%20and%20gold%20decorative%20elements%2C%20high-end%20gaming%20environment&width=400&height=400&seq=livebaccarat001&orientation=squarish', 
      category: 'live' 
    },
    { 
      name: 'Live Roulette', 
      provider: 'Pragmatic', 
      image: 'https://readdy.ai/api/search-image?query=Classic%20live%20roulette%20wheel%20in%20motion%20with%20spinning%20ball%2C%20elegant%20casino%20dealer%20in%20professional%20uniform%2C%20luxurious%20mahogany%20table%20with%20betting%20layout%2C%20warm%20golden%20lighting%20creating%20sophisticated%20ambiance%2C%20premium%20casino%20interior%20with%20rich%20red%20velvet%20and%20brass%20details%2C%20high-class%20gaming%20atmosphere&width=400&height=400&seq=liveroulette001&orientation=squarish', 
      category: 'live' 
    },
    { 
      name: 'Blackjack', 
      provider: 'NetEnt', 
      image: 'https://readdy.ai/api/search-image?query=Professional%20blackjack%20table%20with%20playing%20cards%20arranged%20perfectly%2C%20elegant%20casino%20chips%20stacked%20neatly%2C%20dark%20green%20felt%20surface%20with%20golden%20betting%20circles%2C%20sophisticated%20lighting%20highlighting%20the%20cards%2C%20premium%20casino%20environment%20with%20leather%20and%20mahogany%20details%2C%20classic%20gaming%20table%20atmosphere&width=400&height=400&seq=blackjack001&orientation=squarish', 
      category: 'table' 
    },
    { 
      name: 'Sports Betting', 
      provider: 'M8', 
      image: 'https://readdy.ai/api/search-image?query=Dynamic%20sports%20betting%20interface%20showing%20multiple%20sports%20icons%20including%20football%20soccer%20ball%2C%20basketball%2C%20tennis%20racket%20and%20cricket%20bat%2C%20energetic%20blue%20and%20white%20color%20scheme%20with%20live%20odds%20displays%2C%20modern%20digital%20screens%20showing%20match%20statistics%2C%20stadium%20lights%20in%20background%2C%20professional%20sports%20betting%20platform%20design&width=400&height=400&seq=sportsbetting001&orientation=squarish', 
      category: 'sports' 
    }
  ];

  const filteredGames = activeCategory === 'all' 
    ? games 
    : games.filter(game => game.category === activeCategory);

  return (
    <section id="games" className="py-20 bg-gradient-to-b from-[#0a0e27] to-[#1a1f3a]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Explore Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#ffd700]">Game Collection</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            <strong>Discover thousands of premium games from world-class providers with stunning graphics and massive jackpots</strong>
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap flex items-center space-x-2 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-[#00d4ff] to-[#0099ff] text-white shadow-lg shadow-[#00d4ff]/50'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
              }`}
            >
              <i className={`${category.icon} text-lg`}></i>
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" data-product-shop>
          {filteredGames.map((game, index) => (
            <div 
              key={index}
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-[#00d4ff]/50 transition-all duration-300 hover:transform hover:scale-105 cursor-pointer"
            >
              <div className="relative aspect-square overflow-hidden">
                <img 
                  src={game.image}
                  alt={`${game.name} - ${game.provider}`}
                  title={`${game.name} - ${game.provider}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e27] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                  <a 
                    href="https://fc8au.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] text-[#0a0e27] rounded-full font-bold hover:shadow-lg transition-all duration-300 whitespace-nowrap"
                  >
                    Play Now
                  </a>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-white font-bold text-lg mb-1">{game.name}</h3>
                <p className="text-gray-400 text-sm">{game.provider}</p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <a 
            href="https://fc8au.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 bg-gradient-to-r from-[#00d4ff] to-[#0099ff] text-white rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-[#00d4ff]/50 transition-all duration-300 transform hover:scale-105 whitespace-nowrap inline-block"
          >
            View All Games
            <i className="ri-arrow-right-line ml-2"></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Games;
