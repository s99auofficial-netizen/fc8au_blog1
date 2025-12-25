import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Navbar from '../home/components/Navbar';
import Footer from '../home/components/Footer';

const PokiesPage = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category') || 'classic-slots';
  const [scrolled, setScrolled] = useState(false);

  // Game data for each category
  const gameCategories = {
    'classic-slots': {
      title: 'Classic Slots',
      description: 'Experience the nostalgia of traditional 3-reel slot machines with simple gameplay and classic symbols',
      games: [
        {
          id: 1,
          name: 'Lucky 7s Gold',
          provider: 'FC8 Exclusive',
          rtp: '98.2%',
          paylines: 5,
          image: 'https://readdy.ai/api/search-image?query=classic%20golden%20slot%20machine%20with%20lucky%20number%20seven%20symbols%20cherries%20bells%20and%20bars%20traditional%20casino%20style%20with%20vintage%20bronze%20frame%20elegant%20lighting%20professional%20photography&width=300&height=200&seq=classic1&orientation=landscape',
          popular: true,
          minBet: 0.10,
          maxBet: 100.00
        },
        {
          id: 2,
          name: 'Fruit Bonanza Classic',
          provider: 'Red Tiger',
          rtp: '96.8%',
          paylines: 3,
          image: 'https://readdy.ai/api/search-image?query=colorful%20fruit%20themed%20classic%20slot%20machine%20with%20cherries%20oranges%20lemons%20watermelons%20and%20grapes%20bright%20vibrant%20colors%20traditional%20three%20reel%20design%20professional%20casino%20photography&width=300&height=200&seq=classic2&orientation=landscape',
          popular: false,
          minBet: 0.05,
          maxBet: 50.00
        },
        {
          id: 3,
          name: 'Diamond Strike',
          provider: 'Pragmatic Play',
          rtp: '97.5%',
          paylines: 5,
          image: 'https://readdy.ai/api/search-image?query=luxurious%20diamond%20themed%20classic%20slot%20machine%20with%20sparkling%20gems%20precious%20stones%20and%20golden%20frames%20elegant%20casino%20atmosphere%20professional%20photography&width=300&height=200&seq=classic3&orientation=landscape',
          popular: true,
          minBet: 0.20,
          maxBet: 200.00
        },
        {
          id: 4,
          name: 'Golden Bell Classic',
          provider: 'NetEnt',
          rtp: '96.5%',
          paylines: 3,
          image: 'https://readdy.ai/api/search-image?query=traditional%20golden%20bell%20slot%20machine%20with%20classic%20casino%20symbols%20liberty%20bells%20horseshoes%20and%20four%20leaf%20clovers%20vintage%20style%20professional%20photography&width=300&height=200&seq=classic4&orientation=landscape',
          popular: false,
          minBet: 0.10,
          maxBet: 75.00
        },
        {
          id: 5,
          name: 'Aussie Gold Rush',
          provider: 'FC8 Exclusive',
          rtp: '97.8%',
          paylines: 5,
          image: 'https://readdy.ai/api/search-image?query=Australian%20gold%20rush%20themed%20classic%20slot%20machine%20with%20mining%20tools%20pickaxes%20gold%20nuggets%20and%20outback%20landscapes%20traditional%20three%20reel%20design%20professional%20photography&width=300&height=200&seq=classic5&orientation=landscape',
          popular: true,
          minBet: 0.25,
          maxBet: 150.00
        },
        {
          id: 6,
          name: 'Royal Crown Classic',
          provider: 'Microgaming',
          rtp: '96.9%',
          paylines: 3,
          image: 'https://readdy.ai/api/search-image?query=royal%20crown%20themed%20classic%20slot%20machine%20with%20golden%20crowns%20jewels%20and%20royal%20symbols%20elegant%20purple%20and%20gold%20color%20scheme%20traditional%20casino%20design%20professional%20photography&width=300&height=200&seq=classic6&orientation=landscape',
          popular: false,
          minBet: 0.15,
          maxBet: 100.00
        }
      ]
    },
    'video-slots': {
      title: 'Video Slots',
      description: '5-reel multi-line slots with advanced graphics, bonus features, and immersive gaming experiences',
      games: [
        {
          id: 7,
          name: 'Starburst Galaxy',
          provider: 'NetEnt',
          rtp: '97.1%',
          paylines: 243,
          image: 'https://readdy.ai/api/search-image?query=cosmic%20space%20themed%20video%20slot%20machine%20with%20colorful%20gems%20stars%20galaxies%20and%20nebula%20effects%20futuristic%20design%20with%20glowing%20elements%20professional%20gaming%20photography&width=300&height=200&seq=video1&orientation=landscape',
          popular: true,
          minBet: 0.20,
          maxBet: 200.00
        },
        {
          id: 8,
          name: 'Dragon\'s Fortune',
          provider: 'Pragmatic Play',
          rtp: '96.8%',
          paylines: 50,
          image: 'https://readdy.ai/api/search-image?query=majestic%20Chinese%20dragon%20themed%20video%20slot%20machine%20with%20golden%20dragons%20jade%20symbols%20and%20ancient%20temples%20mystical%20atmosphere%20with%20fire%20effects%20professional%20photography&width=300&height=200&seq=video2&orientation=landscape',
          popular: true,
          minBet: 0.25,
          maxBet: 250.00
        },
        {
          id: 9,
          name: 'Pirate Treasure Quest',
          provider: 'Red Tiger',
          rtp: '97.3%',
          paylines: 25,
          image: 'https://readdy.ai/api/search-image?query=pirate%20adventure%20themed%20video%20slot%20machine%20with%20treasure%20chests%20sailing%20ships%20skulls%20and%20tropical%20islands%20exciting%20adventure%20atmosphere%20professional%20gaming%20photography&width=300&height=200&seq=video3&orientation=landscape',
          popular: false,
          minBet: 0.10,
          maxBet: 100.00
        },
        {
          id: 10,
          name: 'Egyptian Pharaoh\'s Gold',
          provider: 'Play\'n GO',
          rtp: '96.7%',
          paylines: 30,
          image: 'https://readdy.ai/api/search-image?query=ancient%20Egyptian%20pharaoh%20themed%20video%20slot%20machine%20with%20pyramids%20golden%20masks%20hieroglyphs%20and%20sphinx%20mysterious%20desert%20atmosphere%20professional%20photography&width=300&height=200&seq=video4&orientation=landscape',
          popular: true,
          minBet: 0.15,
          maxBet: 150.00
        },
        {
          id: 11,
          name: 'Wild West Showdown',
          provider: 'Microgaming',
          rtp: '96.9%',
          paylines: 40,
          image: 'https://readdy.ai/api/search-image?query=wild%20west%20cowboy%20themed%20video%20slot%20machine%20with%20saloons%20horses%20revolvers%20and%20desert%20landscapes%20dusty%20frontier%20town%20atmosphere%20professional%20gaming%20photography&width=300&height=200&seq=video5&orientation=landscape',
          popular: false,
          minBet: 0.20,
          maxBet: 180.00
        },
        {
          id: 12,
          name: 'Mythical Legends',
          provider: 'FC8 Exclusive',
          rtp: '97.5%',
          paylines: 1024,
          image: 'https://readdy.ai/api/search-image?query=mythical%20fantasy%20themed%20video%20slot%20machine%20with%20unicorns%20phoenixes%20magical%20crystals%20and%20enchanted%20forests%20mystical%20glowing%20effects%20professional%20gaming%20photography&width=300&height=200&seq=video6&orientation=landscape',
          popular: true,
          minBet: 0.30,
          maxBet: 300.00
        }
      ]
    },
    'progressive-jackpots': {
      title: 'Progressive Jackpots',
      description: 'Life-changing progressive prizes that grow with every bet until someone wins the ultimate jackpot',
      games: [
        {
          id: 13,
          name: 'Mega Moolah Fortune',
          provider: 'Microgaming',
          rtp: '96.2%',
          paylines: 25,
          currentJackpot: 'AUD $8,247,392',
          image: 'https://readdy.ai/api/search-image?query=luxury%20progressive%20jackpot%20slot%20machine%20with%20massive%20golden%20coins%20falling%20from%20sky%20spectacular%20light%20beams%20and%20million%20dollar%20counters%20elegant%20casino%20atmosphere%20professional%20photography&width=300&height=200&seq=progressive1&orientation=landscape',
          popular: true,
          minBet: 0.25,
          maxBet: 6.25
        },
        {
          id: 14,
          name: 'Divine Fortune Mega',
          provider: 'NetEnt',
          rtp: '96.6%',
          paylines: 20,
          currentJackpot: 'AUD $3,891,567',
          image: 'https://readdy.ai/api/search-image?query=divine%20mythology%20themed%20progressive%20jackpot%20slot%20machine%20with%20Greek%20gods%20golden%20temples%20and%20heavenly%20light%20effects%20massive%20jackpot%20counter%20glowing%20professional%20photography&width=300&height=200&seq=progressive2&orientation=landscape',
          popular: true,
          minBet: 0.20,
          maxBet: 100.00
        },
        {
          id: 15,
          name: 'Arabian Nights Jackpot',
          provider: 'NetEnt',
          rtp: '95.6%',
          paylines: 10,
          currentJackpot: 'AUD $2,156,834',
          image: 'https://readdy.ai/api/search-image?query=Arabian%20nights%20themed%20progressive%20jackpot%20slot%20machine%20with%20magic%20lamps%20genies%20flying%20carpets%20and%20Middle%20Eastern%20palaces%20mystical%20atmosphere%20with%20golden%20jackpot%20display%20professional%20photography&width=300&height=200&seq=progressive3&orientation=landscape',
          popular: false,
          minBet: 0.15,
          maxBet: 75.00
        },
        {
          id: 16,
          name: 'Hall of Gods Mega',
          provider: 'NetEnt',
          rtp: '95.7%',
          paylines: 20,
          currentJackpot: 'AUD $1,743,921',
          image: 'https://readdy.ai/api/search-image?query=Norse%20mythology%20themed%20progressive%20jackpot%20slot%20machine%20with%20Viking%20gods%20Thor%20hammer%20Odin%20and%20Valhalla%20epic%20Nordic%20atmosphere%20with%20massive%20jackpot%20counter%20professional%20photography&width=300&height=200&seq=progressive4&orientation=landscape',
          popular: false,
          minBet: 0.20,
          maxBet: 50.00
        },
        {
          id: 17,
          name: 'King Cashalot',
          provider: 'Microgaming',
          rtp: '94.9%',
          paylines: 9,
          currentJackpot: 'AUD $987,456',
          image: 'https://readdy.ai/api/search-image?query=medieval%20king%20themed%20progressive%20jackpot%20slot%20machine%20with%20royal%20castle%20knights%20and%20golden%20crown%20massive%20treasure%20chest%20with%20jackpot%20counter%20regal%20atmosphere%20professional%20photography&width=300&height=200&seq=progressive5&orientation=landscape',
          popular: false,
          minBet: 0.45,
          maxBet: 45.00
        },
        {
          id: 18,
          name: 'FC8 Mega Jackpot',
          provider: 'FC8 Exclusive',
          rtp: '96.8%',
          paylines: 50,
          currentJackpot: 'AUD $5,432,178',
          image: 'https://readdy.ai/api/search-image?query=exclusive%20luxury%20progressive%20jackpot%20slot%20machine%20with%20FC8%20branding%20golden%20elements%20diamond%20symbols%20and%20spectacular%20money%20rain%20effects%20premium%20casino%20design%20professional%20photography&width=300&height=200&seq=progressive6&orientation=landscape',
          popular: true,
          minBet: 0.50,
          maxBet: 125.00
        }
      ]
    },
    'themed-slots': {
      title: 'Themed Slots',
      description: 'Immersive slot games featuring popular movies, TV shows, anime, and entertainment franchises',
      games: [
        {
          id: 19,
          name: 'Jurassic World Evolution',
          provider: 'Microgaming',
          rtp: '96.7%',
          paylines: 243,
          image: 'https://readdy.ai/api/search-image?query=Jurassic%20Park%20dinosaur%20themed%20slot%20machine%20with%20T-Rex%20velociraptors%20tropical%20jungle%20and%20volcanic%20landscape%20cinematic%20movie%20atmosphere%20professional%20gaming%20photography&width=300&height=200&seq=themed1&orientation=landscape',
          popular: true,
          minBet: 0.30,
          maxBet: 150.00
        },
        {
          id: 20,
          name: 'Game of Thrones Power',
          provider: 'Microgaming',
          rtp: '95.5%',
          paylines: 243,
          image: 'https://readdy.ai/api/search-image?query=Game%20of%20Thrones%20themed%20slot%20machine%20with%20iron%20throne%20dragons%20medieval%20castles%20and%20epic%20battle%20scenes%20fantasy%20atmosphere%20with%20fire%20effects%20professional%20photography&width=300&height=200&seq=themed2&orientation=landscape',
          popular: true,
          minBet: 0.15,
          maxBet: 60.00
        },
        {
          id: 21,
          name: 'Planet of the Apes',
          provider: 'NetEnt',
          rtp: '96.3%',
          paylines: 40,
          image: 'https://readdy.ai/api/search-image?query=Planet%20of%20the%20Apes%20movie%20themed%20slot%20machine%20with%20intelligent%20apes%20futuristic%20cities%20and%20post%20apocalyptic%20landscapes%20cinematic%20sci-fi%20atmosphere%20professional%20gaming%20photography&width=300&height=200&seq=themed3&orientation=landscape',
          popular: false,
          minBet: 0.20,
          maxBet: 200.00
        },
        {
          id: 22,
          name: 'Narcos Mexico',
          provider: 'NetEnt',
          rtp: '96.2%',
          paylines: 243,
          image: 'https://readdy.ai/api/search-image?query=Narcos%20TV%20show%20themed%20slot%20machine%20with%20Mexican%20landscapes%20vintage%20cars%20and%20dramatic%20scenes%20from%20the%20series%20intense%20atmosphere%20with%20golden%20sunset%20professional%20photography&width=300&height=200&seq=themed4&orientation=landscape',
          popular: true,
          minBet: 0.20,
          maxBet: 400.00
        },
        {
          id: 23,
          name: 'Vikings Valhalla Quest',
          provider: 'NetEnt',
          rtp: '96.1%',
          paylines: 25,
          image: 'https://readdy.ai/api/search-image?query=Vikings%20TV%20series%20themed%20slot%20machine%20with%20Norse%20warriors%20longships%20and%20Nordic%20landscapes%20epic%20battle%20atmosphere%20with%20dramatic%20lighting%20professional%20gaming%20photography&width=300&height=200&seq=themed5&orientation=landscape',
          popular: false,
          minBet: 0.25,
          maxBet: 125.00
        },
        {
          id: 24,
          name: 'Anime Warriors Saga',
          provider: 'FC8 Exclusive',
          rtp: '97.2%',
          paylines: 1024,
          image: 'https://readdy.ai/api/search-image?query=Japanese%20anime%20themed%20slot%20machine%20with%20colorful%20manga%20characters%20magical%20powers%20and%20fantasy%20landscapes%20vibrant%20anime%20art%20style%20with%20special%20effects%20professional%20photography&width=300&height=200&seq=themed6&orientation=landscape',
          popular: true,
          minBet: 0.40,
          maxBet: 200.00
        }
      ]
    },
    'aussie-special': {
      title: 'Aussie Special',
      description: 'Uniquely Australian slot games featuring local culture, wildlife, and landmarks designed for Aussie players',
      games: [
        {
          id: 25,
          name: 'Sydney Harbour Bridge',
          provider: 'FC8 Exclusive',
          rtp: '97.5%',
          paylines: 50,
          image: 'https://readdy.ai/api/search-image?query=Sydney%20Harbour%20Bridge%20themed%20slot%20machine%20with%20iconic%20bridge%20Opera%20House%20and%20Sydney%20skyline%20beautiful%20harbor%20views%20with%20golden%20sunset%20Australian%20landmarks%20professional%20photography&width=300&height=200&seq=aussie1&orientation=landscape',
          popular: true,
          minBet: 0.25,
          maxBet: 125.00
        },
        {
          id: 26,
          name: 'Outback Adventure',
          provider: 'Aristocrat',
          rtp: '96.8%',
          paylines: 30,
          image: 'https://readdy.ai/api/search-image?query=Australian%20outback%20themed%20slot%20machine%20with%20red%20desert%20landscapes%20Uluru%20kangaroos%20and%20Aboriginal%20art%20traditional%20Australian%20wilderness%20atmosphere%20professional%20photography&width=300&height=200&seq=aussie2&orientation=landscape',
          popular: true,
          minBet: 0.30,
          maxBet: 150.00
        },
        {
          id: 27,
          name: 'Koala Kingdom',
          provider: 'NextGen Gaming',
          rtp: '96.5%',
          paylines: 25,
          image: 'https://readdy.ai/api/search-image?query=cute%20koala%20themed%20slot%20machine%20with%20eucalyptus%20trees%20Australian%20forest%20wildlife%20and%20adorable%20koala%20families%20peaceful%20nature%20atmosphere%20professional%20photography&width=300&height=200&seq=aussie3&orientation=landscape',
          popular: false,
          minBet: 0.20,
          maxBet: 100.00
        },
        {
          id: 28,
          name: 'Great Barrier Reef',
          provider: 'FC8 Exclusive',
          rtp: '97.1%',
          paylines: 40,
          image: 'https://readdy.ai/api/search-image?query=Great%20Barrier%20Reef%20themed%20slot%20machine%20with%20colorful%20coral%20reefs%20tropical%20fish%20and%20underwater%20paradise%20vibrant%20marine%20life%20aquatic%20atmosphere%20professional%20photography&width=300&height=200&seq=aussie4&orientation=landscape',
          popular: true,
          minBet: 0.15,
          maxBet: 75.00
        },
        {
          id: 29,
          name: 'Melbourne Cup Glory',
          provider: 'Aristocrat',
          rtp: '96.3%',
          paylines: 20,
          image: 'https://readdy.ai/api/search-image?query=Melbourne%20Cup%20horse%20racing%20themed%20slot%20machine%20with%20thoroughbred%20horses%20racing%20track%20and%20Flemington%20Racecourse%20exciting%20sports%20atmosphere%20professional%20photography&width=300&height=200&seq=aussie5&orientation=landscape',
          popular: false,
          minBet: 0.10,
          maxBet: 50.00
        },
        {
          id: 30,
          name: 'Aussie BBQ Bash',
          provider: 'FC8 Exclusive',
          rtp: '96.9%',
          paylines: 243,
          image: 'https://readdy.ai/api/search-image?query=Australian%20BBQ%20themed%20slot%20machine%20with%20backyard%20barbecue%20meat%20pies%20and%20cold%20beers%20casual%20Australian%20lifestyle%20atmosphere%20professional%20photography&width=300&height=200&seq=aussie6&orientation=landscape',
          popular: false,
          minBet: 0.25,
          maxBet: 125.00
        }
      ]
    },
    'megaways': {
      title: 'Megaways™',
      description: 'Revolutionary gaming mechanics with up to 117,649 ways to win, cascading reels, and unlimited win potential',
      games: [
        {
          id: 31,
          name: 'Bonanza Gold Megaways',
          provider: 'Big Time Gaming',
          rtp: '96.5%',
          paylines: '117,649 ways',
          image: 'https://readdy.ai/api/search-image?query=gold%20mining%20Bonanza%20Megaways%20slot%20machine%20with%20dynamic%20reels%20mining%20carts%20and%20gold%20rush%20atmosphere%20innovative%20cascading%20symbols%20professional%20gaming%20photography&width=300&height=200&seq=megaways1&orientation=landscape',
          popular: true,
          minBet: 0.20,
          maxBet: 20.00
        },
        {
          id: 32,
          name: 'Extra Chilli Megaways',
          provider: 'Big Time Gaming',
          rtp: '96.8%',
          paylines: '117,649 ways',
          image: 'https://readdy.ai/api/search-image?query=Mexican%20chili%20pepper%20Megaways%20slot%20machine%20with%20spicy%20peppers%20sombreros%20and%20vibrant%20Mexican%20culture%20dynamic%20reel%20system%20professional%20gaming%20photography&width=300&height=200&seq=megaways2&orientation=landscape',
          popular: true,
          minBet: 0.10,
          maxBet: 40.00
        },
        {
          id: 33,
          name: 'Buffalo King Megaways',
          provider: 'Pragmatic Play',
          rtp: '96.5%',
          paylines: '200,704 ways',
          image: 'https://readdy.ai/api/search-image?query=American%20buffalo%20Megaways%20slot%20machine%20with%20wild%20buffalo%20herds%20prairie%20landscapes%20and%20Native%20American%20themes%20majestic%20wildlife%20atmosphere%20professional%20photography&width=300&height=200&seq=megaways3&orientation=landscape',
          popular: false,
          minBet: 0.20,
          maxBet: 100.00
        },
        {
          id: 34,
          name: 'Razor Shark Megaways',
          provider: 'Push Gaming',
          rtp: '96.7%',
          paylines: '117,649 ways',
          image: 'https://readdy.ai/api/search-image?query=underwater%20shark%20Megaways%20slot%20machine%20with%20fierce%20sharks%20ocean%20depths%20and%20marine%20predators%20thrilling%20aquatic%20atmosphere%20professional%20gaming%20photography&width=300&height=200&seq=megaways4&orientation=landscape',
          popular: true,
          minBet: 0.10,
          maxBet: 100.00
        },
        {
          id: 35,
          name: 'Great Rhino Megaways',
          provider: 'Pragmatic Play',
          rtp: '96.6%',
          paylines: '200,704 ways',
          image: 'https://readdy.ai/api/search-image?query=African%20safari%20rhino%20Megaways%20slot%20machine%20with%20rhinoceros%20savanna%20landscapes%20and%20wildlife%20safari%20adventure%20atmosphere%20professional%20photography&width=300&height=200&seq=megaways5&orientation=landscape',
          popular: false,
          minBet: 0.20,
          maxBet: 125.00
        },
        {
          id: 36,
          name: 'FC8 Megaways Master',
          provider: 'FC8 Exclusive',
          rtp: '97.2%',
          paylines: '248,832 ways',
          image: 'https://readdy.ai/api/search-image?query=futuristic%20Megaways%20slot%20machine%20with%20advanced%20technology%20holographic%20displays%20and%20maximum%20ways%20to%20win%20innovative%20gaming%20mechanics%20professional%20photography&width=300&height=200&seq=megaways6&orientation=landscape',
          popular: true,
          minBet: 0.25,
          maxBet: 200.00
        }
      ]
    }
  };

  const currentCategory = gameCategories[category];

  useEffect(() => {
    // Update page title and meta description for SEO based on category
    const categoryTitle = currentCategory?.title || 'Pokies';
    document.title = `${categoryTitle} - FC8AU | Premium Australian Online Casino Games`;
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', `Play ${categoryTitle.toLowerCase()} at FC8AU Australia. ${currentCategory?.description} Secure gaming, instant deposits, and 24/7 support for Australian players.`);
    }
    
    // Add canonical URL
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `https://fc8au.com/pokies?category=${category}`);
    }
  }, [category, currentCategory]);

  const handlePlayGame = (gameId: number) => {
    // Redirect to FC8AU for actual game play
    window.open('https://fc8au.com/', '_blank');
  };

  return (
    <div className="min-h-screen bg-[#0a0e27]">
      <header>
        <Navbar scrolled={scrolled} />
      </header>
      
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-gradient-to-b from-[#060918] to-[#0a0e27]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <Link 
                to="/#pokies" 
                className="inline-flex items-center text-[#00d4ff] hover:text-white mb-6 transition-colors duration-300"
              >
                <i className="ri-arrow-left-line mr-2" aria-hidden="true"></i>
                Back to All Categories
              </Link>
              
              <div className="inline-flex items-center space-x-2 bg-[#ffd700]/10 border border-[#ffd700]/30 rounded-full px-6 py-2 mb-6">
                <i className="ri-gamepad-line text-[#ffd700] text-xl" aria-hidden="true"></i>
                <span className="text-[#ffd700] font-semibold text-sm">Premium Games</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                <strong>{currentCategory.title}</strong>
              </h1>
              <p className="text-gray-400 text-lg max-w-4xl mx-auto leading-relaxed">
                {currentCategory.description}
              </p>
            </div>
          </div>
        </section>

        {/* Games Grid */}
        <section className="py-16 bg-[#0a0e27]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {currentCategory.games.map((game) => (
                <article 
                  key={game.id} 
                  className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-[#ffd700]/50 transition-all duration-500 hover:transform hover:scale-[1.02]"
                >
                  {/* Popular Badge */}
                  {game.popular && (
                    <div className="absolute top-4 right-4 z-10">
                      <span className="bg-gradient-to-r from-[#ff6b35] to-[#ff8c00] text-white font-bold text-xs px-3 py-1 rounded-full shadow-lg">
                        Popular
                      </span>
                    </div>
                  )}

                  {/* Game Image */}
                  <div className="relative w-full h-48 overflow-hidden">
                    <img 
                      src={game.image}
                      alt={`${game.name} - FC8AU premium pokies game with ${game.rtp} RTP`}
                      title={`${game.name} - Play at FC8AU Australia`}
                      className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <a 
                        href="https://fc8au.com/"
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="bg-[#ffd700] hover:bg-[#ffed4e] text-[#0a0e27] font-bold px-8 py-3 rounded-full shadow-xl transform scale-90 group-hover:scale-100 transition-all duration-300 whitespace-nowrap"
                        aria-label={`Play ${game.name} at FC8AU`}
                      >
                        <i className="ri-play-fill mr-2" aria-hidden="true"></i>
                        Play Now
                      </a>
                    </div>
                  </div>

                  {/* Game Info */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-white font-bold text-xl group-hover:text-[#ffd700] transition-colors duration-300">
                        <strong>{game.name}</strong>
                      </h3>
                      <span className="text-[#00d4ff] font-semibold text-sm" title="Return to Player percentage">
                        RTP {game.rtp}
                      </span>
                    </div>
                    
                    <p className="text-gray-400 text-sm mb-4">
                      by <strong>{game.provider}</strong>
                    </p>

                    {/* Game Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <span className="text-gray-500 text-xs">Paylines</span>
                        <p className="text-white font-semibold text-sm">
                          {(game as any).paylines || (game as any).currentJackpot ? 
                            (game as any).currentJackpot || (game as any).paylines : game.paylines}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500 text-xs">Bet Range</span>
                        <p className="text-white font-semibold text-sm">
                          <strong>AUD ${game.minBet} - ${game.maxBet}</strong>
                        </p>
                      </div>
                    </div>

                    {/* Progressive Jackpot Display */}
                    {(game as any).currentJackpot && (
                      <div className="bg-gradient-to-r from-[#ffd700]/20 to-[#ff8c00]/20 border border-[#ffd700]/30 rounded-lg p-3 mb-4">
                        <div className="text-center">
                          <span className="text-[#ffd700] text-xs font-semibold">Current Jackpot</span>
                          <p className="text-white font-bold text-lg">
                            <strong>{(game as any).currentJackpot}</strong>
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <a 
                        href="https://fc8au.com/"
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="flex-1 bg-gradient-to-r from-[#00d4ff] to-[#0066ff] hover:from-[#00bfff] hover:to-[#0080ff] text-white font-bold py-3 rounded-lg transition-all duration-300 whitespace-nowrap text-center"
                        aria-label={`Play ${game.name} for real money`}
                      >
                        Play Real
                      </a>
                      <a 
                        href="https://fc8au.com/"
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#ffd700]/50 text-white font-semibold px-4 py-3 rounded-lg transition-all duration-300 whitespace-nowrap text-center"
                        aria-label={`Try ${game.name} in demo mode`}
                      >
                        Demo
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Load More Button */}
            <div className="text-center mt-16">
              <a 
                href="https://fc8au.com/"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="bg-gradient-to-r from-[#ffd700] to-[#ff8c00] hover:from-[#ffed4e] hover:to-[#ffa500] text-[#0a0e27] font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap inline-block"
              >
                <i className="ri-refresh-line mr-2" aria-hidden="true"></i>
                Load More Games
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default PokiesPage;