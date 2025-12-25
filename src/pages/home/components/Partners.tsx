const Partners = () => {
  const partners = [
    { name: 'SBOOMERANG', logo: 'https://fc8au.com/media/662139f1a8096d4ebb8b5.png', badge: 'NEW' },
    { name: 'S99AU', logo: 'https://fc8au.com/media/12014c60a8096badad852.png', badge: '' },
    { name: 'REC99AU', logo: 'https://fc8au.com/media/0fb609c1a8096d06f38c4.png', badge: '' },
    { name: 'DD8AU', logo: 'https://fc8au.com/media/5fd0c7488809612338866.png', badge: '' },
    { name: 'SPLINKOS', logo: 'https://fc8au.com/media/4baac9a1a8096afafa838.png', badge: 'POPULAR' },
    { name: 'M99', logo: 'https://fc8au.com/media/d1d07fc2ce196b4b0c0b5.png', badge: '' },
    { name: 'PP99', logo: 'https://fc8au.com/media/edbc58e2ce1964938bcd7.png', badge: '' },
    { name: 'YES77', logo: 'https://fc8au.com/media/bf0e9b13ce19632d595a0.png', badge: '' }
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-[#0a0e27] to-[#0f1435]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Trusted <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#ffd700]">Partners</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            <strong>FC8AU collaborates with industry-leading gaming providers and platforms to deliver exceptional entertainment</strong>
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {partners.map((partner, index) => (
            <div 
              key={index}
              className="relative group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-[#00d4ff]/50 transition-all duration-300 hover:transform hover:scale-105 cursor-pointer"
            >
              {partner.badge && (
                <div className="absolute top-3 right-3 px-3 py-1 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] rounded-full text-[#0a0e27] font-bold text-xs">
                  {partner.badge}
                </div>
              )}
              <div className="aspect-square flex items-center justify-center">
                <img 
                  src={partner.logo}
                  alt={`${partner.name} - FC8AU Partner`}
                  title={`${partner.name} - FC8AU Partner`}
                  className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <div className="text-center mt-4">
                <h3 className="text-white font-bold">{partner.name}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-gradient-to-r from-[#00d4ff]/10 to-[#ffd700]/10 border border-[#00d4ff]/30 rounded-3xl p-12 text-center">
          <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
            Ready to Start Winning?
          </h3>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            <strong>Join thousands of players already enjoying the ultimate gaming experience at FC8AU</strong>
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://fc8au.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 bg-gradient-to-r from-[#ffd700] to-[#ffed4e] text-[#0a0e27] rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-[#ffd700]/50 transition-all duration-300 transform hover:scale-105 whitespace-nowrap"
            >
              Register Now
              <i className="ri-arrow-right-line ml-2"></i>
            </a>
            <a 
              href="https://fc8au.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 bg-transparent border-2 border-[#00d4ff] text-white rounded-full font-bold text-lg hover:bg-[#00d4ff]/10 transition-all duration-300 whitespace-nowrap"
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;