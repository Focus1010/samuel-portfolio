'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaTwitter, FaEnvelope } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background */}
      <div className="hero-bg absolute inset-0"></div>
      
      {/* Background pattern overlay */}
      <div className="bg-pattern absolute inset-0 opacity-30"></div>
      
      {/* Floating particles */}
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 20}s`,
              animationDuration: `${15 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>
      
      <div className="container mx-auto px-6 z-10">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-3xl p-8 md:p-12 max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-text-primary">Hi, I'm </span>
              <span className="gradient-text">Samuel</span>
            </h1>
            <h2 className="text-2xl md:text-3xl lg:text-4xl text-text-secondary mb-8 font-medium">
              Frontend & Web3 Developer
            </h2>
            <p className="text-lg md:text-xl text-text-secondary mb-12 max-w-2xl mx-auto">
              Building fast, modern web apps and Web3 products with cutting-edge technologies
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <a
              href="#projects"
              className="btn-primary inline-block text-center glass"
            >
              View Projects
            </a>
            <a        
              href="#contact"
              className="btn-secondary inline-block text-center glass-dark"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex justify-center space-x-6"
          >
            <a
              href="https://github.com/Focus1010"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-purple-600 transition-colors duration-300 glass-dark p-3 rounded-full"
              aria-label="GitHub"
            >
              <FaGithub size={24} />
            </a>
            <a
              href="https://x.com/justfocus672"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-purple-600 transition-colors duration-300 glass-dark p-3 rounded-full"
              aria-label="Twitter"
            >
              <FaTwitter size={24} />
            </a>
            <a
              href="mailto:jussfocus672@gmail.com"
              className="text-gray-600 hover:text-purple-600 transition-colors duration-300 glass-dark p-3 rounded-full"
              aria-label="Email"
            >
              <FaEnvelope size={24} />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center glass">
            <div className="w-1 h-3 bg-gray-600 rounded-full mt-2"></div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
