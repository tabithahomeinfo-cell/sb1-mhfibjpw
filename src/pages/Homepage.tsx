import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, Globe, BookOpen, Stethoscope, ArrowRight, Play } from 'lucide-react';
import Button from '../components/ui/Button';
import StatsCard from '../components/ui/StatsCard';
import TestimonialCard from '../components/ui/TestimonialCard';

const Homepage: React.FC = () => {
  const testimonials = [
    {
      quote: "Tabitha Home changed my life. They didn't just give me education; they gave me hope for the future.",
      author: "Sarah M.",
      role: "Program Alumni, Kenya"
    },
    {
      quote: "Supporting Tabitha Home has been the most rewarding experience. Seeing the impact on children's lives is incredible.",
      author: "Michael Chen",
      role: "Corporate Partner"
    },
    {
      quote: "The healthcare programs have transformed our community. Children are healthier and families are thriving.",
      author: "Dr. Amara",
      role: "Healthcare Partner, Uganda"
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center gradient-hero">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
              Nurturing Hope
              <span className="block text-amber-200">Beyond Borders</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed animate-slide-up">
              Empowering children and communities across the globe through education, healthcare, 
              and sustainable development programs that create lasting change.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Button size="lg" href="/donate" className="bg-amber-500 hover:bg-amber-600">
                <Heart className="mr-2" size={24} />
                Donate Now
              </Button>
              <Button variant="outline" size="lg" href="/sponsor" className="border-white text-white hover:bg-white hover:text-orange-600">
                <Users className="mr-2" size={24} />
                Sponsor a Child
              </Button>
              <Button variant="secondary" size="lg" href="/get-involved" className="bg-white bg-opacity-20 text-white hover:bg-white hover:text-orange-600">
                <Globe className="mr-2" size={24} />
                Partner With Us
              </Button>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Global Impact</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Through the generous support of donors, partners, and communities worldwide, 
              we're making a measurable difference in children's lives.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <StatsCard icon={Users} number={2500} label="Children Supported" suffix="+" />
            <StatsCard icon={Globe} number={12} label="Countries" />
            <StatsCard icon={BookOpen} number={150} label="Schools Partnered" suffix="+" />
            <StatsCard icon={Heart} number={500} label="Families Empowered" suffix="+" />
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <img 
                  src="https://images.pexels.com/photos/8926515/pexels-photo-8926515.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Children in classroom"
                  className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
                <button className="absolute inset-0 flex items-center justify-center group">
                  <div className="w-20 h-20 bg-white bg-opacity-90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-orange-600 ml-1" />
                  </div>
                </button>
              </div>
            </div>
            
            <div className="order-1 lg:order-2 space-y-6">
              <div>
                <h3 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  To nurture hope and create sustainable change in the lives of vulnerable children 
                  and their communities through comprehensive programs in education, healthcare, 
                  and community development.
                </p>
              </div>
              
              <div>
                <h3 className="text-3xl font-bold text-gray-800 mb-4">Our Vision</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  A world where every child, regardless of their circumstances, has access to quality 
                  education, healthcare, and opportunities to reach their full potential and contribute 
                  to their communities.
                </p>
              </div>
              
              <Button href="/about" className="mt-6">
                Learn Our Story <ArrowRight className="ml-2" size={20} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Programs</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive programs designed to address the root causes of poverty and 
              create lasting positive change in communities.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: "Education Excellence",
                description: "Providing quality education, school supplies, and scholarship programs to ensure children stay in school and succeed.",
                image: "https://images.pexels.com/photos/8926527/pexels-photo-8926527.jpeg?auto=compress&cs=tinysrgb&w=400"
              },
              {
                icon: Stethoscope,
                title: "Healthcare Access",
                description: "Medical care, nutritional support, and health education programs to keep children and families healthy.",
                image: "https://images.pexels.com/photos/6195276/pexels-photo-6195276.jpeg?auto=compress&cs=tinysrgb&w=400"
              },
              {
                icon: Users,
                title: "Community Empowerment",
                description: "Skills training, microfinance, and community development programs that create sustainable livelihoods.",
                image: "https://images.pexels.com/photos/8926592/pexels-photo-8926592.jpeg?auto=compress&cs=tinysrgb&w=400"
              }
            ].map((program, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover-lift">
                <img 
                  src={program.image} 
                  alt={program.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center mb-4">
                    <program.icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{program.title}</h3>
                  <p className="text-gray-600 mb-4">{program.description}</p>
                  <Link to="/programs" className="text-orange-500 font-medium hover:text-orange-600 flex items-center">
                    Learn More <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Voices of Impact</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from the children, families, and partners whose lives have been transformed 
              through our programs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard 
                key={index}
                {...testimonial}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding gradient-earth">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Join Us in Nurturing Hope</h2>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed">
              Every child deserves a chance at a brighter future. Your support can make the difference 
              between despair and hope, between poverty and possibility.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" href="/sponsor" className="bg-amber-500 hover:bg-amber-600">
                <Users className="mr-2" size={24} />
                Sponsor a Child Today
              </Button>
              <Button variant="outline" size="lg" href="/get-involved" className="border-white text-white hover:bg-white hover:text-green-700">
                <Heart className="mr-2" size={24} />
                Get Involved
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;