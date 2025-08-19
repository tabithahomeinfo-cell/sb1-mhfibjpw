import React from 'react';
import { Quote } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  image?: string;
  className?: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ 
  quote, 
  author, 
  role, 
  image, 
  className = '' 
}) => {
  return (
    <div className={`bg-white p-8 rounded-xl shadow-lg hover-lift ${className}`}>
      <Quote className="w-12 h-12 text-orange-500 mb-4" />
      <blockquote className="text-gray-700 text-lg italic mb-6">
        "{quote}"
      </blockquote>
      <div className="flex items-center">
        {image ? (
          <img 
            src={image} 
            alt={author}
            className="w-12 h-12 rounded-full object-cover mr-4"
          />
        ) : (
          <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mr-4">
            <span className="text-white font-semibold text-lg">
              {author.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
        )}
        <div>
          <h4 className="font-semibold text-gray-800">{author}</h4>
          <p className="text-gray-600 text-sm">{role}</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;