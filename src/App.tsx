/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  FileText, 
  Menu, 
  X, 
  ChevronRight, 
  Lock, 
  Terminal, 
  Cpu, 
  Globe, 
  Shield, 
  Search,
  ExternalLink,
  Settings,
  Activity,
  Layers,
  History,
  BookOpen
} from 'lucide-react';

// --- Types ---
interface Skill {
  name: string;
  details: string;
}

interface SkillGroup {
  icon: React.ReactNode;
  category: string;
  skills: Skill[];
}

interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  animation: 'blink' | 'rotate' | 'pipeline';
}

interface Cert {
  name: string;
  issuer: string;
  link: string;
}

interface BlogPost {
  title: string;
  date: string;
  excerpt: string;
  content: string;
}

// --- Components ---

const Background = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none animate-glitch-bg">
      <div className="absolute inset-0 bg-cyber-black" />
      
      {/* Nebula / Cosmic Dust Layers - Enhanced with swaying motion */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,rgba(48,48,48,0.25)_0%,transparent_70%)] blur-[100px] animate-nebula-sway" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[100%] h-[100%] bg-[radial-gradient(circle_at_center,rgba(192,192,192,0.03)_0%,transparent_60%)] blur-[150px] animate-nebula-sway [animation-delay:10s] [animation-direction:reverse]" />
      </div>

      {/* Swirling Particle System */}
      <div className="absolute inset-0 opacity-40 animate-swirl">
        {[...Array(60)].map((_, i) => {
          const size = Math.random() * 2 + 0.5;
          const radius = 20 + Math.random() * 60; // radius in %
          const angle = Math.random() * Math.PI * 2;
          return (
            <motion.div
              key={i}
              className="absolute bg-cyber-silver/30 rounded-full"
              style={{
                width: size,
                height: size,
                left: `${50 + Math.cos(angle) * radius}%`,
                top: `${50 + Math.sin(angle) * radius}%`,
              }}
              animate={{
                opacity: [0.1, 0.4, 0.1],
                scale: [1, 1.5, 1],
                x: [0, (Math.random() - 0.5) * 50, 0],
                y: [0, (Math.random() - 0.5) * 50, 0],
              }}
              transition={{
                duration: 5 + Math.random() * 10,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * -20
              }}
            />
          );
        })}
      </div>

      {/* Parallax Starfields - Higher Density */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-[-1000px] animate-parallax-1" style={{ backgroundImage: 'radial-gradient(1px 1px at 100px 100px, #C0C0C0, transparent), radial-gradient(1.5px 1.5px at 300px 500px, #C0C0C0, transparent), radial-gradient(1.2px 1.2px at 500px 200px, #C0C0C0, transparent), radial-gradient(1.5px 1.5px at 800px 900px, #C0C0C0, transparent), radial-gradient(1px 1px at 400px 800px, #C0C0C0, transparent)', backgroundSize: '1000px 1000px' }} />
      </div>
      <div className="absolute inset-0 opacity-15">
        <div className="absolute inset-[-1000px] animate-parallax-2" style={{ backgroundImage: 'radial-gradient(1px 1px at 200px 400px, #C0C0C0, transparent), radial-gradient(1.5px 1.5px at 600px 100px, #C0C0C0, transparent), radial-gradient(1px 1px at 900px 700px, #C0C0C0, transparent), radial-gradient(1.8px 1.8px at 100px 300px, #C0C0C0, transparent)', backgroundSize: '800px 800px' }} />
      </div>
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-[-1000px] animate-parallax-3" style={{ backgroundImage: 'radial-gradient(2px 2px at 500px 500px, #C0C0C0, transparent), radial-gradient(2px 2px at 150px 750px, #C0C0C0, transparent)', backgroundSize: '1200px 1200px' }} />
      </div>

      {/* Perspective Grid */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{ 
          backgroundImage: 'linear-gradient(rgba(192, 192, 192, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(192, 192, 192, 0.08) 1px, transparent 1px)',
          backgroundSize: '120px 120px',
          transform: 'perspective(1000px) rotateX(65deg) translateY(-200px)',
          transformOrigin: 'top'
        }} 
      />

      {/* Orbital Rings / Debris Motifs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] aspect-square border border-cyber-silver/[0.04] rounded-full animate-drift opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] aspect-square border border-transparent border-t-cyber-silver/[0.02] border-b-cyber-silver/[0.02] rounded-full animate-drift [animation-duration:240s]" />
      
      {/* Central Stellar Glow Pulse */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] bg-[radial-gradient(circle,rgba(192,192,192,0.03)_0%,transparent_70%)] animate-pulse-flicker" />
      
      {/* Floating Data Fragments / Micro-asteroids */}
      <div className="absolute inset-0">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-[1px] h-[1px] bg-cyber-silver/20"
            initial={{ 
              x: Math.random() * 100 + '%', 
              y: Math.random() * 100 + '%',
              opacity: Math.random() * 0.4
            }}
            animate={{ 
              y: [null, '-20%', '120%'],
              x: [null, (Math.random() - 0.5) * 15 + '%']
            }}
            transition={{ 
              duration: 40 + Math.random() * 80, 
              repeat: Infinity, 
              ease: "linear",
              delay: Math.random() * -100
            }}
          />
        ))}
      </div>

      {/* Vertical Signal Drifts */}
      <div className="absolute right-[12%] inset-y-0 w-[1px] bg-cyber-silver/[0.02] hidden md:block" />
      <div className="absolute left-[15%] inset-y-0 w-[1px] bg-cyber-silver/[0.02] hidden md:block" />

      {/* Scanline */}
      <div className="absolute inset-0 w-full h-[1px] bg-cyber-silver/10 blur-[0.5px] animate-scanline opacity-30" />
      
      {/* Film Grain / Static */}
      <div className="absolute inset-0 opacity-[0.04] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
};

const Navbar = ({ onOpenManifesto }: { onOpenManifesto: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certs' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navLinks.map(link => link.href.substring(1));
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-cyber-black/80 backdrop-blur-md border-b border-cyber-silver/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <motion.a 
          href="#home"
          className="font-orbitron text-xl font-black tracking-tighter text-cyber-silver cyber-glow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          ARYAN
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`font-orbitron text-[10px] uppercase tracking-[0.2em] transition-all ${
                activeSection === link.href.substring(1) 
                ? 'text-cyber-silver cyber-glow' 
                : 'text-cyber-silver/40 hover:text-cyber-silver'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="/Aryan_Sharma_CV.pdf" 
            target="_blank"
            className="flex items-center gap-2 px-4 py-2 bg-cyber-silver text-cyber-black font-orbitron text-[10px] uppercase font-bold tracking-widest hover:bg-white transition-all shadow-[0_0_15px_rgba(192,192,192,0.3)]"
          >
            <FileText size={14} />
            CV 💾
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-cyber-silver" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 w-full bg-cyber-black border-b border-cyber-silver/10 px-6 py-10 md:hidden"
          >
            <div className="flex flex-col gap-6 items-center">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="font-orbitron text-sm uppercase tracking-widest text-cyber-silver/60 hover:text-cyber-silver"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="/Aryan_Sharma_CV.pdf"
                className="flex items-center gap-2 px-6 py-3 bg-cyber-silver text-cyber-black font-orbitron text-xs uppercase font-black"
              >
                Download CV 💾
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center relative px-6 overflow-hidden">
      <div className="relative">
        <motion.div
          animate={{ 
            opacity: [1, 0.8, 1, 0.9, 1],
            x: [0, -1, 1, 0]
          }}
          transition={{ 
            duration: 0.2, 
            repeat: Infinity, 
            repeatDelay: Math.random() * 5 + 2 
          }}
          className="absolute inset-0 blur-lg bg-cyber-silver/20 -z-1"
        />
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, scale: 1, letterSpacing: "-0.05em" }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          className="font-orbitron text-5xl md:text-8xl font-black text-cyber-silver tracking-[-0.05em] cyber-glow text-center relative z-10"
        >
          ARYAN SHARMA
        </motion.h1>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-8 items-center md:left-auto md:right-12 md:translate-x-0"
      >
        <a href="mailto:iamlogan140@gmail.com" className="text-cyber-silver/40 hover:text-cyber-silver hover:cyber-glow transition-all" title="Email Transmission">
          <Mail size={24} />
        </a>
        <a href="https://github.com/aryansmasher" target="_blank" className="text-cyber-silver/40 hover:text-cyber-silver hover:cyber-glow transition-all" title="GitHub Archives">
          <Github size={24} />
        </a>
        <a href="https://www.linkedin.com/in/aryan-sharma-65a35b321" target="_blank" className="text-cyber-silver/40 hover:text-cyber-silver hover:cyber-glow transition-all" title="LinkedIn Registry">
          <Linkedin size={24} />
        </a>
      </motion.div>

      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 animate-bounce opacity-10 hidden md:block">
        <div className="w-[1px] h-12 bg-cyber-silver" />
      </div>
    </section>
  );
};

const About = ({ content }: { content: string }) => {
  return (
    <section id="about" className="py-32 px-6 max-w-4xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="cyber-card p-8 md:p-12 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-4 font-mono text-[8px] text-cyber-silver/20 uppercase tracking-widest">
          Operator Manifest // Ver 2.0.4
        </div>
        <h2 className="font-orbitron text-xs uppercase tracking-[0.4em] text-cyber-silver/40 mb-8 flex items-center gap-4">
          <span className="w-8 h-[1px] bg-cyber-silver/20" />
          About Me
        </h2>
        <p className="font-space text-lg md:text-xl leading-relaxed text-cyber-silver/90 font-light indent-8">
          {content}
        </p>
      </motion.div>
    </section>
  );
};

const SkillNode = ({ group }: { group: SkillGroup }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="relative">
      <motion.button 
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-full p-4 cyber-card flex items-center justify-between group transition-all ${isExpanded ? 'border-cyber-silver/60 ring-1 ring-cyber-silver/20' : ''}`}
        whileHover={{ x: 4 }}
      >
        <div className="flex items-center gap-4">
          <div className="p-2 bg-cyber-grey/20 text-cyber-silver group-hover:cyber-glow">
            {group.icon}
          </div>
          <span className="font-orbitron text-[10px] uppercase tracking-widest">{group.category}</span>
        </div>
        <ChevronRight size={16} className={`transition-transform duration-500 ${isExpanded ? 'rotate-90' : ''}`} />
      </motion.button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-cyber-grey/5 border-x border-b border-cyber-silver/10"
          >
            <div className="p-6 grid grid-cols-1 gap-4">
              {group.skills.map((skill) => (
                <div key={skill.name} className="flex flex-col gap-1 border-l border-cyber-silver/20 pl-4">
                  <span className="font-orbitron text-[9px] uppercase text-cyber-silver/60 tracking-wider">Decrypting: {skill.name}</span>
                  <span className="font-space text-xs text-cyber-silver/40 font-mono tracking-tight">{skill.details}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Skills = ({ data }: { data: any[] }) => {
  return (
    <section id="skills" className="py-32 px-6 max-w-5xl mx-auto">
      <h2 className="font-orbitron text-2xl font-black mb-12 flex items-center justify-center gap-6">
        <span className="flex-1 h-[1px] bg-cyber-silver/10" />
        <span className="cyber-glow uppercase tracking-[0.2em]">Neural Registry</span>
        <span className="flex-1 h-[1px] bg-cyber-silver/10" />
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.map((group: any) => (
          <SkillNode key={group.category} group={{
            category: group.category,
            icon: group.icon === 'Terminal' ? <Terminal size={18}/> : 
                  group.icon === 'Shield' ? <Shield size={18}/> :
                  group.icon === 'Settings' ? <Settings size={18}/> :
                  group.icon === 'Globe' ? <Globe size={18}/> :
                  group.icon === 'Cpu' ? <Cpu size={18}/> : <Layers size={18}/>,
            skills: group.items
          }} />
        ))}
      </div>
    </section>
  );
};

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="cyber-card p-6 flex flex-col group h-full"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-orbitron text-lg font-bold cyber-glow">{project.title}</h3>
        <div className="flex items-center gap-2">
          {project.animation === 'blink' && (
            <div className="flex gap-1">
              <motion.div 
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-cyber-silver rounded-full"
              />
              <motion.div 
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
                className="w-1.5 h-1.5 bg-cyber-silver rounded-full"
              />
              <motion.div 
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
                className="w-1.5 h-1.5 bg-cyber-silver rounded-full"
              />
            </div>
          )}
          {project.animation === 'rotate' && (
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="text-cyber-silver/40"
            >
              <Settings size={14} />
            </motion.div>
          )}
          {project.animation === 'pipeline' && (
            <div className="w-12 h-1 bg-cyber-grey/30 overflow-hidden relative">
              <motion.div 
                animate={{ x: [-20, 60] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-y-0 w-4 bg-cyber-silver/40 blur-[2px]"
              />
            </div>
          )}
        </div>
      </div>
      
      <p className="font-space text-sm text-cyber-silver/60 mb-6 flex-1">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map(t => (
          <span key={t} className="text-[9px] font-mono border border-cyber-silver/10 px-2 py-0.5 text-cyber-silver/40">
            {t}
          </span>
        ))}
      </div>

      <a 
        href={project.github} 
        target="_blank"
        className="flex items-center gap-2 font-orbitron text-[10px] uppercase tracking-widest text-cyber-silver hover:cyber-glow transition-all group-hover:translate-x-2 duration-300"
      >
        <Github size={14} />
        Archive Access <ChevronRight size={12} />
      </a>
    </motion.div>
  );
};

const Projects = ({ data }: { data: Project[] }) => {
  return (
    <section id="projects" className="py-32 px-6 bg-cyber-grey/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col mb-16 gap-2">
          <span className="font-orbitron text-[10px] uppercase tracking-[0.5em] text-cyber-silver/20">Memory Bank</span>
          <h2 className="font-orbitron text-4xl font-black text-cyber-silver cyber-glow tracking-tight uppercase">Encrypted Archives</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Certs = ({ data }: { data: Cert[] }) => {
  return (
    <section id="certs" className="py-32 px-6 max-w-4xl mx-auto">
      <h2 className="font-orbitron text-xs uppercase tracking-[0.4em] text-cyber-silver/40 mb-12 flex items-center gap-4">
        Registry Log (Certificates)
        <span className="flex-1 h-[1px] bg-cyber-silver/20" />
      </h2>
      <div className="flex flex-col gap-4">
        {data.map((c, i) => (
          <div key={i} className="flex items-center justify-between p-4 cyber-card hover:bg-cyber-silver/5 transition-all group">
            <div className="flex items-center gap-6">
              <span className="font-mono text-[10px] text-cyber-silver/20">0{i+1}</span>
              <div className="flex flex-col">
                <span className="font-orbitron text-[11px] uppercase tracking-wider group-hover:cyber-glow">{c.name}</span>
                <span className="font-space text-[10px] text-cyber-silver/40">{c.issuer}</span>
              </div>
            </div>
            <a href={c.link} className="text-cyber-silver/40 hover:text-cyber-silver transition-all">
              <ExternalLink size={14} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

const Blog = ({ data }: { data: BlogPost[] }) => {
  return (
    <section id="blog" className="py-32 px-6 max-w-5xl mx-auto">
      <div className="mb-16">
        <h2 className="font-orbitron text-3xl font-black text-cyber-silver mb-2 tracking-tighter uppercase italic">Journal Entries</h2>
        <div className="h-1 w-20 bg-cyber-silver/40" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {data.map((post, i) => (
          <motion.div 
            key={i}
            whileHover={{ scale: 1.02 }}
            className="p-6 bg-cyber-black cyber-border relative group"
          >
            <div className="absolute top-0 right-0 p-2 font-mono text-[8px] text-cyber-silver/20 uppercase">.log_frag_0{i}</div>
            <span className="font-mono text-[9px] text-cyber-silver/40 mb-1 block">[{post.date}]</span>
            <h3 className="font-orbitron text-sm font-bold text-cyber-silver mb-4 uppercase tracking-widest group-hover:cyber-glow transition-all">{post.title}</h3>
            <p className="font-space text-xs text-cyber-silver/60 line-clamp-2 leading-relaxed italic">
              {post.excerpt}
            </p>
            <div className="mt-8 flex items-center gap-2">
              <div className="w-2 h-2 bg-cyber-silver/20 animate-pulse" />
              <button className="font-orbitron text-[10px] uppercase text-cyber-silver/40 hover:text-cyber-silver transition-all">Read Fragment</button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-orbitron text-xs uppercase tracking-[0.6em] text-cyber-silver/20 mb-16">Transmission Interface</h2>
        <div className="flex flex-wrap justify-center gap-12 md:gap-24 mb-20">
          <a href="mailto:iamlogan140@gmail.com" className="flex flex-col items-center gap-4 group">
            <div className="p-6 cyber-card group-hover:border-cyber-silver transition-all duration-500 group-hover:[filter:drop-shadow(0_0_15px_rgba(192,192,192,0.6))]">
              <Mail size={32} />
            </div>
            <span className="font-orbitron text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500">Email</span>
          </a>
          <a href="https://github.com/aryansmasher" target="_blank" className="flex flex-col items-center gap-4 group">
            <div className="p-6 cyber-card group-hover:border-cyber-silver transition-all duration-500 group-hover:[filter:drop-shadow(0_0_15px_rgba(192,192,192,0.6))]">
              <Github size={32} />
            </div>
            <span className="font-orbitron text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500">GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/aryan-sharma-65a35b321" target="_blank" className="flex flex-col items-center gap-4 group">
            <div className="p-6 cyber-card group-hover:border-cyber-silver transition-all duration-500 group-hover:[filter:drop-shadow(0_0_15px_rgba(192,192,192,0.6))]">
              <Linkedin size={32} />
            </div>
            <span className="font-orbitron text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500">LinkedIn</span>
          </a>
        </div>
        
        <p className="font-mono text-[9px] text-cyber-silver/20 uppercase tracking-[0.4em]">
          End of Transmission. See you space cowboy...
        </p>
      </div>
    </section>
  );
};

// --- Hidden Manifesto Section ---
const Manifesto = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-cyber-black flex flex-col justify-center items-center p-6 sm:p-20 overflow-y-auto"
        >
          <button className="absolute top-10 right-10 text-cyber-silver hover:cyber-glow" onClick={onClose}>
            <X size={32} />
          </button>

          <div className="max-w-2xl w-full">
            <div className="mb-12 flex flex-col gap-2">
              <span className="font-mono text-[10px] text-cyber-silver/20 uppercase tracking-widest">Memory Fragment: Recovery Success</span>
              <h1 
                className="font-orbitron text-5xl font-black text-cyber-silver cyber-glow tracking-tighter glitch"
                data-text="GHOST LOGBOOK"
              >
                GHOST LOGBOOK
              </h1>
            </div>

            <div className="space-y-12 font-space text-lg text-cyber-silver/80 leading-relaxed font-light italic">
              <p className="border-l-2 border-cyber-silver/20 pl-6">
                The machine doesn't care about your intentions. It only cares about the signal. 
                I've spent nights watching scanlines cycle, wondering if it's the code that's buggy or the consciousness observing it. 
                Entropy is the only objective truth. Everything else is just a temporary state of low probability.
              </p>
              
              <p className="border-l-2 border-cyber-silver/20 pl-6">
                They call it cybersecurity. I call it holding back the tide with a sieve. 
                You don't "win" against chaos. You just negotiate for a little more time before the buffer overflows. 
                Memory is a leaky abstraction.
              </p>

              <div className="pt-10 flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-red-500 animate-pulse" />
                  <span className="font-mono text-[9px] text-red-500 uppercase">Warning: System instability detected</span>
                </div>
                <div className="p-4 border border-dashed border-cyber-silver/10 font-mono text-[10px]">
                  ERROR 0x404: SOUL_NOT_FOUND // Re-running search protocols...
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [manifestoOpen, setManifestoOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    fetch('/api/portfolio')
      .then(res => res.json())
      .then(d => {
        setData(d);
        setLoading(false);
      })
      .catch(err => console.error('Failed to fetch data:', err));
  }, []);

  const handleUpdate = (newData: any) => {
    fetch('/api/portfolio', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newData)
    })
    .then(res => res.json())
    .then(() => {
      setData(newData);
      alert('Data updated successfully');
    });
  };

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Easter Egg: Press 'm' to open manifesto
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (window.scrollY > 1000 && e.key === 'm') {
        setManifestoOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (loading) return (
    <div className="fixed inset-0 bg-cyber-black flex items-center justify-center">
      <div className="font-orbitron text-cyber-silver animate-pulse uppercase tracking-[0.4em]">INIT_SESSION...</div>
    </div>
  );

  return (
    <main className="relative selection:bg-cyber-silver selection:text-cyber-black min-h-screen">
      <Background />
      
      {/* HUD Frame Elements */}
      <div className="fixed inset-0 pointer-events-none z-40">
        <div className="absolute top-24 left-6 font-mono text-[8px] text-cyber-silver/20 uppercase tracking-[0.2em] hidden md:block">
          SYS_STATUS: ACTIVE // BUF_0xF4
        </div>
        <div className="absolute bottom-6 left-6 font-mono text-[8px] text-cyber-silver/20 uppercase tracking-[0.2em]">
          COORD: 35.6895° N, 139.6917° E
        </div>
        <div className="absolute top-24 right-6 font-mono text-[8px] text-cyber-silver/20 uppercase tracking-[0.2em] hidden md:block">
          SIGNAL: STABLE // {Math.round(Math.random() * 10)}ms
        </div>
        
        {/* Corner Brackets */}
        <div className="absolute top-24 left-4 w-2 h-2 border-t border-l border-cyber-silver/10" />
        <div className="absolute top-24 right-4 w-2 h-2 border-t border-r border-cyber-silver/10" />
        <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-cyber-silver/10" />
        <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-cyber-silver/10" />
      </div>

      <Navbar onOpenManifesto={() => setManifestoOpen(true)} />
      
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-cyber-silver z-[60] origin-left" 
        style={{ scaleX }} 
      />

      <Hero />
      <About content={data.about} />
      <Skills data={data.skills} />
      <Projects data={data.projects} />
      <Certs data={data.certs} />
      <Blog data={data.blog} />
      
      <div className="py-20 flex justify-center gap-8">
        <button 
          onClick={() => setManifestoOpen(true)}
          className="font-mono text-[8px] text-cyber-silver/10 hover:text-cyber-silver/40 px-10 py-4 transition-all tracking-[1em] uppercase group"
        >
          [ UNKNOWN_FRAGMENT_DETECTED ]
          <span className="hidden group-hover:inline ml-4 border-b border-cyber-silver/40">GHOST_SHELL</span>
        </button>
        <button 
          onClick={() => setAdminOpen(true)}
          className="font-mono text-[8px] text-red-500/10 hover:text-red-500/40 px-10 py-4 transition-all tracking-[1em] uppercase group"
        >
          [ ROOT_ACCESS ]
          <span className="hidden group-hover:inline ml-4 border-b border-red-500/40">CORE_SYNC</span>
        </button>
      </div>

      <Contact />

      <Manifesto isOpen={manifestoOpen} onClose={() => setManifestoOpen(false)} />

      {/* Admin Panel Modal */}
      <AnimatePresence>
        {adminOpen && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-[100] bg-cyber-black flex flex-col p-6 sm:p-20 overflow-y-auto"
          >
            <button className="absolute top-10 right-10 text-cyber-silver hover:cyber-glow" onClick={() => setAdminOpen(false)}>
              <X size={32} />
            </button>
            
            <div className="max-w-4xl w-full mx-auto">
              {!isAuthorized ? (
                <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8">
                  <Lock size={64} className="text-cyber-silver/20" />
                  <h1 className="font-orbitron text-2xl uppercase tracking-widest text-cyber-silver cyber-glow">Root Authentication</h1>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if(e.target.value.toLowerCase() === 'bebop') setIsAuthorized(true);
                    }}
                    placeholder="Enter Protocol Key"
                    className="bg-cyber-grey/20 border border-cyber-silver/20 p-4 font-mono text-center text-cyber-silver focus:outline-none focus:border-cyber-silver/60 w-64 uppercase"
                  />
                  <p className="font-mono text-[10px] text-cyber-silver/20 uppercase tracking-widest">Protocol: See you space...</p>
                </div>
              ) : (
                <div className="space-y-12 pb-20">
                  <div className="flex items-center justify-between sticky top-0 py-4 bg-cyber-black z-10 border-b border-cyber-silver/10">
                    <h1 className="font-orbitron text-xl uppercase cyber-glow tracking-[0.3em]">System Core Editor</h1>
                    <div className="flex gap-4">
                      <button onClick={() => setIsAuthorized(false)} className="px-6 py-2 border border-cyber-silver/20 text-cyber-silver font-orbitron text-[10px] uppercase hover:bg-cyber-silver/5">De-auth</button>
                      <button onClick={() => handleUpdate(data)} className="px-8 py-2 bg-cyber-silver text-cyber-black font-orbitron text-[10px] uppercase font-bold hover:bg-white transition-all shadow-[0_0_15px_rgba(192,192,192,0.3)]">Save Archive 💾</button>
                    </div>
                  </div>

                  <div className="space-y-12">
                    {/* About Section */}
                    <div className="space-y-4">
                      <label className="block font-orbitron text-[10px] uppercase text-cyber-silver/40 tracking-widest">Operator Manifest (About)</label>
                      <textarea 
                        value={data.about}
                        onChange={(e) => setData({ ...data, about: e.target.value })}
                        className="w-full h-40 bg-cyber-grey/10 border border-cyber-silver/10 p-6 font-space text-cyber-silver focus:outline-none focus:border-cyber-silver/40 leading-relaxed"
                      />
                    </div>

                    {/* Projects Editor */}
                    <div className="space-y-6">
                      <h2 className="font-orbitron text-sm uppercase tracking-[0.4em] text-cyber-silver/60 flex items-center gap-4">
                        <span className="flex-1 h-[1px] bg-cyber-silver/10" />
                        Encrypted Archives (Projects)
                      </h2>
                      <div className="grid grid-cols-1 gap-6">
                        {data.projects.map((p: any, idx: number) => (
                          <div key={idx} className="p-6 border border-cyber-silver/10 space-y-4 bg-cyber-grey/5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <label className="text-[9px] font-mono text-cyber-silver/20 uppercase">Title</label>
                                <input 
                                  value={p.title}
                                  onChange={(e) => {
                                    const newProjects = [...data.projects];
                                    newProjects[idx].title = e.target.value;
                                    setData({ ...data, projects: newProjects });
                                  }}
                                  className="bg-transparent border-b border-cyber-silver/20 w-full font-orbitron text-sm text-cyber-silver focus:border-cyber-silver/60 p-1"
                                />
                              </div>
                              <div className="space-y-2">
                                <label className="text-[9px] font-mono text-cyber-silver/20 uppercase">GitHub Link</label>
                                <input 
                                  value={p.github}
                                  onChange={(e) => {
                                    const newProjects = [...data.projects];
                                    newProjects[idx].github = e.target.value;
                                    setData({ ...data, projects: newProjects });
                                  }}
                                  className="bg-transparent border-b border-cyber-silver/20 w-full font-mono text-xs text-cyber-silver focus:border-cyber-silver/60 p-1"
                                />
                              </div>
                            </div>
                            <div className="space-y-2">
                              <label className="text-[9px] font-mono text-cyber-silver/20 uppercase">Description</label>
                              <textarea 
                                value={p.description}
                                onChange={(e) => {
                                  const newProjects = [...data.projects];
                                  newProjects[idx].description = e.target.value;
                                  setData({ ...data, projects: newProjects });
                                }}
                                className="bg-transparent border-b border-cyber-silver/20 w-full font-space text-sm text-cyber-silver/60 h-20 focus:border-cyber-silver/60 p-1"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Download Button */}
      <motion.a 
        href="/Aryan_Sharma_CV.pdf"
        target="_blank"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 right-8 z-40 bg-cyber-silver text-cyber-black p-4 rounded-full shadow-2xl md:hidden"
      >
        <FileText size={24} />
      </motion.a>

      <footer className="py-10 text-center border-t border-white/5">
        <p className="font-orbitron text-[9px] text-cyber-grey uppercase tracking-widest">
          Designed by Ghost in the Machine // © 2026 Aryan Sharma
        </p>
      </footer>
    </main>
  );
}

