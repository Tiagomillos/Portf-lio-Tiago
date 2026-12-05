import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Github, Linkedin, MessageCircle } from 'lucide-react';
import './style.css';
import { PrismaHero } from '@/components/ui/prisma-hero';

const base = import.meta.env.BASE_URL;
const demo = `${base}pdv-docs-demo/`;
const contacts = {
  linkedin: 'https://www.linkedin.com/in/tiagopoliveiram/',
  github: 'https://github.com/Tiagomillos',
  whatsapp: `https://wa.me/5511954602479?text=${encodeURIComponent('Olá, Tiago! Conheci seu portfólio profissional e gostaria de conversar sobre uma oportunidade.')}`,
};
function App() {
  return <>
    <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
    <main id="conteudo" className="container">
      <PrismaHero name="Tiago Pereira" demo={demo} preview={`${base}assets/pdv-docs-preview.webp`} contacts={contacts}/>
      <section id="sobre" className="detail-section" aria-labelledby="about-title">
        <div><p className="eyebrow">01 / PERFIL</p><h2 id="about-title">Sobre mim.</h2></div>
        <div className="detail-copy"><p>Graduado em Análise e Desenvolvimento de Sistemas e técnico em Automação Industrial. Atuo com suporte N1/N2 em automação comercial, análise de incidentes, SQL e documentação técnica.</p><p className="detail-note">PDV Docs é uma demonstração pública com dados ilustrativos, sem conexão com ambientes corporativos.</p></div>
      </section>
      <section id="contato" className="detail-section contact" aria-labelledby="contact-title">
        <div><p className="eyebrow">02 / CONTATO</p><h2 id="contact-title">Vamos conversar?</h2><p className="contact-desc">Conecte-se comigo para oportunidades e projetos de TI.</p></div>
        <div className="contact-links">{[[contacts.linkedin,'LinkedIn',Linkedin],[contacts.github,'GitHub',Github],[contacts.whatsapp,'WhatsApp',MessageCircle]].map(([href,label,Icon]) => <a key={label} href={href} target="_blank" rel="noopener noreferrer"><Icon size={18}/>{label}<ArrowUpRight size={16}/></a>)}</div>
      </section>
    </main>
    <footer className="container site-footer"><span>Tiago Pereira</span><span>Portfólio profissional de TI</span><a href="#inicio">Voltar ao topo ↑</a></footer>
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);
