import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Twitter, 
  Linkedin, 
  Github, 
  Instagram, 
  X, 
  ArrowRight, 
  Facebook, 
  Youtube,
  Globe
} from 'lucide-react';

// ✅ Image imports (Agents folder)
import agent1 from './../../assets/Agents/Rectangle-1.png';
import agent2 from './../../assets/Agents/Rectangle-2.png';
import agent3 from './../../assets/Agents/Rectangle-3.png';
import agent4 from './../../assets/Agents/Rectangle-4.png';
import agent5 from './../../assets/Agents/Rectangle-5.png';
import agent6 from './../../assets/Agents/Rectangle-6.png';
import agent7 from './../../assets/Agents/Rectangle-7.png';
import agent8 from './../../assets/Agents/Rectangle-8.png';

// ✅ 8 agent data (NO design change)
const agents = [
  { id: 1, name: 'Nhs name', location: 'Losttioagay . 5m', image: agent1 },
  { id: 2, name: 'Nhs agene', location: 'testlio agay . 5m', image: agent2 },
  { id: 3, name: 'Nhs name', location: 'testliogay . 5m', image: agent3 },
  { id: 4, name: 'Nhs agme', location: 'testlio agay . 5m', image: agent4 },
  { id: 5, name: 'Nhs name', location: 'Losttioagay . 5m', image: agent5 },
  { id: 6, name: 'Nhs agene', location: 'testlio agay . 5m', image: agent6 },
  { id: 7, name: 'Nhs name', location: 'testliogay . 5m', image: agent7 },
  { id: 8, name: 'Nhs agme', location: 'testlio agay . 5m', image: agent8 },
];

const AgentCard = ({ agent, onClick }) => {
  return (
    <motion.div 
      onClick={() => onClick(agent)}
      whileHover={{ scale: 1.02 }}
      className="relative bg-white p-5 rounded-3xl shadow-sm cursor-pointer group transition-all duration-300 hover:shadow-xl"
    >
      <div className="relative aspect-square overflow-hidden rounded-[24px] mb-5 border-[6px] border-primary/40">
        <img 
          src={agent.image} 
          alt={agent.name} 
          className="w-full h-full object-cover"
        />
        
        <div className="absolute top-4 right-[-50px] group-hover:right-3 transition-all duration-500 flex flex-col gap-2">
          <SocialIcon Icon={Twitter} label="twitter" />
          <SocialIcon Icon={Linkedin} label="inteetin" />
          <SocialIcon Icon={Github} label="drithub" />
          <SocialIcon Icon={Instagram} label="seebe" />
        </div>
      </div>

      <div className="text-left px-2">
        <h3 className="text-secondary font-bold text-2xl leading-none mb-1">{agent.name}</h3>
        <p className="text-gray-400 text-sm font-medium">{agent.location}</p>
      </div>
    </motion.div>
  );
};

const SocialIcon = ({ Icon, label }) => (
  <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm py-1 px-2 rounded-full shadow-lg border border-gray-100 hover:bg-primary/80 transition-colors">
    <Icon className="w-3.5 h-3.5 text-secondary" />
    <span className="text-[10px] font-bold text-secondary pr-1">{label}</span>
  </div>
);

const Modal = ({ agent, onClose }) => {
  if (!agent) return null;
  
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-[40px] p-10 max-w-md w-full relative shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
          <ArrowRight className="w-5 h-5 text-gray-600" />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="w-40 h-40 rounded-full border-[8px] border-primary/40 overflow-hidden mb-6">
            <img src={agent.image} alt={agent.name} className="w-full h-full object-cover" />
          </div>

          <h2 className="text-secondary text-3xl font-bold mb-1">{agent.name}</h2>
          <p className="text-gray-400 font-medium mb-4">{agent.location}</p>
          
          <p className="text-gray-500 text-sm leading-relaxed mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod ut labore et dolore magna aliqua.
          </p>

          <div className="flex gap-3">
            {[Facebook, Linkedin, Instagram, Youtube, Globe, Twitter].map((Icon, i) => (
              <div key={i} className="p-2.5 bg-primary/80 rounded-full hover:scale-110 transition-transform cursor-pointer">
                <Icon className="w-4 h-4 text-secondary" />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function TopAgent() {
  const [selectedAgent, setSelectedAgent] = useState(null);

  return (
    <div className=" bg-[#e9eded] py-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="mb-16">
          <h1 className="text-secondary text-5xl text-center font-extrabold ">Our Top Agents</h1>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {agents.map((agent) => (
            <AgentCard 
              key={agent.id} 
              agent={agent} 
              onClick={setSelectedAgent} 
            />
          ))}
        </div>

        <AnimatePresence>
          {selectedAgent && (
            <Modal 
              agent={selectedAgent} 
              onClose={() => setSelectedAgent(null)} 
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
