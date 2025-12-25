
import { useState } from 'react';

const PlayersReview = () => {
  const [currentReview, setCurrentReview] = useState(0);

  const reviews = [
    {
      id: 1,
      name: "Michael Chen",
      location: "Sydney, NSW",
      rating: 5,
      date: "2024-01-15",
      avatar: "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20confident%20Asian%20Australian%20man%20in%20business%20casual%20attire%20smiling%20warmly%20studio%20lighting%20clean%20background%20high%20quality%20portrait%20photography&width=100&height=100&seq=review1&orientation=squarish",
      review: "FC8AU has completely changed my online gaming experience! The pokies selection is incredible, especially their Aussie Special games. I've won over $15,000 in the past month alone. The withdrawals are lightning fast, usually within 2 hours. Customer service is top-notch - they actually care about Australian players!",
      gameWon: "Lightning Link",
      winAmount: "$15,240",
      verified: true
    },
    {
      id: 2,
      name: "Sarah Thompson",
      location: "Melbourne, VIC",
      rating: 5,
      date: "2024-01-12",
      avatar: "https://readdy.ai/api/search-image?query=beautiful%20professional%20Australian%20businesswoman%20with%20blonde%20hair%20confident%20smile%20wearing%20elegant%20blouse%20studio%20portrait%20lighting%20clean%20background%20high%20quality%20photography&width=100&height=100&seq=review2&orientation=squarish",
      review: "Been playing at FC8AU for 8 months now and it's hands down the best online casino for Aussies. The live dealers are professional and friendly. Hit a massive jackpot on Megaways last week! The VIP treatment is exceptional - they really know how to take care of their loyal players.",
      gameWon: "Bonanza Megaways",
      winAmount: "$28,750",
      verified: true
    },
    {
      id: 3,
      name: "James Mitchell",
      location: "Perth, WA",
      rating: 5,
      date: "2024-01-08",
      avatar: "https://readdy.ai/api/search-image?query=handsome%20middle%20aged%20Australian%20man%20with%20beard%20professional%20headshot%20wearing%20casual%20shirt%20confident%20expression%20studio%20lighting%20clean%20background%20high%20quality%20portrait&width=100&height=100&seq=review3&orientation=squarish",
      review: "Absolutely love the sports betting section! The AFL coverage is fantastic and the odds are very competitive. Won big during the Grand Final season. The mobile app works flawlessly, and I can bet anywhere. FC8AU understands what Australian punters want!",
      gameWon: "AFL Grand Final",
      winAmount: "$8,920",
      verified: true
    },
    {
      id: 4,
      name: "Emma Williams",
      location: "Brisbane, QLD",
      rating: 5,
      date: "2024-01-05",
      avatar: "https://readdy.ai/api/search-image?query=young%20professional%20Australian%20woman%20with%20brown%20hair%20bright%20smile%20wearing%20modern%20casual%20top%20studio%20portrait%20clean%20background%20natural%20lighting%20high%20quality%20photography&width=100&height=100&seq=review4&orientation=squarish",
      review: "FC8AU's progressive jackpots are insane! I couldn't believe it when I hit the Mega Moolah jackpot. The whole process was so smooth, and they paid out immediately. The game variety is endless, and the graphics are stunning. This is the real deal!",
      gameWon: "Mega Moolah",
      winAmount: "$45,680",
      verified: true
    },
    {
      id: 5,
      name: "David Park",
      location: "Adelaide, SA",
      rating: 5,
      date: "2024-01-02",
      avatar: "https://readdy.ai/api/search-image?query=professional%20Korean%20Australian%20man%20wearing%20glasses%20and%20button%20up%20shirt%20confident%20expression%20studio%20portrait%20lighting%20modern%20clean%20background%20high%20quality%20headshot&width=100&height=100&seq=review5&orientation=squarish",
      review: "The live casino experience is phenomenal! Playing blackjack with real dealers feels like being in a real casino. The HD quality is crystal clear, and the dealers are so professional. Won consistently over the past few months. Highly recommend the VIP tables!",
      gameWon: "Live Blackjack VIP",
      winAmount: "$12,450",
      verified: true
    },
    {
      id: 6,
      name: "Lisa Anderson",
      location: "Gold Coast, QLD",
      rating: 5,
      date: "2023-12-28",
      avatar: "https://readdy.ai/api/search-image?query=attractive%20middle%20aged%20Australian%20woman%20with%20shoulder%20length%20hair%20warm%20smile%20wearing%20professional%20blazer%20studio%20portrait%20clean%20background%20soft%20lighting%20high%20quality%20photography&width=100&height=100&seq=review6&orientation=squarish",
      review: "FC8AU's themed slots are absolutely amazing! The graphics and sound effects are movie-quality. I'm addicted to their Marvel and movie-themed games. Plus, the free spins promotions are generous. Customer support helped me with a bonus issue within minutes. Five stars!",
      gameWon: "Iron Man Slot",
      winAmount: "$6,750",
      verified: true
    }
  ];

  const stats = [
    {
      number: "98.7%",
      label: "Player Satisfaction",
      icon: "ri-heart-3-line"
    },
    {
      number: "50,000+",
      label: "Happy Players",
      icon: "ri-user-star-line"
    },
    {
      number: "4.9/5",
      label: "Average Rating",
      icon: "ri-star-line"
    },
    {
      number: "24/7",
      label: "Support Available",
      icon: "ri-customer-service-2-line"
    }
  ];

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const goToReview = (index: number) => {
    setCurrentReview(index);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <i 
        key={index}
        className={`ri-star-${index < rating ? 'fill' : 'line'} text-yellow-400`}
      ></i>
    ));
  };

  return (
    <section id="players-review" className="py-24 bg-gradient-to-b from-[#0a0e27] to-[#060918]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-yellow-500/10 border border-yellow-500/30 rounded-full px-6 py-2 mb-6">
            <i className="ri-star-line text-yellow-500 text-xl"></i>
            <span className="text-yellow-500 font-semibold text-sm">VERIFIED REVIEWS</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <strong>What Our Players Say</strong>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Discover why thousands of Australian players trust FC8AU for their <strong>online gaming experience</strong>. Read authentic reviews from <strong>real winners</strong> and join our community of satisfied players.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className={`${stat.icon} text-white text-2xl`}></i>
              </div>
              <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-gray-400 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Featured Review Carousel */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-12">
          <div className="flex flex-col lg:flex-row items-center space-y-8 lg:space-y-0 lg:space-x-12">
            {/* Review Content */}
            <div className="flex-1">
              <div className="flex items-center space-x-4 mb-6">
                <img 
                  src={reviews[currentReview].avatar}
                  alt={reviews[currentReview].name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-yellow-500/50"
                />
                <div>
                  <h3 className="text-white font-bold text-xl">{reviews[currentReview].name}</h3>
                  <p className="text-gray-400 text-sm">{reviews[currentReview].location}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    {renderStars(reviews[currentReview].rating)}
                    {reviews[currentReview].verified && (
                      <span className="ml-2 bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                        <i className="ri-shield-check-line"></i>
                        <span>Verified</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
              <blockquote className="text-gray-300 text-lg leading-relaxed mb-6 italic">
                "{reviews[currentReview].review}"
              </blockquote>

              <div className="flex items-center justify-between bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-xl p-4">
                <div>
                  <p className="text-gray-400 text-sm">Won Playing</p>
                  <p className="text-white font-semibold">{reviews[currentReview].gameWon}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-400 text-sm">Prize Amount</p>
                  <p className="text-yellow-500 font-bold text-xl">{reviews[currentReview].winAmount}</p>
                </div>
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex lg:flex-col items-center space-x-4 lg:space-x-0 lg:space-y-4">
              <button 
                onClick={prevReview}
                className="w-12 h-12 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-yellow-500/50 rounded-full flex items-center justify-center text-white transition-all duration-300"
              >
                <i className="ri-arrow-left-line"></i>
              </button>
              <button 
                onClick={nextReview}
                className="w-12 h-12 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-yellow-500/50 rounded-full flex items-center justify-center text-white transition-all duration-300"
              >
                <i className="ri-arrow-right-line"></i>
              </button>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => goToReview(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentReview 
                    ? 'bg-yellow-500' 
                    : 'bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>

        {/* All Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {reviews.map((review, index) => (
            <div key={review.id} className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-yellow-500/50 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h4 className="text-white font-semibold">{review.name}</h4>
                  <p className="text-gray-400 text-xs">{review.location}</p>
                </div>
                {review.verified && (
                  <div className="text-green-400">
                    <i className="ri-shield-check-fill"></i>
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-1 mb-3">
                {renderStars(review.rating)}
                <span className="text-gray-400 text-sm ml-2">{review.date}</span>
              </div>

              <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-3">
                {review.review}
              </p>

              <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded-lg p-3">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-gray-400 text-xs">Won on {review.gameWon}</p>
                    <p className="text-yellow-500 font-bold">{review.winAmount}</p>
                  </div>
                  <i className="ri-trophy-line text-yellow-500 text-xl"></i>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-2xl p-8">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Join Thousands of <strong>Winning Players</strong>
            </h3>
            <p className="text-gray-400 text-lg mb-6 max-w-2xl mx-auto">
              Experience the same excitement and wins as our verified players. Start your winning journey at Australia's most trusted online casino.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <a 
                href="https://fc8au.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-[#0a0e27] font-bold px-8 py-4 rounded-xl transition-all duration-300 flex items-center space-x-2 whitespace-nowrap"
              >
                <i className="ri-vip-crown-line"></i>
                <span>Join FC8AU Today</span>
              </a>
              <a 
                href="https://fc8au.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-yellow-500/50 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 flex items-center space-x-2 whitespace-nowrap"
              >
                <i className="ri-chat-3-line"></i>
                <span>Read More Reviews</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlayersReview;
