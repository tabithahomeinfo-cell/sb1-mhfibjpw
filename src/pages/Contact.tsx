import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, Building, Users, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'general',
    subject: '',
    message: ''
  });

  const contactCategories = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'donation', label: 'Donation Support' },
    { value: 'sponsorship', label: 'Child Sponsorship' },
    { value: 'volunteer', label: 'Volunteering' },
    { value: 'partnership', label: 'Corporate Partnership' },
    { value: 'media', label: 'Media & Press' },
    { value: 'alumni', label: 'Alumni Network' }
  ];

  const offices = [
    {
      region: "Headquarters - USA",
      address: "123 Hope Street, New York, NY 10001",
      phone: "+1 (555) 123-4567",
      email: "info@tabithahome.org",
      hours: "Mon-Fri: 9:00 AM - 6:00 PM EST",
      description: "Main operations, partnerships, and US programs"
    },
    {
      region: "East Africa - Kenya",
      address: "456 Unity Road, Nairobi, Kenya",
      phone: "+254 712 345 678",
      email: "kenya@tabithahome.org",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM EAT",
      description: "Field operations, program implementation"
    },
    {
      region: "West Africa - Ghana",
      address: "789 Progress Avenue, Accra, Ghana",
      phone: "+233 24 567 890",
      email: "ghana@tabithahome.org",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM GMT",
      description: "Regional programs and community outreach"
    },
    {
      region: "Europe - UK",
      address: "321 Impact Lane, London, UK SW1A 1AA",
      phone: "+44 20 7123 4567",
      email: "europe@tabithahome.org",
      hours: "Mon-Fri: 9:00 AM - 5:00 PM GMT",
      description: "European partnerships and fundraising"
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    // You would typically send this to your backend here
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative py-20 gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl md:text-2xl leading-relaxed">
              Get in touch with our team. We're here to answer your questions, 
              discuss partnerships, and help you join our mission.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Contact Options */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: MessageCircle,
                title: "General Inquiries",
                detail: "info@tabithahome.org",
                description: "Questions about our programs and mission"
              },
              {
                icon: Users,
                title: "Sponsorship",
                detail: "sponsor@tabithahome.org",
                description: "Child sponsorship and support"
              },
              {
                icon: Building,
                title: "Partnerships",
                detail: "partnerships@tabithahome.org",
                description: "Corporate and organizational partnerships"
              },
              {
                icon: Phone,
                title: "Emergency",
                detail: "+1 (555) 123-4567",
                description: "Urgent matters and crisis support"
              }
            ].map((contact, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center hover-lift">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <contact.icon size={24} className="text-white" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{contact.title}</h3>
                <p className="text-orange-600 font-medium mb-1">{contact.detail}</p>
                <p className="text-gray-600 text-sm">{contact.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Send Us a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Inquiry Type *</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    >
                      {contactCategories.map((category) => (
                        <option key={category.value} value={category.value}>
                          {category.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Brief subject line"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Please provide details about your inquiry..."
                  ></textarea>
                </div>
                
                <Button type="submit" size="lg" className="w-full">
                  <Send className="mr-2" size={20} />
                  Send Message
                </Button>
                
                <p className="text-sm text-gray-500 text-center">
                  We'll respond to your message within 24-48 hours during business days.
                </p>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Get in Touch</h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Whether you're interested in sponsoring a child, volunteering, forming a partnership, 
                  or learning more about our work, we'd love to hear from you.
                </p>
              </div>

              {/* Office Locations */}
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Our Offices</h3>
                <div className="space-y-4">
                  {offices.map((office, index) => (
                    <div key={index} className="bg-gray-50 p-6 rounded-lg">
                      <h4 className="font-semibold text-gray-800 mb-2">{office.region}</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start space-x-2">
                          <MapPin className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600">{office.address}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone className="w-4 h-4 text-orange-500" />
                          <span className="text-gray-600">{office.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Mail className="w-4 h-4 text-orange-500" />
                          <span className="text-gray-600">{office.email}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-orange-500" />
                          <span className="text-gray-600">{office.hours}</span>
                        </div>
                        <p className="text-gray-500 text-xs mt-2">{office.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Follow Our Journey</h3>
                <p className="text-gray-600 mb-4">
                  Stay connected with our latest updates, stories, and impact through social media.
                </p>
                <div className="flex space-x-4">
                  {[
                    { name: 'Facebook', handle: '@TabithaHomeIntl' },
                    { name: 'Instagram', handle: '@tabitha_home' },
                    { name: 'LinkedIn', handle: 'Tabitha Home International' },
                    { name: 'YouTube', handle: 'Tabitha Home Stories' }
                  ].map((social, index) => (
                    <div key={index} className="text-center">
                      <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center mb-1">
                        <span className="text-white text-xs font-bold">
                          {social.name.charAt(0)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">{social.handle}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quick answers to common questions. If you don't find what you're looking for, 
              please don't hesitate to contact us directly.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                question: "How can I sponsor a child?",
                answer: "Visit our Sponsor a Child page to browse profiles and choose a child to support. Sponsorship starts at $50/month and includes education, healthcare, and regular updates."
              },
              {
                question: "Are donations tax-deductible?",
                answer: "Yes, we are a registered 501(c)(3) organization. All donations are tax-deductible to the full extent allowed by law. You'll receive a tax receipt for your records."
              },
              {
                question: "How can I volunteer internationally?",
                answer: "We offer various international volunteer programs from 2 weeks to 6 months. Requirements include background checks, training, and fundraising commitments."
              },
              {
                question: "Do you accept corporate partnerships?",
                answer: "Absolutely! We work with companies of all sizes to create meaningful CSR partnerships. Contact our partnerships team to discuss opportunities."
              },
              {
                question: "How do I know my donation is making an impact?",
                answer: "We provide regular impact reports, program updates, and transparency in how funds are used. Sponsors receive personal updates about their sponsored children."
              },
              {
                question: "Can I visit program locations?",
                answer: "Yes, we organize donor and sponsor visits to our program locations. These visits must be arranged in advance through our office for safety and coordination purposes."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-semibold text-gray-800 mb-3">{faq.question}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding gradient-earth text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed">
              Don't wait to make a difference. Whether you're ready to donate, volunteer, 
              or explore partnerships, we're here to guide you every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" href="/sponsor" className="bg-amber-500 hover:bg-amber-600">
                <Users className="mr-2" size={24} />
                Sponsor a Child
              </Button>
              <Button variant="outline" size="lg" href="/get-involved" className="border-white text-white hover:bg-white hover:text-green-700">
                <ArrowRight className="mr-2" size={24} />
                Explore Opportunities
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;