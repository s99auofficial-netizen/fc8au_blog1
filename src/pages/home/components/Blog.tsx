const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      category: "Industry Insights",
      title: "The Evolution of Online Casino Gaming in Australia: A Comprehensive Guide",
      excerpt: "Discover how online casino gaming has transformed the Australian gambling landscape, from traditional pokies to cutting-edge live dealer experiences. Learn about the latest trends, regulations, and innovations shaping the future of digital gaming in Australia.",
      image: "https://readdy.ai/api/search-image?query=modern%20futuristic%20online%20casino%20gaming%20interface%20with%20holographic%20displays%20showing%20poker%20cards%20roulette%20wheels%20and%20slot%20machines%20in%20sleek%20dark%20blue%20and%20cyan%20color%20scheme%20with%20Australian%20landmarks%20subtly%20integrated%20in%20background%20professional%20photography%20high%20quality&width=800&height=500&seq=blog1&orientation=landscape",
      date: "December 28, 2024",
      readTime: "8 min read",
      author: "FC8AU Editorial Team"
    },
    {
      id: 2,
      category: "Gaming Strategy",
      title: "Mastering Pokies: Expert Strategies for Maximizing Your Winning Potential",
      excerpt: "Unlock the secrets to successful pokie gaming with proven strategies from industry experts. From understanding RTP percentages to bankroll management, this comprehensive guide covers everything you need to know about playing pokies responsibly and effectively.",
      image: "https://readdy.ai/api/search-image?query=vibrant%20colorful%20slot%20machine%20reels%20spinning%20with%20golden%20coins%20and%20lucky%20symbols%20in%20motion%20against%20dark%20elegant%20background%20with%20electric%20blue%20accents%20professional%20casino%20photography%20high%20resolution&width=800&height=500&seq=blog2&orientation=landscape",
      date: "December 25, 2024",
      readTime: "6 min read",
      author: "Gaming Strategy Experts"
    },
    {
      id: 3,
      category: "Live Casino",
      title: "The Rise of Live Dealer Games: Bringing Authentic Casino Experience Home",
      excerpt: "Experience the thrill of real-time gaming with professional dealers from the comfort of your home. Explore how advanced streaming technology and interactive features are revolutionizing the online casino experience, making it more immersive than ever before.",
      image: "https://readdy.ai/api/search-image?query=professional%20female%20casino%20dealer%20in%20elegant%20attire%20dealing%20cards%20at%20luxurious%20blackjack%20table%20with%20multiple%20camera%20angles%20and%20high%20tech%20streaming%20equipment%20dark%20sophisticated%20ambiance%20with%20golden%20lighting%20professional%20photography&width=800&height=500&seq=blog3&orientation=landscape",
      date: "December 22, 2024",
      readTime: "7 min read",
      author: "Live Gaming Specialists"
    },
    {
      id: 4,
      category: "Sports Betting",
      title: "Sports Betting in Australia: Trends, Tips, and Responsible Gaming Practices",
      excerpt: "Navigate the exciting world of sports betting with confidence. Learn about popular betting markets, odds calculation, in-play betting strategies, and essential responsible gambling practices to ensure a safe and enjoyable betting experience.",
      image: "https://readdy.ai/api/search-image?query=dynamic%20sports%20betting%20concept%20with%20multiple%20screens%20showing%20live%20football%20cricket%20rugby%20matches%20with%20betting%20odds%20statistics%20and%20graphs%20in%20modern%20dark%20interface%20with%20cyan%20highlights%20professional%20sports%20photography&width=800&height=500&seq=blog4&orientation=landscape",
      date: "December 20, 2024",
      readTime: "9 min read",
      author: "Sports Betting Analysts"
    },
    {
      id: 5,
      category: "Security & Trust",
      title: "Online Casino Security: How FC8AU Protects Your Gaming Experience",
      excerpt: "Understanding the importance of security in online gaming is crucial. Discover the advanced encryption technologies, licensing requirements, and responsible gaming measures that ensure your personal information and funds remain safe while you enjoy premium casino entertainment.",
      image: "https://readdy.ai/api/search-image?query=cyber%20security%20concept%20with%20digital%20shield%20protecting%20casino%20chips%20and%20cards%20surrounded%20by%20encryption%20codes%20and%20security%20locks%20in%20dark%20blue%20and%20cyan%20color%20scheme%20with%20futuristic%20holographic%20elements%20professional%20technology%20photography&width=800&height=500&seq=blog5&orientation=landscape",
      date: "December 18, 2024",
      readTime: "5 min read",
      author: "Security Team"
    },
    {
      id: 6,
      category: "Payment Methods",
      title: "Fast and Secure Transactions: A Guide to Online Casino Payment Options",
      excerpt: "Explore the diverse range of payment methods available for Australian players, from traditional bank transfers to modern cryptocurrency options. Learn about processing times, security features, and how to choose the best payment method for your gaming needs.",
      image: "https://readdy.ai/api/search-image?query=modern%20digital%20payment%20concept%20showing%20credit%20cards%20cryptocurrency%20wallets%20and%20bank%20transfer%20icons%20with%20secure%20transaction%20symbols%20in%20sleek%20dark%20interface%20with%20golden%20and%20cyan%20accents%20professional%20financial%20photography&width=800&height=500&seq=blog6&orientation=landscape",
      date: "December 15, 2024",
      readTime: "6 min read",
      author: "Payment Solutions Team"
    }
  ];

  return (
    <section id="blog" className="py-24 bg-gradient-to-b from-[#0a0e27] to-[#060918]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#00d4ff]/10 border border-[#00d4ff]/30 rounded-full px-6 py-2 mb-6">
            <i className="ri-article-line text-[#00d4ff] text-xl"></i>
            <span className="text-[#00d4ff] font-semibold text-sm">Gaming Insights</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <strong>Latest News & Expert Guides</strong>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Stay informed with the latest trends, strategies, and insights from the world of <strong>online casino gaming</strong>, <strong>sports betting</strong>, and <strong>responsible gambling practices</strong> in Australia.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article key={post.id} className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-[#00d4ff]/50 transition-all duration-500 hover:transform hover:scale-[1.02] cursor-pointer">
              {/* Image */}
              <div className="relative w-full h-56 overflow-hidden">
                <img 
                  src={post.image}
                  alt={post.title}
                  title={`${post.title} - FC8AU Blog`}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#00d4ff] text-[#0a0e27] font-bold text-xs px-4 py-2 rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta Info */}
                <div className="flex items-center space-x-4 text-xs text-gray-400 mb-4">
                  <div className="flex items-center space-x-1">
                    <i className="ri-calendar-line"></i>
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <i className="ri-time-line"></i>
                    <span>{post.readTime}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-white font-bold text-lg mb-3 leading-tight group-hover:text-[#00d4ff] transition-colors duration-300">
                  <a href={`#blog-${post.id}`}>
                    <strong>{post.title}</strong>
                  </a>
                </h3>

                {/* Excerpt */}
                <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Author & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-[#00d4ff] to-[#0066ff] rounded-full flex items-center justify-center">
                      <i className="ri-user-line text-white text-sm"></i>
                    </div>
                    <span className="text-gray-400 text-xs">{post.author}</span>
                  </div>
                  <a 
                    href={`#blog-${post.id}`}
                    className="text-[#00d4ff] font-semibold text-sm flex items-center space-x-1 hover:space-x-2 transition-all duration-300"
                  >
                    <span>Read More</span>
                    <i className="ri-arrow-right-line"></i>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <a 
            href="#all-articles"
            className="inline-flex items-center space-x-2 bg-white/5 hover:bg-[#00d4ff]/20 border border-white/10 hover:border-[#00d4ff]/50 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 cursor-pointer whitespace-nowrap"
          >
            <span>View All Articles</span>
            <i className="ri-arrow-right-line"></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Blog;
