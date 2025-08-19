import React, { useState } from 'react';
import { Heart, MapPin, Calendar, BookOpen, User, ArrowRight, Star } from 'lucide-react';
import Button from '../components/ui/Button';

const SponsorChild: React.FC = () => {
  const [selectedChild, setSelectedChild] = useState<number | null>(null);
  const [sponsorshipType, setSponsorshipType] = useState<'monthly' | 'annual'>('monthly');

  const children = [
    {
      id: 1,
      name: "Amara Okonkwo",
      age: 8,
      location: "Lagos, Nigeria",
      story: "Amara loves mathematics and dreams of becoming an engineer. She lives with her grandmother and needs support for school fees and supplies.",
      needs: ["School fees", "School supplies", "Uniforms", "Healthcare"],
      image: "https://images.pexels.com/photos/8926515/pexels-photo-8926515.jpeg?auto=compress&cs=tinysrgb&w=400",
      monthlyNeed: 45,
      education: "Primary School - Grade 3",
      interests: ["Mathematics", "Drawing", "Soccer"]
    },
    {
      id: 2,
      name: "Samuel Kirui",
      age: 12,
      location: "Nairobi, Kenya",
      story: "Samuel is passionate about reading and wants to become a teacher. He helps his mother with farming and needs educational support.",
      needs: ["School fees", "Books", "Tutoring", "Nutrition support"],
      image: "https://images.pexels.com/photos/8926567/pexels-photo-8926567.jpeg?auto=compress&cs=tinysrgb&w=400",
      monthlyNeed: 50,
      education: "Primary School - Grade 6",
      interests: ["Reading", "Science", "Football"]
    },
    {
      id: 3,
      name: "Grace Nakamura",
      age: 10,
      location: "Kampala, Uganda",
      story: "Grace enjoys singing and art. She lives with her aunt and dreams of becoming a doctor to help children in her community.",
      needs: ["School fees", "Medical care", "School materials", "Nutrition"],
      image: "https://images.pexels.com/photos/8926574/pexels-photo-8926574.jpeg?auto=compress&cs=tinysrgb&w=400",
      monthlyNeed: 40,
      education: "Primary School - Grade 4",
      interests: ["Singing", "Art", "Helping others"]
    },
    {
      id: 4,
      name: "Emmanuel Kwame",
      age: 14,
      location: "Accra, Ghana",
      story: "Emmanuel excels in science and hopes to study medicine. He takes care of his younger siblings and needs scholarship support.",
      needs: ["High school fees", "Science materials", "Healthcare", "Mentorship"],
      image: "https://images.pexels.com/photos/8926563/pexels-photo-8926563.jpeg?auto=compress&cs=tinysrgb&w=400",
      monthlyNeed: 65,
      education: "Secondary School - Form 2",
      interests: ["Science", "Technology", "Leadership"]
    },
    {
      id: 5,
      name: "Fatima Al-Hassan",
      age: 9,
      location: "Cairo, Egypt",
      story: "Fatima loves learning languages and dreams of becoming a translator. She needs support to continue her education.",
      needs: ["School fees", "Language books", "Computer access", "Healthcare"],
      image: "https://images.pexels.com/photos/8926570/pexels-photo-8926570.jpeg?auto=compress&cs=tinysrgb&w=400",
      monthlyNeed: 48,
      education: "Primary School - Grade 4",
      interests: ["Languages", "Writing", "Culture"]
    },
    {
      id: 6,
      name: "David Mwangi",
      age: 11,
      location: "Mombasa, Kenya",
      story: "David is creative and loves building things. He wants to become an architect and needs support for his education and art supplies.",
      needs: ["School fees", "Art supplies", "Building materials", "Mentorship"],
      image: "https://images.pexels.com/photos/8926529/pexels-photo-8926529.jpeg?auto=compress&cs=tinysrgb&w=400",
      monthlyNeed: 42,
      education: "Primary School - Grade 5",
      interests: ["Building", "Art", "Mathematics"]
    }
  ];

  const sponsorshipTiers = [
    {
      amount: 35,
      title: "Basic Support",
      description: "Provides school fees and basic supplies",
      includes: ["School fees", "Basic supplies", "Progress reports"]
    },
    {
      amount: 50,
      title: "Full Support",
      description: "Comprehensive support including healthcare",
      includes: ["School fees", "Supplies & uniforms", "Healthcare", "Nutrition support", "Progress reports", "Direct communication"]
    },
    {
      amount: 75,
      title: "Premium Support",
      description: "Complete support plus enrichment activities",
      includes: ["Everything in Full Support", "Extracurricular activities", "Tutoring support", "Holiday gifts", "Annual visit opportunity"]
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative py-20 gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Sponsor a Child</h1>
            <p className="text-xl md:text-2xl leading-relaxed">
              Change a life forever. Connect with a child and provide the support 
              they need to build a brighter future.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">How Child Sponsorship Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your sponsorship creates a personal connection that transforms a child's life 
              and empowers their entire community.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                step: "01",
                title: "Choose Your Child",
                description: "Browse profiles and select a child whose story resonates with you."
              },
              {
                step: "02",
                title: "Start Your Sponsorship",
                description: "Set up your monthly or annual sponsorship and receive your welcome packet."
              },
              {
                step: "03",
                title: "Stay Connected",
                description: "Exchange letters, receive updates, and watch your child grow and thrive."
              }
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">{step.step}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Children Profiles */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Meet the Children</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Each child has a unique story and dreams for the future. 
              Your sponsorship can help make those dreams come true.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {children.map((child) => (
              <div key={child.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover-lift">
                <div className="relative">
                  <img 
                    src={child.image} 
                    alt={child.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    ${child.monthlyNeed}/month
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-semibold text-gray-800">{child.name}</h3>
                    <div className="flex items-center text-gray-600 text-sm">
                      <Calendar className="w-4 h-4 mr-1" />
                      {child.age} years old
                    </div>
                  </div>
                  
                  <div className="flex items-center text-gray-600 text-sm mb-3">
                    <MapPin className="w-4 h-4 mr-1" />
                    {child.location}
                  </div>
                  
                  <div className="flex items-center text-gray-600 text-sm mb-4">
                    <BookOpen className="w-4 h-4 mr-1" />
                    {child.education}
                  </div>
                  
                  <p className="text-gray-700 text-sm mb-4 leading-relaxed">{child.story}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-800 mb-2">Interests:</h4>
                    <div className="flex flex-wrap gap-2">
                      {child.interests.map((interest, index) => (
                        <span key={index} className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs">
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-800 mb-2">Current Needs:</h4>
                    <div className="space-y-1">
                      {child.needs.slice(0, 3).map((need, index) => (
                        <div key={index} className="flex items-center text-sm text-gray-600">
                          <Star className="w-3 h-3 text-orange-500 mr-2" />
                          {need}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full" 
                    onClick={() => setSelectedChild(child.id)}
                  >
                    <Heart className="mr-2" size={16} />
                    Sponsor {child.name}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsorship Tiers */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Choose Your Sponsorship Level</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Different levels of support provide different levels of impact. 
              Choose the option that works best for you.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {sponsorshipTiers.map((tier, index) => (
              <div key={index} className={`bg-white rounded-xl shadow-lg p-6 hover-lift ${index === 1 ? 'border-2 border-orange-500' : ''}`}>
                {index === 1 && (
                  <div className="bg-orange-500 text-white text-center py-2 rounded-lg mb-4 font-medium">
                    Most Popular
                  </div>
                )}
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-gray-800 mb-2">${tier.amount}</div>
                  <p className="text-gray-600">per month</p>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{tier.title}</h3>
                <p className="text-gray-600 mb-4">{tier.description}</p>
                <ul className="space-y-2 mb-6">
                  {tier.includes.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center text-sm text-gray-700">
                      <Star className="w-4 h-4 text-orange-500 mr-2" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button 
                  variant={index === 1 ? 'primary' : 'outline'} 
                  className="w-full"
                >
                  Select This Level
                </Button>
              </div>
            ))}
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center space-x-8 mb-6">
              <button
                onClick={() => setSponsorshipType('monthly')}
                className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                  sponsorshipType === 'monthly'
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setSponsorshipType('annual')}
                className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                  sponsorshipType === 'annual'
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Annual (Save 10%)
              </button>
            </div>
            <p className="text-gray-600">
              {sponsorshipType === 'annual' && "Save 10% with annual payment and provide more predictable support for your sponsored child."}
            </p>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Your Sponsorship Impact</h2>
              <div className="space-y-4">
                {[
                  "Provides a full year of quality education",
                  "Ensures regular healthcare and medical treatment",
                  "Supplies nutritious meals and clean water access",
                  "Offers mentorship and life skills development",
                  "Creates opportunities for family empowerment",
                  "Builds stronger, more resilient communities"
                ].map((impact, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Star className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700 text-lg">{impact}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.pexels.com/photos/8926527/pexels-photo-8926527.jpeg?auto=compress&cs=tinysrgb&w=600" 
                alt="Children in school"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding gradient-earth text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Start Sponsoring Today</h2>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed">
              A child is waiting for someone like you to believe in their potential. 
              Your sponsorship is more than financial support—it's hope, opportunity, and love.
            </p>
            <Button size="lg" href="/contact" className="bg-amber-500 hover:bg-amber-600">
              <Heart className="mr-2" size={24} />
              Begin Your Sponsorship Journey
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SponsorChild;