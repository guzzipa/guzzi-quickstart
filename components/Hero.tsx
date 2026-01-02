
import React from 'react';
import { motion } from 'framer-motion';
import { PABLO_DATA } from '../constants';

const Hero: React.FC = () => {
  const legoShapes = [
    { color: '#5DA5DA', x: '10%', delay: 0 },
    { color: '#FAA43A', x: '80%', delay: 0.5 },
    { color: '#60BD68', x: '25%', delay: 1.2 },
    { color: '#4D4D4D', x: '70%', delay: 0.8 },
    { color: '#5DA5DA', x: '45%', delay: 1.5 },
  ];

  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-white px-4">
      {/* Falling Blocks Background */}
      <div className="absolute inset-0 pointer-events-none">
        {legoShapes.map((shape, i) => (
          <motion.div
            key={i}
            initial={{ y: -200, rotate: 0 }}
            animate={{ 
              y: '120vh', 
              rotate: 360,
              transition: { 
                duration: 10 + i * 2, 
                repeat: Infinity, 
                ease: "linear",
                delay: shape.delay 
              }
            }}
            className="absolute w-12 h-12 rounded-lg"
            style={{ 
              backgroundColor: shape.color, 
              left: shape.x,
              opacity: 0.15,
              boxShadow: '4px 4px 0px 0px rgba(0,0,0,0.1)' 
            }}
          />
        ))}
      </div>

      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10"
      >
        <div className="mb-6 inline-flex items-center justify-center space-x-2">
          <div className="w-8 h-8 rounded-sm bg-functional-blue shadow-lego" />
          <div className="w-8 h-8 rounded-sm bg-soft-orange shadow-lego" />
          <div className="w-8 h-8 rounded-sm bg-balanced-green shadow-lego" />
        </div>
        
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight mb-4 text-steel-gray">
          {PABLO_DATA.name.split(' ')[0]}
          <span className="text-functional-blue"> {PABLO_DATA.name.split(' ')[1]}</span>
        </h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xl md:text-2xl font-semibold text-steel-gray opacity-80 max-w-2xl mx-auto"
        >
          {PABLO_DATA.tagline}
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 flex space-x-4 justify-center"
        >
           <a href="#experience" className="bg-functional-blue text-white px-8 py-3 rounded-xl font-bold shadow-lego hover:translate-y-[-2px] transition-all">
             View Experience
           </a>
           <a href="https://github.com/guzzipa/" target="_blank" className="bg-steel-gray text-white px-8 py-3 rounded-xl font-bold shadow-lego hover:translate-y-[-2px] transition-all">
             GitHub
           </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
