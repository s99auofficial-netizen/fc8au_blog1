
import { useState } from 'react';

const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const faqData = [
    {
      id: 1,
      category: 'Account & Registration',
      questions: [
        {
          id: 101,
          question: 'Is FC8AU a legal online entertainment platform?',
          answer: 'Yes, FC8AU is a properly licensed online entertainment platform that holds relevant licenses, ensuring a safe and reliable gaming environment for Australian players. We strictly comply with local laws and regulations to protect player rights.'
        },
        {
          id: 102,
          question: 'What information is required for registration?',
          answer: 'Registration requires basic personal information including name, email, phone number, and date of birth. This information is used for account verification and security protection, and we promise to strictly protect your privacy.'
        },
        {
          id: 103,
          question: 'Can I create multiple accounts?',
          answer: 'Each player can only have one FC8AU account. Creating multiple accounts violates our terms of service and may result in account suspension. If you forget your account information, please contact customer service for assistance.'
        }
      ]
    },
    {
      id: 2,
      category: 'Deposits & Withdrawals',
      questions: [
        {
          id: 201,
          question: 'What is the minimum deposit amount?',
          answer: 'FC8AU\'s minimum deposit amount is AUD $10. We support multiple payment methods including bank cards and e-wallets, making it easy to start your gaming journey.'
        },
        {
          id: 202,
          question: 'How long do withdrawals take to process?',
          answer: 'Withdrawal processing times depend on the payment method: E-wallets usually arrive within 2-24 hours, bank transfers take 1-5 business days. First-time withdrawals may require additional identity verification time.'
        },
        {
          id: 203,
          question: 'Are there withdrawal fees?',
          answer: 'FC8AU does not charge withdrawal fees, but your bank or payment provider may charge related fees. Please consult your bank or payment service provider for specific fees.'
        }
      ]
    },
    {
      id: 3,
      category: 'Gaming Related',
      questions: [
        {
          id: 301,
          question: 'Can I try games for free?',
          answer: 'Yes! Most pokies games offer a free play mode where you can experience the game without using real money. This is a great way to familiarize yourself with game rules and special features.'
        },
        {
          id: 302,
          question: 'Are game results fair?',
          answer: 'All games use certified Random Number Generators (RNG) to ensure game results are completely random and fair. We regularly undergo third-party audits to guarantee game fairness.'
        },
        {
          id: 303,
          question: 'How can I improve my chances of winning?',
          answer: 'Game results are completely random and cannot be predicted or influenced. We recommend setting a budget, playing responsibly, and enjoying the entertainment process. Remember, gaming should be for entertainment, not a way to make money.'
        }
      ]
    },
    {
      id: 4,
      category: 'Bonuses & Promotions',
      questions: [
        {
          id: 401,
          question: 'How do I claim the welcome bonus?',
          answer: 'The welcome bonus is automatically added to your account after new player registration and first deposit completion. Some bonuses may require entering a promotional code, please check specific activity terms.'
        },
        {
          id: 402,
          question: 'Do bonuses have expiration dates?',
          answer: 'Yes, most bonuses have validity periods, usually 7-30 days. Please use bonuses before they expire, as expired bonuses will be automatically removed. Please check specific terms for exact periods.'
        },
        {
          id: 403,
          question: 'What are wagering requirements?',
          answer: 'Wagering requirements mean you need to bet a certain multiple of the bonus amount before you can withdraw the bonus. For example, 40x wagering requirement means you need to bet 40 times the bonus amount.'
        }
      ]
    }
  ];

  return (
    <div id="faq" className="bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-600">
            Quickly find answers to your most common questions
          </p>
        </div>

        {/* FAQ Categories */}
        {faqData.map((category) => (
          <div key={category.id} className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <span className="w-8 h-8 bg-[#00d4ff] text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                {category.id}
              </span>
              {category.category}
            </h3>
            
            <div className="space-y-4">
              {category.questions.map((item) => (
                <div key={item.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                  <button
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-300"
                  >
                    <span className="text-lg font-semibold text-gray-900 pr-4">
                      {item.question}
                    </span>
                    <i className={`ri-arrow-down-s-line text-2xl text-gray-400 transition-transform duration-300 ${
                      openItems.includes(item.id) ? 'rotate-180' : ''
                    }`}></i>
                  </button>
                  
                  <div className={`transition-all duration-300 ${
                    openItems.includes(item.id) 
                      ? 'max-h-96 opacity-100' 
                      : 'max-h-0 opacity-0'
                  } overflow-hidden`}>
                    <div className="px-6 pb-4 border-t border-gray-100">
                      <p className="text-gray-600 pt-4 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Still Need Help */}
        <div className="bg-white rounded-2xl p-8 mt-12 text-center border border-gray-200">
          <i className="ri-customer-service-2-line text-4xl text-[#00d4ff] mb-4"></i>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Have Other Questions?</h3>
          <p className="text-gray-600 mb-6">
            Our professional customer service team is always ready to help you
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://fc8au.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#00d4ff] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#0099cc] transition-colors duration-300 whitespace-nowrap"
            >
              Contact Support
            </a>
            <a
              href="https://fc8au.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-[#00d4ff] text-[#00d4ff] px-8 py-3 rounded-lg font-semibold hover:bg-[#00d4ff] hover:text-white transition-colors duration-300 whitespace-nowrap"
            >
              Submit Ticket
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
