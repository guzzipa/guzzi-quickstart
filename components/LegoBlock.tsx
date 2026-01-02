
import React from 'react';
import { motion } from 'framer-motion';

interface LegoBlockProps {
  children: React.ReactNode;
  colorClass?: string;
  className?: string;
  delay?: number;
}

const LegoBlock: React.FC<LegoBlockProps> = ({ 
  children, 
  colorClass = "bg-white", 
  className = "",
  delay = 0 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className={`relative rounded-2xl shadow-lego p-8 ${colorClass} ${className} group hover:shadow-lego-hover transition-all duration-300`}
    >
      {/* Decorative Studs */}
      <div className="absolute -top-3 left-8 w-4 h-4 rounded-full bg-inherit filter brightness-90 shadow-lego-inset"></div>
      <div className="absolute -top-3 left-20 w-4 h-4 rounded-full bg-inherit filter brightness-90 shadow-lego-inset"></div>
      <div className="absolute -top-3 right-8 w-4 h-4 rounded-full bg-inherit filter brightness-90 shadow-lego-inset"></div>
      
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export default LegoBlock;
