'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  SiJavascript, 
  SiTypescript, 
  SiReact, 
  SiNextdotjs, 
  SiTailwindcss, 
  SiNodedotjs,
  SiGit,
  SiGithub,
  SiEthereum,
  SiCoinbase
} from 'react-icons/si';

const Skills = () => {
  const skills = [
    {
      category: "Frontend Development",
      icon: SiReact,
      items: [
        { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
        { name: "TypeScript", icon: SiTypescript, color: "text-blue-400" },
        { name: "React", icon: SiReact, color: "text-cyan-400" },
        { name: "Next.js", icon: SiNextdotjs, color: "text-gray-100" },
        { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-teal-400" },
      ]
    },
    {
      category: "Backend & Tools",
      icon: SiNodedotjs,
      items: [
        { name: "Node.js", icon: SiNodedotjs, color: "text-green-500" },
        { name: "Git", icon: SiGit, color: "text-orange-500" },
        { name: "GitHub", icon: SiGithub, color: "text-gray-100" },
      ]
    },
    {
      category: "Web3 Technologies",
      icon: SiEthereum,
      items: [
        { name: "Ethereum", icon: SiEthereum, color: "text-purple-400" },
        { name: "Base", icon: SiCoinbase, color: "text-purple-600" },
        { name: "Smart Contracts", color: "text-blue-400" },
        { name: "Wallet Integration", color: "text-green-400" },
        { name: "dApp Development", color: "text-pink-400" },
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-background/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Skills & Technologies</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-purple-600 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-6 border border-card-border hover:border-purple-500/50 transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-br from-white/10 to-purple-600/20 rounded-lg">
                  <category.icon className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary ml-3">
                  {category.category}
                </h3>
              </div>
              
              <div className="space-y-3">
                {category.items.map((skill, skillIndex) => (
                  <div
                    key={skill.name}
                    className="flex items-center space-x-3 p-2 rounded-lg bg-card hover:bg-card-border/20 transition-colors duration-200"
                  >
                    {skill.icon && (
                      <skill.icon className={`w-5 h-5 ${skill.color}`} />
                    )}
                    {!skill.icon && (
                      <div className={`w-2 h-2 rounded-full ${skill.color}`}></div>
                    )}
                    <span className="text-text-secondary text-sm">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-2xl p-8 border border-gray-800 glass-card">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Always Learning & Growing
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              I'm constantly exploring new technologies and frameworks to stay at the forefront of web development. 
              Currently diving deeper into DeFi protocols, advanced React patterns, and performance optimization techniques.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
