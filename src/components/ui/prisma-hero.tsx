import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Github, Linkedin, MessageCircle, Terminal, Database, Layers, Monitor } from 'lucide-react';

type Contacts = { linkedin: string; github: string; whatsapp: string };
interface PrismaHeroProps { name: string; demo: string; preview: string; contacts: Contacts }
const links = [['Sobre', '#sobre'], ['Projeto', '#projetos'], ['Contato', '#contato']];

export function PrismaHero({ name, demo, preview, contacts }: PrismaHeroProps) {
  const reduce = useReducedMotion();
  const animation = (delay = 0) => ({
    initial: reduce ? false as const : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : .65, delay: reduce ? 0 : delay },
  });
  return <>
    <header className="masthead" id="inicio">
      <a className="brand" href="#inicio" aria-label="Início do portfólio"><span className="brand-mark"><Terminal size={20}/></span><span>tiago<span className="brand-dot">.</span>pereira</span></a>
      <nav aria-label="Navegação principal">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
      <a className="header-link" href={contacts.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15}/></a>
    </header>
    <section className="prisma-hero" aria-labelledby="hero-title">
      <motion.div className="hero-copy" {...animation()}>
        <p className="eyebrow"><span className="signal"/> SUPORTE &amp; INFRAESTRUTURA DE TI</p>
        <h1 id="hero-title">{name.split(' ').map((word,i) => <motion.span key={i} {...animation(.08 + i*.09)}>{word}{i === 0 ? ' ' : ''}</motion.span>)}</h1>
        <p className="hero-role">Analista de Suporte <span>N1/N2</span></p>
        <p className="hero-desc">Atuo com suporte técnico, infraestrutura e banco de dados para manter sistemas em operação.</p>
        <div className="hero-actions"><a className="button primary" href={demo} target="_blank" rel="noopener noreferrer">Explorar PDV Docs <ArrowUpRight size={19}/></a><a className="button secondary" href={contacts.whatsapp} target="_blank" rel="noopener noreferrer">Entrar em contato <ArrowRight size={17}/></a></div>
        <div className="socials"><a href={contacts.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17}/> LinkedIn</a><a href={contacts.github} target="_blank" rel="noopener noreferrer"><Github size={17}/> GitHub</a><a href={contacts.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={17}/> WhatsApp</a></div>
      </motion.div>
      <motion.article id="projetos" className="feature" {...animation(.22)}>
        <div className="feature-top"><span><span className="signal"/> PROJETO EM DESTAQUE</span><span className="feature-number">01 / 01</span></div>
        <a className="feature-window" href={demo} target="_blank" rel="noopener noreferrer" aria-label="Abrir demonstração do PDV Docs">
          <div className="window-bar"><span className="window-dots"><i/><i/><i/></span><span>PDV Docs · Demonstração</span><ArrowUpRight size={14}/></div>
          <img src={preview} alt="Tela inicial da demonstração pública do PDV Docs" width="1100" height="700" fetchPriority="high"/>
        </a>
        <div className="feature-bottom"><div><h2>PDV Docs<span className="brand-dot">.</span></h2><p>Documentação técnica para automação comercial.</p></div><a className="feature-arrow" href={demo} target="_blank" rel="noopener noreferrer" aria-label="Explorar projeto"><ArrowUpRight size={24}/></a></div>
      </motion.article>
    </section>
    <div className="skills" aria-label="Competências principais"><span className="skills-label">ÁREAS DE ATUAÇÃO</span><span><Terminal size={21}/> Linux</span><span><Database size={20}/> SQL / PostgreSQL</span><span><Monitor size={20}/> Windows</span><span><Layers size={20}/> Infraestrutura</span></div>
  </>;
}
