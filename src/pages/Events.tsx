import React, { useState } from 'react';
import { Calendar, MapPin, Users, Clock, ExternalLink, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';

const Events: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

  const upcomingEvents = [
    {
      id: 1,
      title: "Hope Gala 2024: Nurturing Dreams Across Borders",
      description: "Join us for an unforgettable evening of inspiration, impact stories, and fundraising for our global programs.",
      date: "2024-03-15",
      time: "6:00 PM - 10:00 PM",
      location: "Grand Ballroom, InterContinental Hotel, New York",
      type: "Fundraising Gala",
      price: "$150 per person",
      image: "https://images.pexels.com/photos/8926563/pexels-photo-8926563.jpeg?auto=compress&cs=tinysrgb&w=600",
      featured: true,
      spotsLeft: 45
    },
    {
      id: 2,
      title: "Virtual Global Impact Summit",
      description: "A digital conference bringing together supporters, beneficiaries, and partners from around the world.",
      date: "2024-02-28",
      time: "2:00 PM - 6:00 PM EST",
      location: "Online Event",
      type: "Virtual Conference",
      price: "Free Registration",
      image: "https://images.pexels.com/photos/8926527/pexels-photo-8926527.jpeg?auto=compress&cs=tinysrgb&w=600",
      spotsLeft: 500
    },
    {
      id: 3,
      title: "Children's Art Exhibition & Auction",
      description: "Showcase of artwork created by children in our programs, with proceeds supporting art education initiatives.",
      date: "2024-02-20",
      time: "5:00 PM - 8:00 PM",
      location: "Modern Art Gallery, Los Angeles",
      type: "Art Exhibition",
      price: "$25 entry donation",
      image: "https://images.pexels.com/photos/8926574/pexels-photo-8926574.jpeg?auto=compress&cs=tinysrgb&w=600",
      spotsLeft: 120
    },
    {
      id: 4,
      title: "Volunteer Orientation & Training",
      description: "Essential training for new volunteers, covering our programs, protocols, and volunteer opportunities.",
      date: "2024-02-15",
      time: "9:00 AM - 4:00 PM",
      location: "Tabitha Home Training Center, Kenya",
      type: "Training",
      price: "Free for volunteers",
      image: "https://images.pexels.com/photos/8926570/pexels-photo-8926570.jpeg?auto=compress&cs=tinysrgb&w=600",
      spotsLeft: 30
    },
    {
      id: 5,
      title: "Corporate Partnership Breakfast",
      description: "Networking event for current and potential corporate partners to learn about collaboration opportunities.",
      date: "2024-02-10",
      time: "8:00 AM - 10:00 AM",
      location: "Business Center, Chicago",
      type: "Networking",
      price: "By invitation only",
      image: "https://images.pexels.com/photos/8926529/pexels-photo-8926529.jpeg?auto=compress&cs=tinysrgb&w=600",
      spotsLeft: 15
    }
  ];

  const pastEvents = [
    {
      id: 6,
      title: "Annual Hope Walk 2023",
      description: "Community walk that raised $75,000 for education programs across 5 countries.",
      date: "2023-11-12",
      location: "Central Park, New York",
      type: "Fundraising Walk",
      attendance: 850,
      raised: "$75,000",
      image: "https://images.pexels.com/photos/8926515/pexels-photo-8926515.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      id: 7,
      title: "Alumni Success Stories Panel",
      description: "Inspiring panel featuring 5 program alumni sharing their journeys and current achievements.",
      date: "2023-10-28",
      location: "Online Event",
      type: "Panel Discussion",
      attendance: 320,
      image: "https://images.pexels.com/photos/8926567/pexels-photo-8926567.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      id: 8,
      title: "Healthcare Innovation Workshop",
      description: "Workshop on implementing sustainable healthcare solutions in remote communities.",
      date: "2023-09-15",
      location: "Medical Center, Uganda",
      type: "Workshop",
      attendance: 45,
      image: "https://images.pexels.com/photos/6195276/pexels-photo-6195276.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
  ];

  const campaigns = [
    {
      title: "Back to School Campaign 2024",
      description: "Help 1,000 children start the new school year with supplies, uniforms, and fees covered.",
      goal: 150000,
      raised: 89500,
      daysLeft: 45,
      image: "https://images.pexels.com/photos/8926527/pexels-photo-8926527.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      title: "Clean Water Initiative",
      description: "Build 20 water wells to provide clean water access to 15,000 people in rural communities.",
      goal: 200000,
      raised: 156000,
      daysLeft: 30,
      image: "https://images.pexels.com/photos/8926592/pexels-photo-8926592.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const calculateProgress = (raised: number, goal: number) => {
    return (raised / goal) * 100;
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative py-20 gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Events & Campaigns</h1>
            <p className="text-xl md:text-2xl leading-relaxed">
              Join our community events, participate in fundraising campaigns, 
              and be part of the movement creating positive change worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Event Tabs */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-center mb-8">
            <div className="bg-white p-1 rounded-lg shadow-md flex">
              <button
                onClick={() => setActiveTab('upcoming')}
                className={`px-8 py-3 rounded-md font-semibold transition-colors ${
                  activeTab === 'upcoming'
                    ? 'bg-orange-500 text-white shadow-md'
                    : 'text-gray-700 hover:text-orange-600'
                }`}
              >
                Upcoming Events
              </button>
              <button
                onClick={() => setActiveTab('past')}
                className={`px-8 py-3 rounded-md font-semibold transition-colors ${
                  activeTab === 'past'
                    ? 'bg-orange-500 text-white shadow-md'
                    : 'text-gray-700 hover:text-orange-600'
                }`}
              >
                Past Events
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Event */}
      {activeTab === 'upcoming' && (
        <section className="section-padding">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                <div className="grid lg:grid-cols-2">
                  <div className="relative">
                    <img 
                      src={upcomingEvents[0].image} 
                      alt={upcomingEvents[0].title}
                      className="w-full h-64 lg:h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured Event
                    </div>
                    <div className="absolute bottom-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {upcomingEvents[0].spotsLeft} spots left
                    </div>
                  </div>
                  
                  <div className="p-8 lg:p-12">
                    <div className="text-orange-600 font-medium text-sm uppercase tracking-wide mb-2">
                      {upcomingEvents[0].type}
                    </div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">
                      {upcomingEvents[0].title}
                    </h2>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {upcomingEvents[0].description}
                    </p>
                    
                    <div className="space-y-3 mb-8">
                      <div className="flex items-center space-x-3 text-gray-700">
                        <Calendar className="w-5 h-5 text-orange-500" />
                        <span>{formatDate(upcomingEvents[0].date)}</span>
                      </div>
                      <div className="flex items-center space-x-3 text-gray-700">
                        <Clock className="w-5 h-5 text-orange-500" />
                        <span>{upcomingEvents[0].time}</span>
                      </div>
                      <div className="flex items-center space-x-3 text-gray-700">
                        <MapPin className="w-5 h-5 text-orange-500" />
                        <span>{upcomingEvents[0].location}</span>
                      </div>
                      <div className="flex items-center space-x-3 text-gray-700">
                        <Users className="w-5 h-5 text-orange-500" />
                        <span>{upcomingEvents[0].price}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button size="lg" className="flex-1">
                        Register Now <ExternalLink className="ml-2" size={20} />
                      </Button>
                      <Button variant="outline" size="lg">
                        Learn More
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Events Grid */}
      <section className={`section-padding ${activeTab === 'upcoming' ? 'bg-gray-50' : ''}`}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              {activeTab === 'upcoming' ? 'More Upcoming Events' : 'Past Events'}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {activeTab === 'upcoming' 
                ? 'Discover more opportunities to get involved and make a difference.'
                : 'See the amazing events and achievements from our community.'
              }
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(activeTab === 'upcoming' ? upcomingEvents.slice(1) : pastEvents).map((event) => (
              <div key={event.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover-lift">
                <div className="relative">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-white bg-opacity-90 text-gray-800 px-2 py-1 rounded text-xs font-medium">
                    {event.type}
                  </div>
                  {activeTab === 'upcoming' && 'spotsLeft' in event && (
                    <div className="absolute top-4 right-4 bg-red-500 text-white px-2 py-1 rounded text-xs">
                      {event.spotsLeft} left
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 line-clamp-2">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {event.description}
                  </p>
                  
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4 text-orange-500" />
                      <span>{formatDate(event.date)}</span>
                    </div>
                    {activeTab === 'upcoming' && 'time' in event && (
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4 text-orange-500" />
                        <span>{event.time}</span>
                      </div>
                    )}
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4 text-orange-500" />
                      <span>{event.location}</span>
                    </div>
                    {activeTab === 'upcoming' && 'price' in event && (
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Users className="w-4 h-4 text-orange-500" />
                        <span>{event.price}</span>
                      </div>
                    )}
                    {activeTab === 'past' && 'attendance' in event && (
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Users className="w-4 h-4 text-orange-500" />
                        <span>{event.attendance} attendees</span>
                      </div>
                    )}
                    {activeTab === 'past' && 'raised' in event && (
                      <div className="flex items-center space-x-2 text-sm text-green-600 font-medium">
                        <span>Raised: {event.raised}</span>
                      </div>
                    )}
                  </div>
                  
                  {activeTab === 'upcoming' ? (
                    <Button className="w-full">
                      Register Now <ArrowRight className="ml-2" size={16} />
                    </Button>
                  ) : (
                    <Button variant="outline" className="w-full">
                      View Summary
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Campaigns */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Active Campaigns</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join our current fundraising campaigns and help us reach our goals 
              to create even greater impact.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {campaigns.map((campaign, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover-lift">
                <img 
                  src={campaign.image} 
                  alt={campaign.title}
                  className="w-full h-48 object-cover"
                />
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {campaign.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {campaign.description}
                  </p>
                  
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Progress</span>
                      <span>{campaign.daysLeft} days left</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                      <div 
                        className="bg-gradient-to-r from-orange-500 to-orange-600 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${calculateProgress(campaign.raised, campaign.goal)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-lg font-semibold text-gray-800">
                        ${campaign.raised.toLocaleString()} raised
                      </span>
                      <span className="text-gray-600">
                        of ${campaign.goal.toLocaleString()} goal
                      </span>
                    </div>
                  </div>
                  
                  <Button className="w-full">
                    Support This Campaign <ArrowRight className="ml-2" size={16} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding gradient-earth text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Host Your Own Event</h2>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed">
              Organize a fundraising event in your community. Whether it's a bake sale, 
              marathon, or corporate gala, every event makes a difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" href="/contact" className="bg-amber-500 hover:bg-amber-600">
                <Calendar className="mr-2" size={24} />
                Plan an Event
              </Button>
              <Button variant="outline" size="lg" href="/get-involved" className="border-white text-white hover:bg-white hover:text-green-700">
                <Users className="mr-2" size={24} />
                Join Our Team
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;