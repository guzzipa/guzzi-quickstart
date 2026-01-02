
import React from 'react';
import Hero from './components/Hero';
import Experience from './components/Experience';
import ChatWidget from './components/ChatWidget';
import LegoBlock from './components/LegoBlock';
import { PABLO_DATA } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-soft-orange selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 px-6 py-4 flex justify-between items-center backdrop-blur-md bg-white/70 border-b border-gray-100">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded-sm bg-functional-blue shadow-lego" />
          <span className="font-bold text-steel-gray tracking-tight">PABLO GUZZI</span>
        </div>
        <div className="hidden md:flex space-x-8">
          <a href="#experience" className="text-sm font-bold text-steel-gray hover:text-functional-blue transition-colors">EXPERIENCE</a>
          <a href="#education" className="text-sm font-bold text-steel-gray hover:text-functional-blue transition-colors">EDUCATION</a>
          <a href="https://linkedin.com/in/pablo-a-guzzi/" target="_blank" className="text-sm font-bold text-steel-gray hover:text-functional-blue transition-colors">LINKEDIN</a>
        </div>
      </nav>

      {/* Hero Section */}
      <Hero />

      {/* Experience Section */}
      <Experience />

      {/* Education & Bio Section */}
      <section id="education" className="py-24 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <LegoBlock colorClass="bg-white border-2 border-gray-100">
                <h3 className="text-2xl font-bold mb-6 text-steel-gray">Academic Foundation</h3>
                <div className="space-y-6">
                  {PABLO_DATA.education.map((edu, i) => (
                    <div key={i} className="relative pl-6 border-l-2 border-soft-orange">
                      <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-soft-orange" />
                      <h4 className="font-extrabold text-lg text-steel-gray leading-tight">{edu.institution}</h4>
                      <p className="text-sm font-bold text-soft-orange">{edu.degree}</p>
                      <p className="text-xs text-gray-400 mt-1 font-bold">{edu.period}</p>
                    </div>
                  ))}
                </div>
              </LegoBlock>

              <LegoBlock colorClass="bg-steel-gray text-white">
                 <h3 className="text-2xl font-bold mb-6">The Profile</h3>
                 <p className="text-lg leading-relaxed mb-6 italic opacity-90">
                   "Known for building high-performing teams, scaling data platforms, and embedding a data-first culture that drives measurable impact."
                 </p>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 p-4 rounded-xl">
                      <div className="text-2xl font-bold text-soft-orange">+10</div>
                      <div className="text-xs font-bold uppercase tracking-wider">Years Exp</div>
                    </div>
                    <div className="bg-white/10 p-4 rounded-xl">
                      <div className="text-2xl font-bold text-functional-blue">30+</div>
                      <div className="text-xs font-bold uppercase tracking-wider">ML Models</div>
                    </div>
                    <div className="bg-white/10 p-4 rounded-xl">
                      <div className="text-2xl font-bold text-balanced-green">10X</div>
                      <div className="text-xs font-bold uppercase tracking-wider">Data Scale</div>
                    </div>
                    <div className="bg-white/10 p-4 rounded-xl">
                      <div className="text-2xl font-bold text-white">C-Level</div>
                      <div className="text-xs font-bold uppercase tracking-wider">Impact</div>
                    </div>
                 </div>
              </LegoBlock>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gray-50 border-t border-gray-100 text-center">
        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">
          Built with data & vision by Pablo Guzzi Assistant
        </p>
        <div className="flex justify-center space-x-6 text-gray-400">
          <a href="https://github.com/guzzipa/" target="_blank" className="hover:text-steel-gray transition-colors"><i className="fab fa-github text-xl"></i></a>
          <a href="https://linkedin.com/in/pablo-a-guzzi/" target="_blank" className="hover:text-functional-blue transition-colors"><i className="fab fa-linkedin text-xl"></i></a>
        </div>
      </footer>

      {/* Chat Widget */}
      <ChatWidget />
    </div>
  );
};

export default App;
