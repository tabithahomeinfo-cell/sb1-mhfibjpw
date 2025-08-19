import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Tabitha Home</h3>
                <p className="text-sm text-orange-400 -mt-1">International</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Nurturing Hope Across the Globe - Empowering children and communities through education, healthcare, and sustainable development.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-orange-400">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { path: '/about', label: 'About Us' },
                { path: '/programs', label: 'Our Programs' },
                { path: '/sponsor', label: 'Sponsor a Child' },
                { path: '/donate', label: 'Donate' },
                { path: '/news', label: 'News & Stories' },
                { path: '/contact', label: 'Contact Us' }
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-orange-400">Get Involved</h4>
            <ul className="space-y-2">
              {[
                { path: '/get-involved', label: 'Volunteer' },
                { path: '/events', label: 'Events' },
                { path: '/get-involved', label: 'Partnerships' },
                { path: '/get-involved', label: 'Internships' },
                { path: '/news', label: 'Blog' }
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-orange-400">Stay Connected</h4>
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-2">
                <Mail size={16} className="text-orange-400" />
                <span className="text-gray-400 text-sm">info@tabithahome.org</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} className="text-orange-400" />
                <span className="text-gray-400 text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={16} className="text-orange-400" />
                <span className="text-gray-400 text-sm">Global Operations</span>
              </div>
            </div>
            
            <div>
              <p className="text-sm text-gray-400 mb-3">Subscribe to our newsletter</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l-md text-sm focus:outline-none focus:border-orange-400"
                />
                <button className="px-4 py-2 bg-orange-500 hover:bg-orange-600 rounded-r-md transition-colors">
                  <Mail size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Tabitha Home International. All rights reserved. | 
            <span className="text-orange-400 font-medium"> Nurturing Hope Across the Globe</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;