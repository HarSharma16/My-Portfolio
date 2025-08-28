import React from 'react';
import { Code, Palette, Database, Globe, Zap } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: Code,
      color: 'blue',
      skills: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Next.js']
    },
    {
      title: 'UI/UX Design',
      icon: Palette,
      color: 'purple',
      skills: ['Figma', 'Adobe XD', 'Wireframing', 'Design Systems', 'Visual Design']
    },
    {
      title: 'Backend & Database',
      icon: Database,
      color: 'indigo',
      skills: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'API Development']
    },
    {
      title: 'Web Technologies',
      icon: Globe,
      color: 'green',
      skills: ['Responsive Design', 'PWA', 'Web Accessibility', 'SEO', 'Web Performance', 'Cross-browser Testing']
    },
    {
      title: 'Soft Skills',
      icon: Zap,
      color: 'pink',
      skills: ['Problem Solving', 'Team Collaboration', 'Communication', 'Project Management', 'Critical Thinking']
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap: Record<string, { bg: string; text: string; border: string; hover: string }> = {
      blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200', hover: 'hover:bg-blue-100' },
      purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200', hover: 'hover:bg-purple-100' },
      indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'border-indigo-200', hover: 'hover:bg-indigo-100' },
      green: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-200', hover: 'hover:bg-green-100' },
      pink: { bg: 'bg-pink-50', text: 'text-pink-600', border: 'border-pink-200', hover: 'hover:bg-pink-100' },
    };
    return colorMap[color];
  };

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Skills & Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A comprehensive toolkit for modern web development and design
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const colors = getColorClasses(category.color);
            return (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className={`inline-flex p-3 rounded-lg ${colors.bg} mb-4`}>
                  <category.icon className={colors.text} size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className={`px-3 py-1 ${colors.bg} ${colors.text} ${colors.border} border rounded-full text-sm font-medium transition-all duration-200 ${colors.hover} cursor-default`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;