import React, { useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, MessageCircle } from 'lucide-react';

interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
  style?: CSSProperties;
}
export function WordsPullUp({ text, className = '', showAsterisk = false, style }: WordsPullUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const words = text.split(' ');
  return <span ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
    {words.map((word, i) => <motion.span key={i} className="relative inline-block"
      initial={reduce ? false : { y: 20, opacity: 0 }}
      animate={inView || reduce ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : i * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{ marginRight: i === words.length - 1 ? 0 : '0.2em' }}>
      {word}{showAsterisk && i === words.length - 1 && <span aria-hidden="true" className="absolute top-[0.3em] -right-[0.35em] text-[0.3em]">*</span>}
    </motion.span>)}
  </span>;
}

interface PrismaHeroProps {
  name: string;
  demo: string;
  poster: string;
  video: string;
  contacts: { linkedin: string; github: string; whatsapp: string };
}
const navItems = [['Início', '#inicio'], ['Sobre', '#sobre'], ['Projeto', '#projetos'], ['Contato', '#contato']];

export function PrismaHero({ name, demo, poster, video, contacts }: PrismaHeroProps) {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (reduce || paused) videoRef.current?.pause();
    else videoRef.current?.play().catch(() => {});
  }, [reduce, paused]);
  return <section id="inicio" className="prisma-hero relative isolate overflow-hidden rounded-2xl md:rounded-[2rem]" aria-labelledby="hero-title" style={{ backgroundImage: `url('${poster}')` }}>
    {!reduce && !failed && <video ref={videoRef} autoPlay loop muted playsInline preload="metadata" poster={poster}
      aria-hidden="true" tabIndex={-1} className="absolute inset-0 h-full w-full object-cover" src={video}
      onError={() => setFailed(true)} />}
    <div aria-hidden="true" className="prisma-shade pointer-events-none absolute inset-0" />
    <nav aria-label="Navegação principal" className="prisma-nav absolute left-1/2 top-0 z-20 -translate-x-1/2">
      {navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
    </nav>
    {!reduce && !failed && <button type="button" className="prisma-pause absolute right-4 top-4 z-20" onClick={() => setPaused(p => !p)}>{paused ? 'Reproduzir vídeo' : 'Pausar vídeo'}</button>}
    <div className="prisma-content absolute inset-x-0 bottom-0 grid items-end gap-6 px-6 pb-8 md:px-10 lg:grid-cols-[1.5fr_1fr] lg:gap-10 lg:pb-12">
      <div className="min-w-0">
        <p className="prisma-kicker">Suporte e infraestrutura de TI</p>
        <h1 id="hero-title" className="prisma-name"><WordsPullUp text={name} /></h1>
      </div>
      <motion.div className="prisma-copy" initial={reduce ? false : { y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 0.45 }}>
        <p className="prisma-role">Analista de Suporte N1/N2</p>
        <p className="prisma-desc">Suporte técnico, infraestrutura e banco de dados. Soluções para manter sistemas em operação.</p>
        <div className="prisma-actions flex flex-wrap items-center gap-3">
          <a className="prisma-cta" href={demo} target="_blank" rel="noopener noreferrer">Ver PDV Docs <span><ArrowRight size={18} aria-hidden="true" /></span></a>
          {[[contacts.linkedin, 'LinkedIn', Linkedin], [contacts.github, 'GitHub', Github], [contacts.whatsapp, 'WhatsApp', MessageCircle]].map(([href, label, Icon]) => {
            const ContactIcon = Icon as typeof Github;
            return <a key={String(label)} className="prisma-social" href={String(href)} aria-label={String(label)} title={String(label)} target="_blank" rel="noopener noreferrer"><ContactIcon size={20} aria-hidden="true" /></a>;
          })}
        </div>
      </motion.div>
    </div>
  </section>;
}
