import React from 'react';
import { BookOpen, Stethoscope, Users, Home, Utensils, Briefcase, ArrowRight, CheckCircle } from 'lucide-react';
import Button from '../components/ui/Button';

const Programs: React.FC = () => {
  const programs = [
    {
      icon: BookOpen,
      title: "Education Excellence",
      description: "Comprehensive education support ensuring every child has access to quality learning opportunities.",
      image: "https://images.pexels.com/photos/8926527/pexels-photo-8926527.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: [
        "School fees and supplies for vulnerable children",
        "Scholarship programs for higher education",
        "After-school tutoring and mentorship",
        "Digital literacy and computer training",
        "Teacher training and school infrastructure support"
      ],
      impact: "2,100+ children currently enrolled in school with our support"
    },
    {
      icon: Stethoscope,
      title: "Healthcare Access",
      description: "Ensuring every child and family has access to quality healthcare and nutrition support.",
      image: "https://images.pexels.com/photos/6195276/pexels-photo-6195276.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: [
        "Regular medical check-ups and treatments",
        "Immunization programs and preventive care",
        "Nutritional support and feeding programs",
        "Mental health and counseling services",
        "Health education and community outreach"
      ],
      impact: "15,000+ medical consultations provided annually"
    },
    {
      icon: Users,
      title: "Community Empowerment",
      description: "Building sustainable livelihoods and strengthening communities for long-term success.",
      image: "https://images.pexels.com/photos/8926592/pexels-photo-8926592.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: [
        "Microfinance and small business loans",
        "Skills training and vocational programs",
        "Women's empowerment initiatives",
        "Agricultural support and training",
        "Community leadership development"
      ],
      impact: "800+ families with sustainable income sources"
    },
    {
      icon: Home,
      title: "Child Protection",
      description: "Creating safe environments and protecting children from abuse, neglect, and exploitation.",
      image: "https://images.pexels.com/photos/8926570/pexels-photo-8926570.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: [
        "Safe housing and family reunification",
        "Legal support and advocacy",
        "Foster care and adoption support",
        "Child rights education and awareness",
        "Emergency response and crisis intervention"
      ],
      impact: "450+ children in protective care programs"
    },
    {
      icon: Utensils,
      title: "Nutrition & Food Security",
      description: "Addressing malnutrition and ensuring food security for children and families.",
      image: "https://images.pexels.com/photos/6787202/pexels-photo-6787202.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: [
        "School feeding programs",
        "Nutritional supplements for malnourished children",
        "Community gardens and food production",
        "Nutrition education for mothers",
        "Emergency food assistance during crises"
      ],
      impact: "3,200+ children receiving daily meals"
    },
    {
      icon: Briefcase,
      title: "Youth Employment",
      description: "Preparing young people for employment and entrepreneurship opportunities.",
      image: "https://images.pexels.com/photos/8926563/pexels-photo-8926563.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: [
        "Vocational and technical training",
        "Entrepreneurship and business skills",
        "Job placement and career counseling",
        "Internship and apprenticeship programs",
        "Youth leadership and mentorship"
      ],
      impact: "650+ young people trained and employed"
    }
  ];

  const successStories = [
    {
      name: "Maria Santos",
      age: "19",
      story: "From struggling to afford school fees to becoming the first in her family to attend university, Maria now studies medicine and dreams of becoming a doctor to serve her community.",
      image: "https://images.pexels.com/photos/8926515/pexels-photo-8926515.jpeg?auto=compress&cs=tinysrgb&w=300",
      program: "Education Excellence"
    },
    {
      name: "David Kimani",
      age: "16",
      story: "After receiving life-saving heart surgery through our healthcare program, David returned to school and is now excelling in his studies, with dreams of becoming an engineer.",
      image: "https://images.pexels.com/photos/8926567/pexels-photo-8926567.jpeg?auto=compress&cs=tinysrgb&w=300",
      program: "Healthcare Access"
    },
    {
      name: "Grace Wanjiru",
      age: "34",
      story: "Through our microfinance program, Grace started a tailoring business that now employs 8 women in her community and supports her 3 children's education.",
      image: "https://images.pexels.com/photos/8926574/pexels-photo-8926574.jpeg?auto=compress&cs=tinysrgb&w=300",
      program: "Community Empowerment"
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative py-20 gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Programs</h1>
            <p className="text-xl md:text-2xl leading-relaxed">
              Comprehensive, community-driven programs designed to address the root causes 
              of poverty and create lasting positive change in children's lives.
            </p>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {programs.map((program, index) => (
              <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="relative">
                    <img 
                      src={program.image} 
                      alt={program.title}
                      className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                    />
                    <div className="absolute top-4 left-4 w-16 h-16 bg-white bg-opacity-90 rounded-xl flex items-center justify-center">
                      <program.icon size={32} className="text-orange-600" />
                    </div>
                  </div>
                </div>
                
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <h2 className="text-3xl font-bold text-gray-800 mb-4">{program.title}</h2>
                  <p className="text-lg text-gray-700 mb-6 leading-relaxed">{program.description}</p>
                  
                  <div className="space-y-3 mb-6">
                    {program.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-orange-50 p-4 rounded-lg mb-6">
                    <p className="text-orange-700 font-semibold">Impact: {program.impact}</p>
                  </div>
                  
                  <Button href="/get-involved">
                    Support This Program <ArrowRight className="ml-2" size={20} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real stories of transformation and hope from the children and families 
              whose lives have been changed through our programs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover-lift">
                <img 
                  src={story.image} 
                  alt={story.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="text-sm text-orange-600 font-medium mb-2">{story.program}</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{story.name}, {story.age}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{story.story}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Impact Stats */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Measuring Our Impact</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We believe in transparency and accountability. Here's how our programs 
              are making a measurable difference in communities.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: "95%", label: "School Completion Rate", description: "Of children in our education programs complete primary school" },
              { number: "88%", label: "Health Improvement", description: "Of children show improved health outcomes within 6 months" },
              { number: "73%", label: "Family Income Increase", description: "Of families see income increase by 40% or more within 2 years" },
              { number: "92%", label: "Program Satisfaction", description: "Of beneficiaries rate our programs as excellent or very good" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-orange-600 mb-2">{stat.number}</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{stat.label}</h3>
                <p className="text-sm text-gray-600">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding gradient-earth text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Join Our Programs</h2>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed">
              Your support makes these life-changing programs possible. Choose how 
              you'd like to make a difference in a child's life today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" href="/sponsor" className="bg-amber-500 hover:bg-amber-600">
                <Users className="mr-2" size={24} />
                Sponsor a Child
              </Button>
              <Button variant="outline" size="lg" href="/donate" className="border-white text-white hover:bg-white hover:text-green-700">
                <ArrowRight className="mr-2" size={24} />
                Make a Donation
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;