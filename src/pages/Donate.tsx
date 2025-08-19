import React, { useState } from 'react';
import { Heart, CreditCard, Banknote, Globe, Shield, ArrowRight, CheckCircle } from 'lucide-react';
import Button from '../components/ui/Button';

const Donate: React.FC = () => {
  const [donationType, setDonationType] = useState<'one-time' | 'monthly'>('monthly');
  const [selectedAmount, setSelectedAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState<string>('');

  const donationTiers = [
    {
      amount: 25,
      title: "School Supplies",
      description: "Provides school supplies for 1 child for 3 months",
      icon: "📚"
    },
    {
      amount: 50,
      title: "Monthly Support",
      description: "Covers school fees and basic needs for 1 child",
      icon: "🎒"
    },
    {
      amount: 100,
      title: "Healthcare Package",
      description: "Provides healthcare for 2 children for 6 months",
      icon: "🏥"
    },
    {
      amount: 200,
      title: "Family Empowerment",
      description: "Supports a family with microfinance and training",
      icon: "👨‍👩‍👧‍👦"
    },
    {
      amount: 500,
      title: "Community Impact",
      description: "Funds community infrastructure improvements",
      icon: "🏘️"
    },
    {
      amount: 1000,
      title: "Transformational Gift",
      description: "Creates lasting change for an entire community",
      icon: "🌟"
    }
  ];

  const corporateTiers = [
    {
      amount: 5000,
      title: "Bronze Partner",
      benefits: ["Logo on website", "Quarterly impact reports", "Tax benefits"]
    },
    {
      amount: 10000,
      title: "Silver Partner",
      benefits: ["All Bronze benefits", "Annual site visit", "Custom impact presentation", "Social media recognition"]
    },
    {
      amount: 25000,
      title: "Gold Partner",
      benefits: ["All Silver benefits", "Dedicated program funding", "Board meeting presentations", "Employee engagement opportunities"]
    }
  ];

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value);
    setSelectedAmount(0);
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative py-20 gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Make a Donation</h1>
            <p className="text-xl md:text-2xl leading-relaxed">
              Your generosity creates ripples of hope that transform lives, 
              communities, and futures across the globe.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Impact Stats */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Every Dollar Counts</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See exactly how your donation creates measurable impact in children's lives.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { amount: "$10", impact: "School supplies for 1 child for 1 month" },
              { amount: "$25", impact: "Nutritious meals for 1 child for 2 weeks" },
              { amount: "$50", impact: "Healthcare checkup and treatment" },
              { amount: "$100", impact: "School fees for 1 child for 1 semester" }
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center hover-lift">
                <div className="text-3xl font-bold text-orange-600 mb-3">{item.amount}</div>
                <p className="text-gray-700">{item.impact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="section-padding">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Choose Your Donation Amount</h2>
              <p className="text-gray-600">Select an amount or enter a custom donation</p>
            </div>

            {/* Donation Type Toggle */}
            <div className="flex justify-center mb-8">
              <div className="bg-gray-100 p-1 rounded-lg flex">
                <button
                  onClick={() => setDonationType('monthly')}
                  className={`px-6 py-2 rounded-md font-medium transition-colors ${
                    donationType === 'monthly'
                      ? 'bg-orange-500 text-white shadow-md'
                      : 'text-gray-700 hover:text-orange-600'
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setDonationType('one-time')}
                  className={`px-6 py-2 rounded-md font-medium transition-colors ${
                    donationType === 'one-time'
                      ? 'bg-orange-500 text-white shadow-md'
                      : 'text-gray-700 hover:text-orange-600'
                  }`}
                >
                  One-time
                </button>
              </div>
            </div>

            {/* Donation Amounts */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {donationTiers.map((tier, index) => (
                <div
                  key={index}
                  onClick={() => handleAmountSelect(tier.amount)}
                  className={`p-6 border-2 rounded-xl cursor-pointer transition-all hover:shadow-lg ${
                    selectedAmount === tier.amount
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:border-orange-300'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">{tier.icon}</div>
                    <div className="text-2xl font-bold text-gray-800 mb-2">
                      ${tier.amount}{donationType === 'monthly' ? '/mo' : ''}
                    </div>
                    <h3 className="font-semibold text-gray-800 mb-2">{tier.title}</h3>
                    <p className="text-sm text-gray-600">{tier.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Custom Amount */}
            <div className="mb-8">
              <label className="block text-gray-700 font-medium mb-2">Or enter a custom amount:</label>
              <div className="relative max-w-sm mx-auto">
                <span className="absolute left-3 top-3 text-gray-500 text-lg">$</span>
                <input
                  type="number"
                  value={customAmount}
                  onChange={(e) => handleCustomAmountChange(e.target.value)}
                  placeholder="0.00"
                  className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg text-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
              </div>
            </div>

            {/* Payment Methods */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">Payment Methods</h3>
              <div className="flex justify-center space-x-4 flex-wrap">
                {[
                  { icon: CreditCard, label: "Credit Card" },
                  { icon: Banknote, label: "Bank Transfer" },
                  { icon: Globe, label: "PayPal" }
                ].map((method, index) => (
                  <div key={index} className="flex items-center space-x-2 bg-gray-50 px-4 py-2 rounded-lg">
                    <method.icon size={20} className="text-orange-600" />
                    <span className="text-sm text-gray-700">{method.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Security & Trust */}
            <div className="bg-green-50 p-4 rounded-lg mb-8">
              <div className="flex items-center justify-center space-x-2 text-green-700">
                <Shield size={20} />
                <span className="font-medium">Secure & Trusted</span>
              </div>
              <p className="text-sm text-green-600 text-center mt-1">
                256-bit SSL encryption • PCI DSS compliant • Your data is protected
              </p>
            </div>

            {/* Donate Button */}
            <div className="text-center">
              <Button size="lg" className="px-12">
                <Heart className="mr-2" size={24} />
                Donate ${customAmount || selectedAmount} {donationType === 'monthly' ? 'Monthly' : 'Now'}
              </Button>
              <p className="text-xs text-gray-500 mt-2">
                By donating, you agree to our terms and privacy policy
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Partnerships */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Corporate Partnerships</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Partner with us to create meaningful impact while building your corporate 
              social responsibility profile.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {corporateTiers.map((tier, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover-lift">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-orange-600 mb-2">
                    ${tier.amount.toLocaleString()}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800">{tier.title}</h3>
                </div>
                <ul className="space-y-3">
                  {tier.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6" variant="outline">
                  Learn More
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Ways to Give */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Other Ways to Give</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore different ways you can support our mission and create lasting impact.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Legacy Gifts",
                description: "Include us in your will or estate planning",
                icon: "🏛️"
              },
              {
                title: "Stock Donations",
                description: "Donate appreciated securities for tax benefits",
                icon: "📈"
              },
              {
                title: "Cryptocurrency",
                description: "Donate Bitcoin and other cryptocurrencies",
                icon: "₿"
              },
              {
                title: "Memorial Gifts",
                description: "Honor loved ones with meaningful donations",
                icon: "🌹"
              }
            ].map((option, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-xl shadow-lg hover-lift">
                <div className="text-4xl mb-4">{option.icon}</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{option.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{option.description}</p>
                <Button variant="outline" size="sm">
                  Learn More
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tax Information */}
      <section className="section-padding bg-orange-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Tax Deductible Donations</h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Tabitha Home International is a registered 501(c)(3) nonprofit organization. 
              Your donations are tax-deductible to the full extent allowed by law. 
              You will receive a tax receipt for your records.
            </p>
            <p className="text-sm text-gray-600">
              Tax ID: 12-3456789 | For questions about tax deductibility, please consult your tax advisor.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding gradient-earth text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Every Gift Makes a Difference</h2>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed">
              Whether large or small, your donation joins thousands of others 
              to create waves of positive change around the world.
            </p>
            <Button size="lg" href="/sponsor" className="bg-amber-500 hover:bg-amber-600">
              <ArrowRight className="mr-2" size={24} />
              Explore Sponsorship Options
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Donate;