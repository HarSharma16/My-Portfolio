import React from 'react';
import { GraduationCap, Heart, Target } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Passionate about creating digital experiences that make a difference
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <GraduationCap className="text-blue-600" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Education & Specialization</h3>
                <p className="text-gray-600">
                  I'm a 4th year Computer Engineering student at Chandigarh University, specializing in Web Development and UI/UX Design. 
                  With a strong passion for technology and creativity, I enjoy building responsive websites, full-stack applications, 
                  and intuitive user interfaces that solve real problems and deliver value to users.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Heart className="text-purple-600" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">My Approach</h3>
                <p className="text-gray-600">
                  I have a great focus on my work and believe in writing clean, efficient, and scalable code while keeping 
                  the user experience at the center of every project. My skillset spans frontend technologies like React, 
                  Next.js, and TailwindCSS, as well as backend tools such as Node.js, Express, and MongoDB.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-indigo-100 rounded-lg">
                <Target className="text-indigo-600" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Goals & Collaboration</h3>
                <p className="text-gray-600">
                  Alongside development, I have a deep interest in UI/UX design, where I use tools like Figma and Adobe XD 
                  to create visually appealing and user-friendly designs. Currently, I'm exploring opportunities to apply my 
                  knowledge in real-world projects and internships, where I can contribute as a developer while continuously 
                  learning and growing in the tech industry. I thrive in collaborative environments and am motivated to take 
                  on challenges that push my technical and creative boundaries.
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">My Approach</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span className="text-gray-700">Writing clean, efficient, and scalable code with modern technologies</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                <span className="text-gray-700">Keeping user experience at the center of every project</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                <span className="text-gray-700">Creating visually appealing and user-friendly designs</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-pink-600 rounded-full"></div>
                <span className="text-gray-700">Thriving in collaborative environments and taking on new challenges</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;