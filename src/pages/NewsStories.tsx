import React, { useState } from 'react';
import { Calendar, User, ArrowRight, Search, Tag } from 'lucide-react';
import Button from '../components/ui/Button';

const NewsStories: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const categories = [
    { id: 'all', label: 'All Stories' },
    { id: 'impact', label: 'Impact Stories' },
    { id: 'programs', label: 'Program Updates' },
    { id: 'events', label: 'Events' },
    { id: 'alumni', label: 'Alumni Success' },
    { id: 'partnerships', label: 'Partnerships' }
  ];

  const featuredStory = {
    id: 1,
    title: "From Street Child to University Graduate: Sarah's Incredible Journey",
    excerpt: "Sarah Wanjiku, once living on the streets of Nairobi, has just graduated with honors from university and is now giving back to her community as a teacher.",
    content: "Sarah's story began 12 years ago when she was just 8 years old, living on the streets of Nairobi with her younger brother...",
    image: "https://images.pexels.com/photos/8926515/pexels-photo-8926515.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "alumni",
    date: "2024-01-15",
    author: "Grace Kimani",
    readTime: "5 min read",
    featured: true
  };

  const stories = [
    {
      id: 2,
      title: "New Healthcare Clinic Opens in Rural Uganda",
      excerpt: "Our latest healthcare facility will serve over 5,000 children and families in the Kampala region.",
      image: "https://images.pexels.com/photos/6195276/pexels-photo-6195276.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "programs",
      date: "2024-01-12",
      author: "Dr. James Mugisha",
      readTime: "3 min read"
    },
    {
      id: 3,
      title: "Corporate Partnership Expands Education Programs",
      excerpt: "Partnership with TechCorps will provide computer labs and digital literacy training to 15 schools.",
      image: "https://images.pexels.com/photos/8926527/pexels-photo-8926527.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "partnerships",
      date: "2024-01-10",
      author: "Michael Chen",
      readTime: "4 min read"
    },
    {
      id: 4,
      title: "Annual Fundraising Gala Raises Record $500,000",
      excerpt: "Our most successful gala yet, with inspiring speeches from program alumni and generous donor support.",
      image: "https://images.pexels.com/photos/8926563/pexels-photo-8926563.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "events",
      date: "2024-01-08",
      author: "Sarah Johnson",
      readTime: "6 min read"
    },
    {
      id: 5,
      title: "Student Wins National Science Competition",
      excerpt: "15-year-old Emmanuel from our Ghana program wins first place in national physics competition.",
      image: "https://images.pexels.com/photos/8926567/pexels-photo-8926567.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "impact",
      date: "2024-01-05",
      author: "Dr. Kwame Asante",
      readTime: "3 min read"
    },
    {
      id: 6,
      title: "Clean Water Initiative Reaches 10,000 People",
      excerpt: "New water wells and purification systems bring clean water to remote communities in Kenya.",
      image: "https://images.pexels.com/photos/8926529/pexels-photo-8926529.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "programs",
      date: "2024-01-03",
      author: "Engineer Paul Ochieng",
      readTime: "4 min read"
    },
    {
      id: 7,
      title: "Nutrition Program Shows 85% Improvement in Child Health",
      excerpt: "Latest study reveals significant health improvements in children participating in our nutrition programs.",
      image: "https://images.pexels.com/photos/8926574/pexels-photo-8926574.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "impact",
      date: "2023-12-28",
      author: "Dr. Mary Wambui",
      readTime: "5 min read"
    },
    {
      id: 8,
      title: "Volunteer Program Welcomes International Students",
      excerpt: "New partnership with universities brings 50 international volunteers to support our programs.",
      image: "https://images.pexels.com/photos/8926570/pexels-photo-8926570.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "programs",
      date: "2023-12-25",
      author: "Lisa Thompson",
      readTime: "3 min read"
    },
    {
      id: 9,
      title: "Alumni Network Launches Mentorship Program",
      excerpt: "Former beneficiaries return to mentor current students and share their success stories.",
      image: "https://images.pexels.com/photos/8926592/pexels-photo-8926592.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "alumni",
      date: "2023-12-20",
      author: "David Mwangi",
      readTime: "4 min read"
    }
  ];

  const filteredStories = stories.filter(story => {
    const matchesCategory = activeCategory === 'all' || story.category === activeCategory;
    const matchesSearch = story.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         story.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative py-20 gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">News & Stories</h1>
            <p className="text-xl md:text-2xl leading-relaxed">
              Discover the latest updates, impact stories, and inspiring journeys 
              from our global community of hope.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Search Bar */}
            <div className="relative mb-8">
              <Search className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search stories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === category.id
                      ? 'bg-orange-500 text-white'
                      : 'bg-white text-gray-700 hover:bg-orange-100 hover:text-orange-700'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Story */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <Tag className="w-4 h-4 text-orange-500" />
                  <span className="text-orange-500 font-medium text-sm uppercase tracking-wide">
                    Featured Story
                  </span>
                </div>
                <h2 className="text-4xl font-bold text-gray-800 mb-4">
                  {featuredStory.title}
                </h2>
                <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                  {featuredStory.excerpt}
                </p>
                
                <div className="flex items-center space-x-6 text-sm text-gray-500 mb-6">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(featuredStory.date)}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>{featuredStory.author}</span>
                  </div>
                  <span>{featuredStory.readTime}</span>
                </div>
                
                <Button size="lg">
                  Read Full Story <ArrowRight className="ml-2" size={20} />
                </Button>
              </div>
              
              <div>
                <img 
                  src={featuredStory.image} 
                  alt={featuredStory.title}
                  className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Latest Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay updated with the latest developments, achievements, and inspiring 
              stories from our global community.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStories.map((story) => (
              <article key={story.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover-lift">
                <img 
                  src={story.image} 
                  alt={story.title}
                  className="w-full h-48 object-cover"
                />
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs font-medium">
                      {categories.find(cat => cat.id === story.category)?.label}
                    </span>
                    <span className="text-gray-500 text-xs">{story.readTime}</span>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 line-clamp-2">
                    {story.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {story.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDate(story.date)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <User className="w-3 h-3" />
                        <span>{story.author}</span>
                      </div>
                    </div>
                    
                    <button className="text-orange-500 hover:text-orange-600 font-medium text-sm flex items-center">
                      Read More <ArrowRight size={14} className="ml-1" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredStories.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No stories found matching your criteria. Try adjusting your search or filters.
              </p>
            </div>
          )}

          {/* Load More Button */}
          {filteredStories.length > 0 && (
            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                Load More Stories
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="section-padding gradient-earth text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Stay Updated</h2>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed">
              Subscribe to our newsletter and never miss an inspiring story 
              or important update from our global community.
            </p>
            <div className="max-w-md mx-auto">
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 rounded-l-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <Button className="rounded-l-none bg-amber-500 hover:bg-amber-600">
                  Subscribe
                </Button>
              </div>
              <p className="text-sm mt-3 text-green-200">
                Join 15,000+ supporters receiving weekly updates
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewsStories;