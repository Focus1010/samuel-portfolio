'use client';

import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 bg-background/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-purple-600 mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="glass-card rounded-3xl p-8 md:p-12 border border-gray-700/50">
              <div className="space-y-6 text-gray-700">
                <p className="text-lg leading-relaxed">
                  I'm <span className="text-gray-900 font-semibold">Samuel</span>, a passionate Frontend & Web3 Developer with a unique journey that began in Physics and electronics. My background in industrial training at physics and electronics labs gave me a strong foundation in problem-solving and analytical thinking, which I now apply to building innovative digital solutions.
                </p>
                
                <p className="text-lg leading-relaxed">
                  My transition into tech was driven by a curiosity for how things work and a desire to create practical, user-focused applications. I started with web development and quickly fell in love with the possibilities of Web3 and blockchain technologies. Today, I specialize in building fast, modern web applications and decentralized products that make a real impact.
                </p>
                
                <p className="text-lg leading-relaxed">
                  What excites me most is the intersection of cutting-edge technology and practical utility. Whether I'm developing a sleek React interface, implementing smart contract interactions, or optimizing performance for the best user experience, I bring the same level of dedication and attention to detail to every project.
                </p>
                
                <div className="pt-6 border-t border-card-border">
                  <h3 className="text-xl font-semibold text-text-primary mb-4">My Focus Areas</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="font-medium text-text-primary">Frontend Development</h4>
                        <p className="text-sm text-text-secondary">React, Next.js, TypeScript, Tailwind CSS</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="font-medium text-text-primary">Web3 Technologies</h4>
                        <p className="text-sm text-text-secondary">Base, EVM, Wallets, dApps</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="font-medium text-text-primary">Full-Stack Skills</h4>
                        <p className="text-sm text-text-secondary">Node.js, APIs, Database Design</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="font-medium text-text-primary">Community & Growth</h4>
                        <p className="text-sm text-text-secondary">Web3 Moderation, Open Source</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
