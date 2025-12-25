import { useState, useEffect } from 'react';

const LiveTransactions = () => {
  const [transactions] = useState([
    { id: '61******951', amount: 'AUD 50.00', type: 'deposit', provider: 'VP' },
    { id: '61******562', amount: 'AUD 45.00', type: 'withdraw', provider: 'EPICWIN' },
    { id: '61******945', amount: 'AUD 30.00', type: 'deposit', provider: 'JILI' },
    { id: '61******083', amount: 'AUD 50.00', type: 'withdraw', provider: 'BNG' },
    { id: '61******081', amount: 'AUD 202.77', type: 'deposit', provider: 'VP' },
    { id: '61******283', amount: 'AUD 93.00', type: 'withdraw', provider: 'ILOVEU' }
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % transactions.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [transactions.length]);

  return (
    <section className="py-24 px-6 bg-[#0a0e27] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-[#00ff00]/10 border border-[#00ff00]/30 rounded-full px-6 py-2 mb-6">
            <div className="w-3 h-3 bg-[#00ff00] rounded-full animate-pulse"></div>
            <span className="text-[#00ff00] font-bold text-sm">LIVE TRANSACTIONS</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Real-Time <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#ffd700]">Activity</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            <strong>Watch live deposits and withdrawals happening right now on FC8AU platform</strong>
          </p>
        </div>

        {/* Transactions Display */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Deposits */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#00ff00] to-[#00cc00] rounded-xl flex items-center justify-center">
                  <i className="ri-arrow-down-circle-line text-white text-2xl"></i>
                </div>
                <h3 className="text-white font-bold text-2xl">Deposits</h3>
              </div>
              <div className="space-y-3">
                {transactions.filter(t => t.type === 'deposit').map((transaction, index) => (
                  <div 
                    key={index}
                    className="flex items-center justify-between bg-[#00ff00]/5 border border-[#00ff00]/20 rounded-xl p-4 hover:bg-[#00ff00]/10 transition-all duration-300"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-[#00ff00]/20 rounded-lg flex items-center justify-center">
                        <i className="ri-user-line text-[#00ff00]"></i>
                      </div>
                      <div>
                        <div className="text-white font-semibold">{transaction.id}</div>
                        <div className="text-gray-400 text-xs">{transaction.provider}</div>
                      </div>
                    </div>
                    <div className="text-[#00ff00] font-bold">{transaction.amount}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Withdrawals */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#ff4444] to-[#cc0000] rounded-xl flex items-center justify-center">
                  <i className="ri-arrow-up-circle-line text-white text-2xl"></i>
                </div>
                <h3 className="text-white font-bold text-2xl">Withdrawals</h3>
              </div>
              <div className="space-y-3">
                {transactions.filter(t => t.type === 'withdraw').map((transaction, index) => (
                  <div 
                    key={index}
                    className="flex items-center justify-between bg-[#ff4444]/5 border border-[#ff4444]/20 rounded-xl p-4 hover:bg-[#ff4444]/10 transition-all duration-300"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-[#ff4444]/20 rounded-lg flex items-center justify-center">
                        <i className="ri-user-line text-[#ff4444]"></i>
                      </div>
                      <div>
                        <div className="text-white font-semibold">{transaction.id}</div>
                        <div className="text-gray-400 text-xs">{transaction.provider}</div>
                      </div>
                    </div>
                    <div className="text-[#ff4444] font-bold">{transaction.amount}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/10">
            <div className="text-center">
              <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#0099ff] mb-2">
                1,247
              </div>
              <div className="text-gray-400 text-sm font-semibold">Today's Deposits</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] to-[#ffed4e] mb-2">
                983
              </div>
              <div className="text-gray-400 text-sm font-semibold">Today's Withdrawals</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#0099ff] mb-2">
                &lt; 5min
              </div>
              <div className="text-gray-400 text-sm font-semibold">Avg Processing Time</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveTransactions;