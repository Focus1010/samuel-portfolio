'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

interface Project {
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  featured?: boolean;
}

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`glass-card rounded-2xl border border-card-border overflow-hidden card-hover ${
        project.featured ? 'md:col-span-2' : ''
      }`}
    >
      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-semibold text-text-primary">{project.title}</h3>
          {project.featured && (
            <span className="px-2 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs rounded-full">
              Featured
            </span>
          )}
        </div>
        
        <p className="text-text-secondary mb-6 line-clamp-3">{project.description}</p>
        
        <div className="flex flex-wrap gap-3 mb-8">
          {project.techStack.map((tech, techIndex) => (
            <span
              key={techIndex}
              className="px-3 py-1 bg-card text-text-secondary border border-card-border"
            >
              {tech}
            </span>
          ))}
        </div>
        
        <div className="flex space-x-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-colors duration-200"
          >
            <FaGithub size={18} />
            <span className="text-sm">Code</span>
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-colors duration-200"
          >
            <FaExternalLinkAlt size={16} />
            <span className="text-sm">Live Demo</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const projects: Project[] = [
    {
      title: "Crypto Dashboard",
      description: "A comprehensive cryptocurrency dashboard with real-time price tracking, portfolio management, and advanced charting features. Built with React, TypeScript, and integrated with multiple crypto APIs.",
      techStack: ["React", "TypeScript", "Chart.js", "Tailwind CSS", "API Integration"],
      githubUrl: "https://github.com/samuel/crypto-dashboard",
      liveUrl: "https://crypto-dashboard-demo.vercel.app",
      featured: true
    },
    {
      title: "Prediction Market UI",
      description: "A decentralized prediction market interface for betting on real-world events. Features wallet integration, real-time odds, and a clean trading interface.",
      techStack: ["Next.js", "Web3.js", "Ethereum", "Tailwind CSS", "Smart Contracts"],
      githubUrl: "https://github.com/samuel/prediction-market",
      liveUrl: "https://prediction-market-demo.vercel.app"
    },
    {
      title: "NFT Generator",
      description: "An automated NFT generation and minting platform with customizable traits, rarity calculations, and batch minting capabilities.",
      techStack: ["React", "Base Web3.js", "Canvas API", "IPFS", "Metaplex"],
      githubUrl: "https://github.com/samuel/nft-generator",
      liveUrl: "https://nft-generator-demo.vercel.app"
    },
    {
      title: "Portfolio Website",
      description: "A modern, responsive portfolio website built with Next.js and Tailwind CSS. Features smooth animations, dark theme, and optimized performance.",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
      githubUrl: "https://github.com/samuel/portfolio-website",
      liveUrl: "https://samuel-portfolio.vercel.app",
      featured: true
    },
    {
      title: "Web3 Betting App",
      description: "A decentralized sports betting platform with smart contract integration, live odds updates, and secure payment processing.",
      techStack: ["React", "Solidity", "Hardhat", "Web3.js", "Node.js"],
      githubUrl: "https://github.com/samuel/web3-betting",
      liveUrl: "https://web3-betting-demo.vercel.app"
    },
    {
      title: "Task Management System",
      description: "A full-stack task management application with real-time collaboration, drag-and-drop functionality, and team features.",
      techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Socket.io"],
      githubUrl: "https://github.com/samuel/task-manager",
      liveUrl: "https://task-manager-demo.vercel.app"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-background/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-purple-600 mx-auto"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A selection of my recent work showcasing frontend development, Web3 integration, and full-stack applications
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/samuel"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center space-x-2"
          >
            <FaGithub size={20} />
            <span>View More on GitHub</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
