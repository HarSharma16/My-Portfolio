import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              HKS
            </div>
            <p className="text-gray-400 mt-1">Engineering Student & Web Developer</p>
            <p className="text-gray-400 text-sm">Computer Engineering • Chandigarh University</p>
          </div>
          
          <div className="flex items-center space-x-2 text-gray-400">
            <span>Made with</span>
            <Heart size={16} className="text-red-500" />
            <span>by Harsh Kumar Sharma</span>
          </div>
        </div>
        
        <hr className="border-gray-700 my-6" />
        
        <div className="text-center text-gray-400 text-sm">
          <p>&copy; 2024 Harsh Kumar Sharma. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;