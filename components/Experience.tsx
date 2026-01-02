
import React from 'react';
import LegoBlock from './LegoBlock';
import { PABLO_DATA } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 px-4 max-w-5xl mx-auto">
      <div className="flex items-center space-x-4 mb-16">
        <h2 className="text-4xl font-bold text-steel-gray">Building Value Through Data</h2>
        <div className="flex-1 h-2 bg-steel-gray opacity-10 rounded-full" />
      </div>

      <div className="grid grid-cols-1 gap-12">
        {PABLO_DATA.experience.map((exp, index) => (
          <LegoBlock 
            key={exp.id} 
            colorClass={exp.color} 
            delay={index * 0.1}
            className="text-white"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
              <div>
                <div className="flex items-center space-x-3 mb-1">
                  <i className={`fas ${exp.icon} text-2xl`}></i>
                  <h3 className="text-3xl font-extrabold">{exp.company}</h3>
                </div>
                <p className="text-xl font-semibold opacity-90">{exp.role}</p>
              </div>
              <div className="mt-2 md:mt-0 bg-black bg-opacity-10 px-4 py-2 rounded-lg font-bold">
                {exp.period}
              </div>
            </div>
            
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {exp.achievements.map((achievement, i) => (
                <li key={i} className="flex items-start space-x-3 bg-white bg-opacity-10 p-4 rounded-xl">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-white flex-shrink-0" />
                  <span className="text-sm font-medium leading-relaxed">{achievement}</span>
                </li>
              ))}
            </ul>
          </LegoBlock>
        ))}
      </div>
    </section>
  );
};

export default Experience;
