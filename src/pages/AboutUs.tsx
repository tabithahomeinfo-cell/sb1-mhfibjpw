import React from 'react';
import { MapPin, Users, Calendar, Award, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';

const AboutUs: React.FC = () => {
  const milestones = [
    {
      year: "2010",
      title: "Foundation",
      description: "Tabitha Home was founded with a mission to support orphaned and vulnerable children in Kenya."
    },
    {
      year: "2015",
      title: "First International Expansion",
      description: "Extended programs to Uganda, reaching 200+ children with education and healthcare support."
    },
    {
      year: "2018",
      title: "Healthcare Initiative Launch",
      description: "Launched comprehensive healthcare programs, providing medical care to 1,000+ children annually."
    },
    {
      year: "2020",
      title: "Digital Learning Programs",
      description: "Adapted to COVID-19 challenges by implementing digital learning platforms and remote support."
    },
    {
      year: "2022",
      title: "Community Empowerment",
      description: "Introduced sustainable livelihood programs for families, creating long-term economic stability."
    },
    {
      year: "2024",
      title: "Tabitha Home International",
      description: "Rebranded to reflect our global reach, now operating in 12 countries across Africa and Asia."
    }
  ];

  const leadership = [
    {
      name: "Dr. Grace Wanjiku",
      role: "Founder & CEO",
      bio: "A passionate advocate for children's rights with 15+ years in international development.",
      image: "https://images.pexels.com/photos/8926570/pexels-photo-8926570.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      name: "James Morrison",
      role: "Director of Operations",
      bio: "Former UN program manager with expertise in scaling humanitarian programs globally.",
      image: "https://images.pexels.com/photos/8926567/pexels-photo-8926567.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      name: "Dr. Sarah Kimani",
      role: "Head of Programs",
      bio: "Public health specialist focused on community-based interventions and child development.",
      image: "https://images.pexels.com/photos/8926574/pexels-photo-8926574.jpeg?auto=compress&cs=tinysrgb&w=300"
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative py-20 gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Story</h1>
            <p className="text-xl md:text-2xl leading-relaxed">
              From humble beginnings in Kenya to a global movement of hope, 
              discover the journey that has transformed thousands of lives.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src="https://images.pexels.com/photos/8926529/pexels-photo-8926529.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Our mission in action"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-8">Why We Exist</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-orange-600 mb-3">Our Mission</h3>
                  <p className="text-gray-700 leading-relaxed">
                    To nurture hope and create sustainable change in the lives of vulnerable children 
                    and their communities through comprehensive programs in education, healthcare, 
                    and community development.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-orange-600 mb-3">Our Vision</h3>
                  <p className="text-gray-700 leading-relaxed">
                    A world where every child, regardless of their circumstances, has access to quality 
                    education, healthcare, and opportunities to reach their full potential.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-orange-600 mb-3">Our Values</h3>
                  <ul className="text-gray-700 space-y-2">
                    <li>• <strong>Hope:</strong> We believe every child deserves a bright future</li>
                    <li>• <strong>Dignity:</strong> We treat every person with respect and compassion</li>
                    <li>• <strong>Sustainability:</strong> We create lasting change, not dependency</li>
                    <li>• <strong>Transparency:</strong> We operate with integrity and accountability</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From a small local initiative to an international organization, 
              every milestone represents lives changed and hope restored.
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-orange-200 hidden lg:block"></div>
            
            <div className="space-y-8 lg:space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex flex-col lg:flex-row items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-8 lg:text-right' : 'lg:pl-8'}`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg hover-lift">
                      <div className="text-2xl font-bold text-orange-600 mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-3">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="hidden lg:flex w-4 h-4 bg-orange-500 rounded-full relative z-10 my-4 lg:my-0"></div>
                  
                  <div className="lg:w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Leadership</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the passionate leaders driving our mission forward and creating 
              lasting impact in communities worldwide.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {leadership.map((leader, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover-lift">
                <img 
                  src={leader.image} 
                  alt={leader.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{leader.name}</h3>
                  <p className="text-orange-600 font-medium mb-3">{leader.role}</p>
                  <p className="text-gray-600 text-sm">{leader.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Impact Map */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Global Reach</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our programs span across 12 countries, creating a network of hope 
              and positive change in communities worldwide.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              <div className="p-4">
                <MapPin className="w-12 h-12 text-orange-500 mx-auto mb-3" />
                <div className="text-2xl font-bold text-gray-800">12</div>
                <p className="text-gray-600">Countries</p>
              </div>
              <div className="p-4">
                <Users className="w-12 h-12 text-orange-500 mx-auto mb-3" />
                <div className="text-2xl font-bold text-gray-800">2,500+</div>
                <p className="text-gray-600">Children Supported</p>
              </div>
              <div className="p-4">
                <Calendar className="w-12 h-12 text-orange-500 mx-auto mb-3" />
                <div className="text-2xl font-bold text-gray-800">14</div>
                <p className="text-gray-600">Years of Impact</p>
              </div>
              <div className="p-4">
                <Award className="w-12 h-12 text-orange-500 mx-auto mb-3" />
                <div className="text-2xl font-bold text-gray-800">500+</div>
                <p className="text-gray-600">Families Empowered</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding gradient-earth text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Be Part of Our Story</h2>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed">
              Every chapter of our story is written by generous hearts like yours. 
              Join us in creating the next chapter of hope and transformation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" href="/donate" className="bg-amber-500 hover:bg-amber-600">
                Start Your Impact <ArrowRight className="ml-2" size={24} />
              </Button>
              <Button variant="outline" size="lg" href="/get-involved" className="border-white text-white hover:bg-white hover:text-green-700">
                Join Our Team
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;