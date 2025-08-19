import React, { useState } from 'react';
import { Heart, Users, BookOpen, Plane, Building, Briefcase, ArrowRight, CheckCircle } from 'lucide-react';
import Button from '../components/ui/Button';

const GetInvolved: React.FC = () => {
  const [selectedOpportunity, setSelectedOpportunity] = useState<string>('volunteer');

  const volunteerOpportunities = [
    {
      id: 'local',
      title: "Local Volunteering",
      description: "Support operations, events, and fundraising activities in your local area.",
      commitment: "2-4 hours per week",
      requirements: ["Background check", "Orientation training"],
      activities: ["Event planning", "Administrative support", "Community outreach", "Fundraising assistance"],
      icon: Heart,
      location: "Various locations"
    },
    {
      id: 'international',
      title: "International Volunteering",
      description: "Work directly with children and communities in our program locations abroad.",
      commitment: "2 weeks to 6 months",
      requirements: ["Background check", "Medical clearance", "Training program", "Fundraising requirement"],
      activities: ["Teaching assistance", "Healthcare support", "Community development", "Skills training"],
      icon: Plane,
      location: "Kenya, Uganda, Ghana, Nigeria"
    },
    {
      id: 'professional',
      title: "Professional Skills Volunteering",
      description: "Contribute your professional expertise to support our mission and operations.",
      commitment: "Flexible schedule",
      requirements: ["Relevant experience", "Portfolio review"],
      activities: ["Marketing & design", "IT & web development", "Legal & accounting", "Medical consultation"],
      icon: Briefcase,
      location: "Remote/On-site"
    },
    {
      id: 'student',
      title: "Student Programs",
      description: "Educational opportunities combining service learning with real-world impact.",
      commitment: "1 week to 3 months",
      requirements: ["Academic enrollment", "Faculty sponsor", "Insurance coverage"],
      activities: ["Research projects", "Educational support", "Cultural exchange", "Internship programs"],
      icon: BookOpen,
      location: "Various locations"
    }
  ];

  const partnershipTypes = [
    {
      title: "Corporate Partnerships",
      description: "Strategic partnerships that align your company's values with our mission.",
      benefits: ["CSR impact", "Employee engagement", "Brand recognition", "Tax benefits"],
      examples: ["Workplace giving campaigns", "Skill-based volunteering", "Product donations", "Sponsorship opportunities"],
      icon: Building
    },
    {
      title: "Educational Partnerships",
      description: "Collaborate with schools and universities to create learning opportunities.",
      benefits: ["Service learning", "Research opportunities", "Cultural exchange", "Career development"],
      examples: ["Study abroad programs", "Research partnerships", "Student exchange", "Faculty fellowships"],
      icon: BookOpen
    },
    {
      title: "Healthcare Partnerships",
      description: "Medical organizations supporting our healthcare and wellness initiatives.",
      benefits: ["Professional development", "Global health experience", "Research opportunities", "Networking"],
      examples: ["Medical missions", "Training programs", "Equipment donations", "Telemedicine support"],
      icon: Heart
    },
    {
      title: "Community Partnerships",
      description: "Local organizations and groups supporting our mission in their communities.",
      benefits: ["Local impact", "Community engagement", "Shared resources", "Collective action"],
      examples: ["Fundraising events", "Awareness campaigns", "Resource sharing", "Joint programs"],
      icon: Users
    }
  ];

  const internshipPrograms = [
    {
      title: "International Development Internship",
      duration: "3-6 months",
      location: "Field offices",
      description: "Hands-on experience in program implementation, monitoring, and community engagement.",
      requirements: ["University enrollment", "Relevant coursework", "Language skills preferred"]
    },
    {
      title: "Marketing & Communications Internship",
      duration: "3-4 months",
      location: "Remote/Headquarters",
      description: "Support social media, content creation, and marketing campaigns.",
      requirements: ["Marketing/Communications major", "Portfolio", "Creative skills"]
    },
    {
      title: "Research & Evaluation Internship",
      duration: "4-6 months",
      location: "Remote/Field",
      description: "Conduct impact assessments, data analysis, and research projects.",
      requirements: ["Research experience", "Data analysis skills", "Academic focus"]
    },
    {
      title: "Finance & Operations Internship",
      duration: "3-6 months",
      location: "Headquarters",
      description: "Support financial management, budgeting, and operational processes.",
      requirements: ["Finance/Business major", "Excel proficiency", "Detail-oriented"]
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative py-20 gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Get Involved</h1>
            <p className="text-xl md:text-2xl leading-relaxed">
              Join our global community of changemakers. Whether through volunteering, 
              partnerships, or professional skills, there's a place for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Ways to Get Involved */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-center mb-8">
            <div className="bg-white p-1 rounded-lg shadow-md flex flex-wrap justify-center">
              {[
                { id: 'volunteer', label: 'Volunteer' },
                { id: 'partnerships', label: 'Partnerships' },
                { id: 'internships', label: 'Internships' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedOpportunity(tab.id)}
                  className={`px-6 py-3 rounded-md font-semibold transition-colors ${
                    selectedOpportunity === tab.id
                      ? 'bg-orange-500 text-white shadow-md'
                      : 'text-gray-700 hover:text-orange-600'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Volunteer Opportunities */}
      {selectedOpportunity === 'volunteer' && (
        <section className="section-padding">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Volunteer Opportunities</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Make a direct impact through hands-on volunteering. Choose from local, 
                international, or skills-based opportunities that match your interests and availability.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {volunteerOpportunities.map((opportunity) => (
                <div key={opportunity.id} className="bg-white rounded-xl shadow-lg p-8 hover-lift">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center mr-4">
                      <opportunity.icon size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800">{opportunity.title}</h3>
                      <p className="text-orange-600 text-sm">{opportunity.location}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {opportunity.description}
                  </p>
                  
                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Time Commitment:</h4>
                      <p className="text-gray-600 text-sm">{opportunity.commitment}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Requirements:</h4>
                      <ul className="space-y-1">
                        {opportunity.requirements.map((req, index) => (
                          <li key={index} className="flex items-center text-sm text-gray-600">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Activities:</h4>
                      <div className="flex flex-wrap gap-2">
                        {opportunity.activities.map((activity, index) => (
                          <span key={index} className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs">
                            {activity}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <Button className="w-full">
                    Apply Now <ArrowRight className="ml-2" size={16} />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Partnership Opportunities */}
      {selectedOpportunity === 'partnerships' && (
        <section className="section-padding">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Partnership Opportunities</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Create meaningful partnerships that align your organization's mission 
                with our global impact initiatives.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {partnershipTypes.map((partnership, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover-lift">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center mr-4">
                      <partnership.icon size={24} className="text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">{partnership.title}</h3>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {partnership.description}
                  </p>
                  
                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Benefits:</h4>
                      <ul className="space-y-1">
                        {partnership.benefits.map((benefit, benefitIndex) => (
                          <li key={benefitIndex} className="flex items-center text-sm text-gray-600">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Partnership Examples:</h4>
                      <div className="flex flex-wrap gap-2">
                        {partnership.examples.map((example, exampleIndex) => (
                          <span key={exampleIndex} className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs">
                            {example}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <Button className="w-full" variant="outline">
                    Explore Partnership <ArrowRight className="ml-2" size={16} />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Internship Programs */}
      {selectedOpportunity === 'internships' && (
        <section className="section-padding">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Internship Programs</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Gain valuable experience while making a meaningful contribution to our mission. 
                Our internship programs offer hands-on learning in international development.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {internshipPrograms.map((program, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover-lift">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">{program.title}</h3>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4 text-orange-500" />
                      <span>{program.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Building className="w-4 h-4 text-orange-500" />
                      <span>{program.location}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {program.description}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-2">Requirements:</h4>
                    <ul className="space-y-1">
                      {program.requirements.map((req, reqIndex) => (
                        <li key={reqIndex} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Button className="w-full">
                    Apply for Internship <ArrowRight className="ml-2" size={16} />
                  </Button>
                </div>
              ))}
            </div>
            
            <div className="mt-12 bg-orange-50 p-8 rounded-xl max-w-4xl mx-auto">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Internship Benefits</h3>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                {[
                  {
                    title: "Real Impact",
                    description: "Work on projects that create measurable positive change in communities"
                  },
                  {
                    title: "Professional Growth",
                    description: "Gain valuable skills and experience in international development"
                  },
                  {
                    title: "Global Network",
                    description: "Connect with professionals and peers from around the world"
                  }
                ].map((benefit, index) => (
                  <div key={index}>
                    <h4 className="font-semibold text-gray-800 mb-2">{benefit.title}</h4>
                    <p className="text-gray-600 text-sm">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Application Process */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">How to Get Started</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ready to make a difference? Follow our simple application process 
              to begin your journey with Tabitha Home International.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                step: "01",
                title: "Choose Your Path",
                description: "Select the opportunity that best matches your skills and interests."
              },
              {
                step: "02",
                title: "Submit Application",
                description: "Complete our online application form with your details and preferences."
              },
              {
                step: "03",
                title: "Interview & Screening",
                description: "Participate in an interview and complete any required background checks."
              },
              {
                step: "04",
                title: "Training & Orientation",
                description: "Complete our comprehensive training program to prepare for your role."
              }
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">{step.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding gradient-earth text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Make a Difference?</h2>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed">
              Your skills, passion, and commitment can help transform lives and communities. 
              Join our global team of changemakers today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" href="/contact" className="bg-amber-500 hover:bg-amber-600">
                <Heart className="mr-2" size={24} />
                Start Your Application
              </Button>
              <Button variant="outline" size="lg" href="/events" className="border-white text-white hover:bg-white hover:text-green-700">
                <Users className="mr-2" size={24} />
                Attend an Event
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GetInvolved;