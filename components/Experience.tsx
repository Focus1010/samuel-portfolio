'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaUsers, FaFlask } from 'react-icons/fa';

interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description: string[];
  icon: any;
  color: string;
}

const Experience = () => {
  const experiences: ExperienceItem[] = [
    {
      title: "Freelance Web Developer",
      company: "Self-Employed",
      period: "2022 - Present",
      description: [
        "Develop custom web applications for clients using React, Next.js, and modern web technologies",
        "Build responsive, user-friendly interfaces optimized for performance and accessibility",
        "Collaborate with clients to translate business requirements into technical solutions",
        "Manage project timelines, deliverables, and client communications"
      ],
      icon: FaBriefcase,
      color: "text-blue-400"
    },
    {
      title: "Web3 Moderator & Community Manager",
      company: "Various Web3 Projects",
      period: "2023 - Present",
      description: [
        "Moderate and engage with Web3 communities on Discord, Telegram, and Twitter",
        "Educate community members about blockchain technology and project features",
        "Organize community events, AMAs, and governance discussions",
        "Collaborate with development teams to gather community feedback and improve products"
      ],
      icon: FaUsers,
      color: "text-purple-400"
    },
    {
      title: "Industrial Training Student",
      company: "Physics & Electronics Laboratory",
      period: "2019 - 2020",
      description: [
        "Conducted experiments and data analysis in physics and electronics laboratories",
        "Developed strong problem-solving and analytical thinking skills",
        "Gained hands-on experience with scientific equipment and measurement tools",
        "Applied theoretical knowledge to practical experimental setups"
      ],
      icon: FaFlask,
      color: "text-green-400"
    }
  ];

  return (
    <section id="experience" className="py-20 bg-background/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Experience & Journey</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-purple-600 mx-auto"></div>
          <p className="text-text-secondary max-w-2xl mx-auto">
            My professional journey from physics and electronics to web development and Web3
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-purple-500 to-purple-600"></div>
            
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-background border-4 border-purple-500 rounded-full z-10"></div>
                
                {/* Content card */}
                <div className={`ml-16 md:ml-0 md:w-5/12 ${
                  index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:ml-auto'
                }`}>
                  <div className="glass-card rounded-2xl p-6 border border-card-border hover:border-purple-500/50 transition-all duration-300">
                    <div className={`flex items-center ${index % 2 === 0 ? 'md:justify-end' : ''} mb-4`}>
                      <div className={`p-3 bg-gradient-to-br from-white/10 to-purple-600/20 rounded-lg ${index % 2 === 0 ? 'md:order-2 md:ml-3' : ''}`}>
                        <exp.icon className={`w-5 h-5 ${exp.color}`} />
                      </div>
                      <div className={index % 2 === 0 ? 'md:order-1' : ''}>
                        <h3 className="text-xl font-semibold text-text-primary">{exp.title}</h3>
                        <p className="text-text-secondary">{exp.company}</p>
                        <p className="text-sm text-text-muted">{exp.period}</p>
                      </div>
                    </div>
                    
                    <ul className={`space-y-2 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                      {exp.description.map((item, itemIndex) => (
                        <li key={itemIndex} className="text-text-secondary text-sm flex items-start">
                          {index % 2 === 0 && <span className="text-blue-400 mr-2">•</span>}
                          <span>{item}</span>
                          {index % 2 !== 0 && <span className="text-blue-400 ml-2">•</span>}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-2xl p-8 border border-gray-800 glass-card">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Continuous Growth & Learning
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              My diverse background in physics, electronics, and community management gives me a unique perspective 
              on problem-solving and user experience. I'm always eager to take on new challenges and expand my skill set 
              in the ever-evolving world of web development and blockchain technology.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
