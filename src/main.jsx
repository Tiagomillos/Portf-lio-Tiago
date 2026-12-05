import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import { PrismaHero } from '@/components/ui/prisma-hero';

const base = import.meta.env.BASE_URL;
const demo = `${base}pdv-docs-demo/`;
const contacts = {
  linkedin: 'https://www.linkedin.com/in/tiagopoliveiram/',
  github: 'https://github.com/Tiagomillos',
  whatsapp: `https://wa.me/5511954602479?text=${encodeURIComponent('Olá, Tiago! Conheci seu portfólio profissional e gostaria de conversar sobre uma oportunidade.')}`,
};

const paths = {
  terminal: <><path d="m4 6 6 6-6 6M13 18h7"/></>,
  external: <><path d="M13 5h6v6M19 5l-9 9"/><path d="M19 13v6H5V5h6"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7.5 10v7M7.5 7v.01M11.5 17v-7m0 3a3 3 0 0 1 6 0v4"/></>,
  github: <><path d="M9 19c-4 1-4-2-6-2m12 5v-4a3.5 3.5 0 0 0-1-2.7c3.3-.4 6.7-1.6 6.7-7A5.4 5.4 0 0 0 19 4.5 5 5 0 0 0 18.9 1S17.6.6 15 2.5a13.3 13.3 0 0 0-6 0C6.4.6 5.1 1 5.1 1A5 5 0 0 0 5 4.5a5.4 5.4 0 0 0-1.7 3.8c0 5.4 3.4 6.6 6.7 7A3.5 3.5 0 0 0 9 18v4"/></>,
  whatsapp: <><path d="M20.5 11.7A8.5 8.5 0 0 1 8 19.2L3 20.5l1.4-4.9A8.5 8.5 0 1 1 20.5 11.7Z"/><path d="M9 7.5c-.6-.8-1.7 0-1.6 1.3.2 3.1 3.6 6.4 6.6 6.7 1.3.1 2.1-1 1.4-1.6l-1.8-1.1c-.4-.2-.7.2-1.1.7-1.8-.7-3-1.8-3.7-3.5.5-.4.9-.7.7-1.1Z"/></>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/></>,
  layers: <><path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5"/></>,
  monitor: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v4M8 21h8m-2-12 2 2-2 2M8 11h3"/></>,
  postgres: <><path d="M13 18c1.5 2 4 1.5 4-1v-4c4-4 3-10-2-10-2-1-4 0-5 1-5-2-9 2-7 8 1 3 2 4 4 4m1-7c-2 4 0 7 3 7l1 4c0 1 2 1 2-1v-7c0-1 1-2 3-2M8 9h.01M15 8h.01"/></>,
  linux: <><path d="M8 9c0-5 1-7 4-7s4 2 4 7c3 3 4 6 2 9l2 2c-2 2-5 2-7 0h-2c-2 2-5 2-7 0l2-2C4 15 5 12 8 9Z"/><path d="m10 8 2 2 2-2-2-1-2 1ZM9 13c-1 4 0 6 3 6s4-2 3-6"/></>,
};
function Icon({ name, size = 20 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
function OutLink({ href, children, className = '' }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}
const skills = [['linux', 'Linux'], ['database', 'SQL'], ['postgres', 'PostgreSQL'], ['layers', 'Infraestrutura']];

function App() {
  return <>
    <a href="#conteudo" className="skip-link">Ir para o conteúdo</a>
    <main id="conteudo" className="container">
      <PrismaHero name="Tiago Pereira" demo={demo} contacts={contacts}
        poster={`${base}assets/workspace.webp`}
        video="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4" />
      <section id="sobre" className="about section" aria-labelledby="about-title">
        <div><p className="eyebrow">Perfil profissional</p><h2 id="about-title">Sobre mim</h2></div>
        <div><p>Graduado em Análise e Desenvolvimento de Sistemas e técnico em Automação Industrial. Atuo com suporte N1/N2 em automação comercial, ambientes Linux e Windows, análise de incidentes, SQL e documentação técnica.</p><p className="muted compact">Linux · Windows · PostgreSQL · Git · Redes</p></div>
      </section>
      <section id="projetos" className="section project-section" aria-labelledby="project-title">
        <p className="eyebrow">Portfólio</p><h2 id="project-title">Projeto em destaque</h2>
        <article className="project">
          <OutLink className="project-preview" href={demo}>
            <div className="preview-header"><Icon name="terminal"/> <strong>PDV Docs</strong><span>DEMO</span></div>
            <div className="preview-content"><div className="preview-sidebar"><i/><i/><i/><i/><i/></div><div className="preview-main"><span>BASE DE CONHECIMENTO</span><strong>Conhecimento técnico.<br/>Suporte mais ágil.</strong><div className="preview-lines"><i/><i/><i/></div><span className="preview-cta">Explorar documentação <Icon name="arrow" size={16}/></span></div></div>
          </OutLink>
          <div className="project-copy"><p className="eyebrow">Documentação técnica</p><h3>PDV Docs</h3><p>Central de conhecimento criada para organizar procedimentos técnicos, facilitar a consulta de informações e agilizar a resolução de incidentes em automação comercial.</p><p className="muted compact">MkDocs · Markdown · JavaScript · Git</p><OutLink className="button primary" href={demo}>Acessar demonstração <Icon name="arrow"/></OutLink><small>Demonstração pública com conteúdo genérico, sem acesso a dados corporativos.</small></div>
        </article>
      </section>
      <section id="contato" className="section contact" aria-labelledby="contact-title"><div><p className="eyebrow">Contato</p><h2 id="contact-title">Vamos conversar?</h2><p>Conecte-se comigo para oportunidades e projetos de TI.</p></div><div className="actions contact-actions"><OutLink className="button primary" href={contacts.whatsapp}><Icon name="whatsapp"/> WhatsApp</OutLink><OutLink className="button secondary" href={contacts.linkedin}><Icon name="linkedin"/> LinkedIn</OutLink><OutLink className="button secondary" href={contacts.github}><Icon name="github"/> GitHub</OutLink></div></section>
    </main>
    <footer className="site-footer"><div><span>Tiago Pereira</span><span>Portfólio profissional de TI</span></div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
