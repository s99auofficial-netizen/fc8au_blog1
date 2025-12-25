
const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20futuristic%20casino%20interior%20with%20neon%20lights%2C%20holographic%20displays%2C%20sleek%20gaming%20machines%2C%20dark%20blue%20and%20electric%20cyan%20lighting%2C%20professional%20gambling%20atmosphere%2C%20high-tech%20casino%20floor%20with%20golden%20accents%20and%20digital%20elements&width=1920&height=1080&seq=hero-bg-001&orientation=landscape')`
        }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center w-full">
        <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          <strong>Australia's Premier</strong><br />
          <span className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] bg-clip-text text-transparent">
            <strong>Online Casino Platform</strong>
          </span>
        </h2>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
          Experience the ultimate <strong>online casino gaming</strong> with <strong>5000+ premium pokies</strong>, <strong>live dealer games</strong>, and <strong>sports betting</strong>. Join FC8AU today and claim your exclusive <strong>AUD 500 welcome bonus</strong>!
        </p>

        {/* Stats */}
        <div className="flex flex-wrap justify-center items-center gap-8 mb-12">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-[#00d4ff]/20 border border-[#00d4ff]/50 rounded-xl flex items-center justify-center">
              <i className="ri-trophy-line text-[#00d4ff] text-2xl" aria-hidden="true"></i>
            </div>
            <div className="text-left">
              <div className="text-2xl font-bold text-white">5000+</div>
              <div className="text-sm text-gray-400">Casino Games</div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-[#ffd700]/20 border border-[#ffd700]/50 rounded-xl flex items-center justify-center">
              <i className="ri-vip-crown-line text-[#ffd700] text-2xl" aria-hidden="true"></i>
            </div>
            <div className="text-left">
              <div className="text-2xl font-bold text-white">24/7</div>
              <div className="text-sm text-gray-400">Live Support</div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-[#00ff88]/20 border border-[#00ff88]/50 rounded-xl flex items-center justify-center">
              <i className="ri-shield-check-line text-[#00ff88] text-2xl" aria-hidden="true"></i>
            </div>
            <div className="text-left">
              <div className="text-2xl font-bold text-white">100%</div>
              <div className="text-sm text-gray-400">Secure Gaming</div>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a 
            href="https://t.ly/mBD_v"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] hover:from-[#00b8e6] hover:to-[#0052cc] text-white font-bold px-10 py-5 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg shadow-[#00d4ff]/30 cursor-pointer whitespace-nowrap text-lg"
            aria-label="Register free account at FC8AU online casino"
          >
            <i className="ri-user-add-line mr-2" aria-hidden="true"></i>
            Register Free Now
          </a>
          <a 
            href="https://t.ly/mBD_v"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 hover:border-[#ffd700]/50 text-white font-bold px-10 py-5 rounded-xl transition-all duration-300 cursor-pointer whitespace-nowrap text-lg"
            aria-label="Claim 500 AUD welcome bonus at FC8AU"
          >
            <i className="ri-gift-line mr-2" aria-hidden="true"></i>
            Claim AUD 500 Bonus
          </a>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-gray-400">
          <div className="flex items-center space-x-2">
            <i className="ri-shield-check-line text-[#00ff88]" aria-hidden="true"></i>
            <span>Licensed & Regulated</span>
          </div>
          <div className="flex items-center space-x-2">
            <i className="ri-lock-line text-[#00d4ff]" aria-hidden="true"></i>
            <span>SSL Encrypted</span>
          </div>
          <div className="flex items-center space-x-2">
            <i className="ri-customer-service-2-line text-[#ffd700]" aria-hidden="true"></i>
            <span>24/7 Customer Support</span>
          </div>
          <div className="flex items-center space-x-2">
            <i className="ri-flashlight-line text-[#ff6b6b]" aria-hidden="true"></i>
            <span>Instant Withdrawals</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <a href="#features" className="flex flex-col items-center space-y-2 text-white/60 hover:text-white transition-colors duration-300 cursor-pointer" aria-label="Scroll down to features section">
          <span className="text-xs uppercase tracking-wider">Scroll Down</span>
          <i className="ri-arrow-down-line text-2xl" aria-hidden="true"></i>
        </a>
      </div>
    </section>
  );
};

export default Hero;
