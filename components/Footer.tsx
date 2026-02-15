'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaTwitter, FaEnvelope, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    {
      name: 'GitHub',
      icon: FaGithub,
      url: 'https://github.com/Focus1010'
    },
    {
      name: 'Twitter/X',
      icon: FaTwitter,
      url: 'https://x.com/justfocus672'
    },
    {
      name: 'Email',
      icon: FaEnvelope,
      url: 'mailto:jussfocus672@gmail.com'
    }
  ];

  return (
    <footer className="bg-background border-t border-card-border">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand & Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold gradient-text mb-3">Samuel Omisakin</h3>
            <p className="text-text-secondary mb-4">
              Frontend & Web3 Developer building the future of web, one line of code at a time.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-purple-600 transition-colors duration-300"
                  aria-label={social.name}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-text-primary mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-text-secondary hover:text-text-primary transition-colors duration-300">
                  About Me
                </a>
              </li>
              <li>
                <a href="#skills" className="text-text-secondary hover:text-text-primary transition-colors duration-300">
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="text-text-secondary hover:text-text-primary transition-colors duration-300">
                  Projects
                </a>
              </li>
              <li>
                <a href="#experience" className="text-text-secondary hover:text-text-primary transition-colors duration-300">
                  Experience
                </a>
              </li>
              <li>
                <a href="#contact" className="text-text-secondary hover:text-text-primary transition-colors duration-300">
                  Contact
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-text-primary mb-4">Let's Connect</h4>
            <p className="text-text-secondary mb-4">
              I'm always interested in hearing about new opportunities and exciting projects.
            </p>
            <a
              href="mailto:jussfocus672@gmail.com"
              className="text-purple-600 hover:text-purple-700 transition-colors duration-300"
            >
              justfocus672@gmail.com
            </a>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-card-border mt-12 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-text-secondary text-sm mb-4 md:mb-0">
              © {currentYear} Focus. All rights reserved.
            </p>
            <p className="text-text-secondary text-sm flex items-center">
              Built with Next.js & Tailwind CSS
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
