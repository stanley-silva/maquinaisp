/* eslint-disable @next/next/no-img-element */
import React from "react";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import AnimatedElement from "@/components/ui/AnimatedElement";

export default function Section02() {
  return (
    <Section id="section02" className="relative text-white py-24 overflow-hidden grid-bg-dark md:min-h-[1480px] flex flex-col justify-center">
      
      {/* Grade e Brilho gerados diretamente via CSS com a classe grid-bg-dark */}

      <Container className="relative z-10">
        
        {/* Título Bicolor do Print 1 */}
        <AnimatedElement direction="up" className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-virtual leading-tight mt-2 text-white font-normal tracking-wide">
            Nossa proposta é simples.<br />
            <span className="text-accent font-semibold">Faça mais com menos.</span>
          </h2>
          <p className="text-white/70 text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed font-open-sans">
            Nenhum atendimento fora do horário comercial. O lead chega, esfria e fecha com o concorrente que respondeu primeiro.
          </p>
        </AnimatedElement>

        {/* Comparativo de Cenários Animado do Usuário */}
        <div className="prop-widget w-full flex justify-center mb-20" aria-label="Nossa proposta: cenário atual vs Máquina.ISP">
          <style dangerouslySetInnerHTML={{ __html: `
            .prop-widget, .prop-widget *, .prop-widget *::before, .prop-widget *::after {
              box-sizing: border-box;
            }
            .prop-widget { margin: 0; padding: 0; }
            .prop-widget .prop-palco {
              --prop-azul-real:   #006fff;
              --prop-vermelho:    #ff3d55;
              --prop-verde:       #6fe6a0;
              --prop-verde-forte: #8dffbe;
              --prop-card-bg:     rgba(14, 24, 64, 0.72);
              --prop-card-borda:  rgba(126, 160, 255, 0.20);
              --prop-linha:       rgba(80, 125, 255, 0.55);
              --prop-texto:       #eef3ff;
              position: relative;
              width: 100%;
              max-width: 900px;
              margin: 0 auto;
              overflow: visible;
              color: var(--prop-texto);
              font-family: "Inter", "Helvetica Neue", Arial, sans-serif;
              padding: 20px 24px;
            }
            .prop-widget .prop-cards {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 20px;
              width: 100%;
            }
            .prop-widget .prop-cenario {
              background: var(--prop-card-bg);
              border: 1px solid var(--prop-card-borda);
              border-radius: 18px;
              padding: 18px 22px 16px;
              backdrop-filter: blur(2px);
              box-shadow: inset 0 1px 0 rgba(255,255,255,0.06), 0 16px 32px -12px rgba(0,0,0,0.45);
              display: flex;
              flex-direction: column;
            }
            .prop-widget .prop-cenario__titulo {
              font-family: "Impact", "Arial Black", sans-serif;
              font-weight: 400;
              font-size: 20px;
              text-align: center;
              text-transform: uppercase;
              letter-spacing: 0.02em;
              margin: 0 0 14px;
            }
            .prop-widget .prop-cenario--atual   .prop-cenario__titulo { color: #ffffff; }
            .prop-widget .prop-cenario--maquina .prop-cenario__titulo { color: var(--prop-azul-real); }
            .prop-widget .prop-diagrama {
              position: relative;
              width: 100%;
              margin: 0 auto;
              container-type: inline-size;
            }
            .prop-widget .prop-cenario--atual   .prop-diagrama { aspect-ratio: 300 / 180; }
            .prop-widget .prop-cenario--maquina .prop-diagrama { aspect-ratio: 400 / 200; }
            .prop-widget .prop-diagrama { overflow: visible; }
            .prop-widget .prop-diagrama .prop-fundo {
              position: absolute; inset: 0; width: 100%; height: 100%;
              overflow: visible;
            }
            .prop-widget .prop-pessoa { fill: #c7cbdb; }
            .prop-widget .prop-cenario--maquina .prop-pessoa { fill: var(--prop-azul-real); }
            .prop-widget .prop-fios use { fill: none; stroke-linecap: round; }
            .prop-widget .prop-base use { stroke: var(--prop-linha); stroke-width: 1.2; }
            .prop-widget .prop-brilho use,
            .prop-widget .prop-pulso  use {
              stroke-dasharray: 9 191;
              stroke-dashoffset: 0;
              animation: prop-correr 3s linear infinite;
            }
            .prop-widget .prop-brilho use { stroke-width: 4; opacity: 0.55; }
            .prop-widget .prop-pulso  use { stroke-width: 1.8; }
            .prop-widget .prop-cenario--atual .prop-base   use { stroke: rgba(200, 210, 255, 0.28); }
            .prop-widget .prop-cenario--atual .prop-brilho use { stroke: rgba(200, 210, 255, 0.45); animation-duration: 6s; }
            .prop-widget .prop-cenario--atual .prop-pulso  use { stroke: #d8dbe8; animation-duration: 6s; }
            .prop-widget .prop-cenario--maquina .prop-brilho use { stroke: var(--prop-verde); filter: url(#prop-borrar-m); }
            .prop-widget .prop-cenario--maquina .prop-pulso  use { stroke: var(--prop-verde-forte); }
            .prop-widget .prop-cenario--atual .prop-brilho use:nth-child(1), .prop-widget .prop-cenario--atual .prop-pulso use:nth-child(1) { animation-delay: 0s; }
            .prop-widget .prop-cenario--atual .prop-brilho use:nth-child(2), .prop-widget .prop-cenario--atual .prop-pulso use:nth-child(2) { animation-delay: 2s; }
            .prop-widget .prop-cenario--atual .prop-brilho use:nth-child(3), .prop-widget .prop-cenario--atual .prop-pulso use:nth-child(3) { animation-delay: 4s; }
            .prop-widget .prop-cenario--maquina .prop-brilho use:nth-child(1), .prop-widget .prop-cenario--maquina .prop-pulso use:nth-child(1) { animation-delay: 0s; }
            .prop-widget .prop-cenario--maquina .prop-brilho use:nth-child(2), .prop-widget .prop-cenario--maquina .prop-pulso use:nth-child(2) { animation-delay: 0.45s; }
            .prop-widget .prop-cenario--maquina .prop-brilho use:nth-child(3), .prop-widget .prop-cenario--maquina .prop-pulso use:nth-child(3) { animation-delay: 0.90s; }
            .prop-widget .prop-cenario--maquina .prop-brilho use:nth-child(4), .prop-widget .prop-cenario--maquina .prop-pulso use:nth-child(4) { animation-delay: 1.35s; }
            .prop-widget .prop-cenario--maquina .prop-brilho use:nth-child(5), .prop-widget .prop-cenario--maquina .prop-pulso use:nth-child(5) { animation-delay: 1.80s; }
            @keyframes prop-correr { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -200; } }
            .prop-widget .prop-ponto      { animation: prop-respirar 3s ease-in-out infinite; }
            .prop-widget .prop-ponto-halo { opacity: 0.35; animation: prop-respirar 3s ease-in-out infinite; }
            @keyframes prop-respirar { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }
            .prop-widget .prop-cenario--atual .prop-ponto      { fill: #d8dbe8; }
            .prop-widget .prop-cenario--atual .prop-ponto-halo { fill: #aab2cc; filter: url(#prop-borrar-a); }
            .prop-widget .prop-cenario--maquina .prop-ponto      { fill: var(--prop-verde-forte); }
            .prop-widget .prop-cenario--maquina .prop-ponto-halo { fill: var(--prop-verde); filter: url(#prop-borrar-m); }
            .prop-widget .prop-cenario--atual .prop-dot--fail      { animation: prop-falha 6s ease-in-out infinite; }
            .prop-widget .prop-cenario--atual .prop-halo--fail     { animation: prop-falha-halo 6s ease-in-out infinite; }
            @keyframes prop-falha {
              0%, 49%  { fill: #d8dbe8; }
              55%,100% { fill: var(--prop-vermelho); }
            }
            @keyframes prop-falha-halo {
              0%, 49%  { fill: #aab2cc; opacity: 0.35; }
              55%,100% { fill: var(--prop-vermelho); opacity: 0.5; }
            }
            .prop-widget .prop-icone-vivo {
              position: absolute;
              left: 0; top: 0;
              will-change: transform, opacity;
              pointer-events: none;
              filter: drop-shadow(0 0.6cqw 1.4cqw rgba(0,0,0,0.35));
            }
            .prop-widget .prop-icone-vivo .prop-icone-shape {
              position: absolute;
              inset: 0;
              border-radius: 50%;
              background: #ffffff;
              box-shadow: 0 1px 4px rgba(0,0,0,0.15);
            }
            .prop-widget .prop-icone-vivo svg {
              position: relative;
              width: 100%; height: 100%;
              display: block;
              padding: 18%;
            }
            .prop-widget .prop-cenario--atual .prop-icone-vivo {
              width: 7.2cqw; height: 7.2cqw; margin: -3.6cqw 0 0 -3.6cqw;
            }
            .prop-widget .prop-cenario--maquina .prop-icone-vivo {
              width: 5.6cqw; height: 5.6cqw; margin: -2.8cqw 0 0 -2.8cqw;
            }
            .prop-widget .prop-icone-vivo--wa    { left: 20%;   top: 83.33%; animation: prop-viagem-A 6s ease-in-out infinite; }
            .prop-widget .prop-icone-vivo--ig    { left: 50%;   top: 94.44%; animation: prop-viagem-B 6s ease-in-out infinite; }
            .prop-widget .prop-icone-vivo--gmail { left: 80%;   top: 83.33%; animation: prop-viagem-C 6s ease-in-out infinite; }
            @keyframes prop-viagem-A {
              0%   { transform: translate(0,0);             opacity:1; }
              22%  { transform: translate(24cqw,-24.67cqw); opacity:1; }
              50%  { transform: translate(24cqw,-24.67cqw); opacity:1; }
              72%  { transform: translate(0,0);             opacity:1; }
              100% { transform: translate(0,0);             opacity:1; }
            }
            @keyframes prop-viagem-B {
              0%   { transform: translate(0,0);      opacity:1; }
              22%  { transform: translate(0,-30cqw); opacity:1; }
              50%  { transform: translate(0,-30cqw); opacity:1; }
              55%  { transform: translate(0,-30cqw); opacity:0; }
              99%  { transform: translate(0,-30cqw); opacity:0; }
              100% { transform: translate(0,0);      opacity:0; }
            }
            @keyframes prop-viagem-C {
              0%   { transform: translate(0,0);              opacity:1; }
              22%  { transform: translate(-24cqw,-24.67cqw); opacity:1; }
              50%  { transform: translate(-24cqw,-24.67cqw); opacity:1; }
              55%  { transform: translate(-24cqw,-24.67cqw); opacity:0; }
              99%  { transform: translate(-24cqw,-24.67cqw); opacity:0; }
              100% { transform: translate(0,0);              opacity:0; }
            }
            .prop-widget .prop-icone-vivo--m1 { left: 15%;   top: 57.5%; animation: prop-viagem-m1 4s ease-in-out infinite; }
            .prop-widget .prop-icone-vivo--m2 { left: 27.5%; top: 87.5%; animation: prop-viagem-m2 4s ease-in-out infinite; }
            .prop-widget .prop-icone-vivo--m3 { left: 50%;   top: 97.5%; animation: prop-viagem-m3 4s ease-in-out infinite; }
            .prop-widget .prop-icone-vivo--m4 { left: 72.5%; top: 87.5%; animation: prop-viagem-m4 4s ease-in-out infinite; }
            .prop-widget .prop-icone-vivo--m5 { left: 85%;   top: 57.5%; animation: prop-viagem-m5 4s ease-in-out infinite; }
            @keyframes prop-viagem-m1 {
              0%   { transform: translate(0,0); }
              25%  { transform: translate(19.5cqw,-10cqw); }
              35%  { transform: translate(19.5cqw,-10cqw); }
              50%  { transform: translate(0,0); }
              100% { transform: translate(0,0); }
            }
            @keyframes prop-viagem-m2 {
              0%   { transform: translate(0,0); }
              25%  { transform: translate(11.75cqw,-17.75cqw); }
              40%  { transform: translate(11.75cqw,-17.75cqw); }
              55%  { transform: translate(0,0); }
              100% { transform: translate(0,0); }
            }
            @keyframes prop-viagem-m3 {
              0%   { transform: translate(0,0); }
              25%  { transform: translate(0,-20.5cqw); }
              45%  { transform: translate(0,-20.5cqw); }
              60%  { transform: translate(0,0); }
              100% { transform: translate(0,0); }
            }
            @keyframes prop-viagem-m4 {
              0%   { transform: translate(0,0); }
              25%  { transform: translate(-11.75cqw,-17.75cqw); }
              50%  { transform: translate(-11.75cqw,-17.75cqw); }
              65%  { transform: translate(0,0); }
              100% { transform: translate(0,0); }
            }
            @keyframes prop-viagem-m5 {
              0%   { transform: translate(0,0); }
              25%  { transform: translate(-19.5cqw,-10cqw); }
              55%  { transform: translate(-19.5cqw,-10cqw); }
              70%  { transform: translate(0,0); }
              100% { transform: translate(0,0); }
            }
            .prop-widget .prop-lista {
              list-style: none;
              padding: 14px 0 0 4px;
              margin: 0;
              display: flex;
              flex-direction: column;
              gap: 6px;
            }
            .prop-widget .prop-lista li {
              font-size: 13px;
              line-height: 1.3;
              color: var(--prop-texto);
              display: flex;
              align-items: center;
              gap: 8px;
              margin: 0;
            }
            .prop-widget .prop-lista li::before {
              content: "";
              width: 6px; height: 6px;
              border-radius: 50%;
              flex-shrink: 0;
            }
            .prop-widget .prop-lista--atual   li::before { background: var(--prop-vermelho); box-shadow: 0 0 8px rgba(255,61,85,0.7); }
            .prop-widget .prop-lista--maquina li::before { background: var(--prop-verde-forte); box-shadow: 0 0 8px rgba(111,230,160,0.7); }
            @media (max-width: 640px) {
              .prop-widget .prop-cards { grid-template-columns: 1fr; }
            }
            @media (prefers-reduced-motion: reduce) {
              .prop-widget .prop-icone-vivo,
              .prop-widget .prop-brilho use,
              .prop-widget .prop-pulso use,
              .prop-widget .prop-ponto,
              .prop-widget .prop-ponto-halo,
              .prop-widget .prop-dot--fail,
              .prop-widget .prop-halo--fail { animation: none !important; }
              .prop-widget .prop-pulso use  { stroke-dasharray: none; opacity: 0.35; }
              .prop-widget .prop-brilho use { stroke-dasharray: none; opacity: 0.15; }
            }
          ` }} />
          <div className="prop-palco">
            <div className="prop-cards">

              {/* CARD 1 — CENÁRIO ATUAL */}
              <article className="prop-cenario prop-cenario--atual">
                <h3 className="prop-cenario__titulo">Cenário atual</h3>
                <div className="prop-diagrama">
                  <svg className="prop-fundo prop-fios" viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="none">
                    <defs>
                      <filter id="prop-borrar-a" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="2.5" />
                      </filter>
                      <path id="prop-a1" pathLength="100" d="M 150,50 L 60,150" />
                      <path id="prop-a2" pathLength="100" d="M 150,50 L 150,170" />
                      <path id="prop-a3" pathLength="100" d="M 150,50 L 240,150" />
                    </defs>
                    <g className="prop-base">
                      <use href="#prop-a1" /><use href="#prop-a2" /><use href="#prop-a3" />
                    </g>
                    <g className="prop-brilho">
                      <use href="#prop-a1" /><use href="#prop-a2" /><use href="#prop-a3" />
                    </g>
                    <g className="prop-pulso">
                      <use href="#prop-a1" /><use href="#prop-a2" /><use href="#prop-a3" />
                    </g>
                    <g className="prop-pessoa" transform="translate(150,32)">
                      <circle cx="0" cy="0" r="10" />
                      <path d="M-16 26 A 16 16 0 0 1 16 26 Z" />
                    </g>
                    <g>
                      <circle className="prop-ponto-halo"                 cx="60"  cy="150" r="13" />
                      <circle className="prop-ponto-halo prop-halo--fail" cx="150" cy="170" r="13" />
                      <circle className="prop-ponto-halo prop-halo--fail" cx="240" cy="150" r="13" />
                    </g>
                    <g>
                      <circle className="prop-ponto"                cx="60"  cy="150" r="9" />
                      <circle className="prop-ponto prop-dot--fail" cx="150" cy="170" r="9" />
                      <circle className="prop-ponto prop-dot--fail" cx="240" cy="150" r="9" />
                    </g>
                  </svg>

                  {/* WhatsApp */}
                  <div className="prop-icone-vivo prop-icone-vivo--wa">
                    <div className="prop-icone-shape"></div>
                    <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                  </div>

                  {/* Instagram */}
                  <div className="prop-icone-vivo prop-icone-vivo--ig">
                    <div className="prop-icone-shape"></div>
                    <svg viewBox="0 0 24 24" fill="none" stroke="url(#ig-grad-a)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="ig-grad-a" x1="0%" y1="100%" x2="100%" y2="0%">
                          <stop offset="0%"   stopColor="#f9ce34" />
                          <stop offset="50%"  stopColor="#ee2a7b" />
                          <stop offset="100%" stopColor="#6228d7" />
                        </linearGradient>
                      </defs>
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="url(#ig-grad-a)" stroke="none" />
                    </svg>
                  </div>

                  {/* Gmail */}
                  <div className="prop-icone-vivo prop-icone-vivo--gmail">
                    <div className="prop-icone-shape"></div>
                    <svg viewBox="0 0 24 24" fill="none" stroke="#ea4335" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <polyline points="2,4 12,13 22,4" />
                    </svg>
                  </div>
                </div>

                <ul className="prop-lista prop-lista--atual">
                  <li>Time operacional cheio</li>
                  <li>Custo de equipe alto</li>
                  <li>Tempo de resposta alto</li>
                </ul>
              </article>

              {/* CARD 2 — COM MÁQUINA.ISP */}
              <article className="prop-cenario prop-cenario--maquina">
                <h3 className="prop-cenario__titulo">Com Máquina.ISP</h3>
                <div className="prop-diagrama">
                  <svg className="prop-fundo prop-fios" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="none">
                    <defs>
                      <filter id="prop-borrar-m" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="2.5" />
                      </filter>
                      <linearGradient id="ig-grad-b" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%"   stopColor="#f9ce34" />
                        <stop offset="50%"  stopColor="#ee2a7b" />
                        <stop offset="100%" stopColor="#6228d7" />
                      </linearGradient>
                      <path id="prop-m1" pathLength="100" d="M 200,55 L 60,115" />
                      <path id="prop-m2" pathLength="100" d="M 200,55 L 110,175" />
                      <path id="prop-m3" pathLength="100" d="M 200,55 L 200,195" />
                      <path id="prop-m4" pathLength="100" d="M 200,55 L 290,175" />
                      <path id="prop-m5" pathLength="100" d="M 200,55 L 340,115" />
                    </defs>
                    <g className="prop-base">
                      <use href="#prop-m1" /><use href="#prop-m2" /><use href="#prop-m3" /><use href="#prop-m4" /><use href="#prop-m5" />
                    </g>
                    <g className="prop-brilho">
                      <use href="#prop-m1" /><use href="#prop-m2" /><use href="#prop-m3" /><use href="#prop-m4" /><use href="#prop-m5" />
                    </g>
                    <g className="prop-pulso">
                      <use href="#prop-m1" /><use href="#prop-m2" /><use href="#prop-m3" /><use href="#prop-m4" /><use href="#prop-m5" />
                    </g>
                    <g className="prop-pessoa" transform="translate(200,38)">
                      <circle cx="0" cy="0" r="11" />
                      <path d="M-18 28 A 18 18 0 0 1 18 28 Z" />
                    </g>
                    <g>
                      <circle className="prop-ponto-halo" cx="60"  cy="115" r="13" />
                      <circle className="prop-ponto-halo" cx="110" cy="175" r="13" />
                      <circle className="prop-ponto-halo" cx="200" cy="195" r="13" />
                      <circle className="prop-ponto-halo" cx="290" cy="175" r="13" />
                      <circle className="prop-ponto-halo" cx="340" cy="115" r="13" />
                    </g>
                    <g>
                      <circle className="prop-ponto" cx="60"  cy="115" r="9" />
                      <circle className="prop-ponto" cx="110" cy="175" r="9" />
                      <circle className="prop-ponto" cx="200" cy="195" r="9" />
                      <circle className="prop-ponto" cx="290" cy="175" r="9" />
                      <circle className="prop-ponto" cx="340" cy="115" r="9" />
                    </g>
                  </svg>

                  {/* m1 — Gmail */}
                  <div className="prop-icone-vivo prop-icone-vivo--m1">
                    <div className="prop-icone-shape"></div>
                    <svg viewBox="0 0 24 24" fill="none" stroke="#ea4335" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <polyline points="2,4 12,13 22,4" />
                    </svg>
                  </div>

                  {/* m2 — WhatsApp */}
                  <div className="prop-icone-vivo prop-icone-vivo--m2">
                    <div className="prop-icone-shape"></div>
                    <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                  </div>

                  {/* m3 — Instagram */}
                  <div className="prop-icone-vivo prop-icone-vivo--m3">
                    <div className="prop-icone-shape"></div>
                    <svg viewBox="0 0 24 24" fill="none" stroke="url(#ig-grad-b)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="url(#ig-grad-b)" stroke="none" />
                    </svg>
                  </div>

                  {/* m4 — Gmail */}
                  <div className="prop-icone-vivo prop-icone-vivo--m4">
                    <div className="prop-icone-shape"></div>
                    <svg viewBox="0 0 24 24" fill="none" stroke="#ea4335" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <polyline points="2,4 12,13 22,4" />
                    </svg>
                  </div>

                  {/* m5 — WhatsApp */}
                  <div className="prop-icone-vivo prop-icone-vivo--m5">
                    <div className="prop-icone-shape"></div>
                    <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                  </div>
                </div>

                <ul className="prop-lista prop-lista--maquina">
                  <li>Time otimizado</li>
                  <li>Resposta em tempo real</li>
                  <li>Capacidade dobrada</li>
                </ul>
              </article>

            </div>
          </div>
        </div>

        {/* Bloco de Integrações (Totalmente Integrado com Seus Sistemas) do Print 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto pt-12">
          
          {/* Lado Esquerdo - Widget Animado de Integrações */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center relative min-h-[350px] overflow-visible py-8">
            <style dangerouslySetInnerHTML={{ __html: `
              /* Reset limitado ao widget — não vaza para o resto da página */
              .int-widget, .int-widget *, .int-widget *::before, .int-widget *::after {
                box-sizing: border-box;
              }
              .int-widget { margin: 0; padding: 0; }

              /* ---------------------------------------------------------------
                 PALCO — proporção 380 x 630 (retrato)
              --------------------------------------------------------------- */
              .int-widget .int-palco {
                --int-linha:       rgba(80, 125, 255, 0.55);
                --int-card-bg:     rgba(14, 24, 64, 0.72);
                --int-card-borda:  rgba(126, 160, 255, 0.20);
                --int-verde:       #6fe6a0;
                --int-verde-forte: #8dffbe;
                --int-texto:       #eef3ff;

                position: relative;
                width: 100%;
                max-width: 380px;
                margin: 0 auto;
                aspect-ratio: 380 / 630;
                container-type: inline-size;   /* habilita as unidades cqw */
                overflow: visible;
                background: transparent;
                font-family: "Inter", "Helvetica Neue", Arial, sans-serif;
              }

              /* ---------------------------------------------------------------
                 LINHAS + PULSOS
              --------------------------------------------------------------- */
              .int-widget .int-fios { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
              .int-widget .int-fios use { fill: none; stroke-linecap: round; }

              .int-widget .int-base use { stroke: var(--int-linha); stroke-width: 1.2; }

              .int-widget .int-brilho use,
              .int-widget .int-pulso  use {
                stroke-dasharray: 9 191;    /* 9 aceso / 191 apagado (pathLength = 100) */
                stroke-dashoffset: 0;
                animation: int-correr 3s linear infinite;
              }
              .int-widget .int-brilho use { stroke: var(--int-verde); stroke-width: 4; opacity: 0.55; filter: url(#int-borrar); }
              .int-widget .int-pulso  use { stroke: var(--int-verde-forte); stroke-width: 1.8; }

              @keyframes int-correr { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -200; } }

              .int-widget .int-brilho use:nth-child(1), .int-widget .int-pulso use:nth-child(1) { animation-delay: 0s;    }
              .int-widget .int-brilho use:nth-child(2), .int-widget .int-pulso use:nth-child(2) { animation-delay: 0.45s; }
              .int-widget .int-brilho use:nth-child(3), .int-widget .int-pulso use:nth-child(3) { animation-delay: 0.90s; }
              .int-widget .int-brilho use:nth-child(4), .int-widget .int-pulso use:nth-child(4) { animation-delay: 1.35s; }
              .int-widget .int-brilho use:nth-child(5), .int-widget .int-pulso use:nth-child(5) { animation-delay: 1.80s; }
              .int-widget .int-brilho use:nth-child(6), .int-widget .int-pulso use:nth-child(6) { animation-delay: 2.25s; }
              .int-widget .int-brilho use:nth-child(7), .int-widget .int-pulso use:nth-child(7) { animation-delay: 2.60s; }

              .int-widget .int-ponto      { fill: var(--int-verde-forte); animation: int-respirar 3s ease-in-out infinite; }
              .int-widget .int-ponto-halo { fill: var(--int-verde); opacity: 0.35; filter: url(#int-borrar); animation: int-respirar 3s ease-in-out infinite; }
              @keyframes int-respirar { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }

              /* ---------------------------------------------------------------
                 CARDS
              --------------------------------------------------------------- */
              .int-widget .int-card {
                position: absolute;
                transform: translate(-50%, -50%);
                width: 18cqw; height: 17cqw;
                border-radius: 4cqw;
                background: var(--int-card-bg);
                border: 1px solid var(--int-card-borda);
                box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06),
                            0 2cqw 5cqw rgba(0, 0, 0, 0.35);
                display: flex; align-items: center; justify-content: center;
                backdrop-filter: blur(2px);
              }
              .int-widget .int-card .int-rotulo {
                color: var(--int-texto);
                font-size: 3.5cqw; font-weight: 700;
                letter-spacing: 0.005em; line-height: 1.08;
                text-align: center; white-space: pre-line;
                margin: 0;
              }
              .int-widget .int-card img { display: block; object-fit: contain; margin: 0; padding: 0; }

              .int-widget .int-logo-larga    { width: 13cqw; height: auto; max-height: 8cqw; }
              .int-widget .int-logo-planilha { height: 12cqw; width: auto; }
              .int-widget .int-logo-whats    { width: 11cqw; height: auto; }

              /* posições (centro de cada card, em % do palco) */
              .int-widget .int-c-erp      { left: 25%; top: 17%; }
              .int-widget .int-c-planilha { left: 50%; top: 17%; }
              .int-widget .int-c-whats    { left: 75%; top: 17%; }
              .int-widget .int-c-ixc      { left: 14%; top: 85%; }
              .int-widget .int-c-hubsoft  { left: 38%; top: 85%; }
              .int-widget .int-c-crm      { left: 62%; top: 85%; }
              .int-widget .int-c-pipe     { left: 86%; top: 85%; }

              /* ---------------------------------------------------------------
                 NÚCLEO
              --------------------------------------------------------------- */
              .int-widget .int-nucleo {
                position: absolute;
                left: 50%; top: 50%;
                transform: translate(-50%, -50%);
                width: 40cqw; aspect-ratio: 1;
                display: flex; align-items: center; justify-content: center;
              }
              .int-widget .int-anel {
                position: absolute; inset: 0; border-radius: 50%;
                border: 0.5cqw solid var(--int-verde);
                animation: int-acender 3s ease-in-out infinite;
              }
              @keyframes int-acender {
                0%, 100% { opacity: 0.55; box-shadow: 0 0 2cqw rgba(111, 230, 160, 0.25); }
                50%      { opacity: 1;    box-shadow: 0 0 6cqw rgba(111, 230, 160, 0.65),
                                              inset 0 0 4cqw rgba(111, 230, 160, 0.35); }
              }
              .int-widget .int-onda {
                position: absolute; inset: 0; border-radius: 50%;
                border: 0.4cqw solid var(--int-verde);
                opacity: 0;
                animation: int-expandir 3s ease-out infinite;
              }
              .int-widget .int-onda:nth-of-type(2) { animation-delay: 1s; }
              .int-widget .int-onda:nth-of-type(3) { animation-delay: 2s; }
              @keyframes int-expandir {
                0%   { transform: scale(0.72); opacity: 0; }
                18%  { opacity: 0.85; }
                100% { transform: scale(1.35); opacity: 0; }
              }
              .int-widget .int-tracejado {
                position: absolute; width: 87%; height: 87%; border-radius: 50%;
                border: 1px dashed rgba(150, 185, 255, 0.30);
              }
              .int-widget .int-disco {
                position: absolute; width: 72%; height: 72%; border-radius: 50%;
                background: radial-gradient(circle at 50% 35%, #1b2a63, #0b1236 70%);
                box-shadow: 0 0 5cqw rgba(40, 80, 200, 0.45),
                            inset 0 1px 0 rgba(255, 255, 255, 0.08);
              }
              .int-widget .int-marca {
                position: relative;
                width: 22cqw; height: 22cqw; border-radius: 5cqw;
                background: linear-gradient(160deg, #16225a, #0a1132);
                border: 1px solid rgba(140, 175, 255, 0.20);
                display: flex; align-items: center; justify-content: center;
                box-shadow: 0 1.5cqw 4cqw rgba(0, 0, 0, 0.45);
              }

              /* Acessibilidade */
              @media (prefers-reduced-motion: reduce) {
                .int-widget .int-brilho use,
                .int-widget .int-pulso use,
                .int-widget .int-onda,
                .int-widget .int-anel,
                .int-widget .int-ponto,
                .int-widget .int-ponto-halo { animation: none; }
                .int-widget .int-pulso use { stroke-dasharray: none; opacity: 0.35; }
                .int-widget .int-brilho use { opacity: 0.15; stroke-dasharray: none; }
              }
            ` }} />

            <div className="int-widget w-full max-w-[380px]" aria-label="Integrações e fluxo de dados">
              <div className="int-palco">

                {/* LINHAS E PULSOS */}
                <svg className="int-fios" viewBox="0 0 380 630" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <defs>
                    <filter id="int-borrar" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="2.5" />
                    </filter>
                    {/* Linhas de cima (3 cards) descendo até o núcleo */}
                    <path id="int-l1" pathLength="100" d="M 95,139 C 95,210 130,250 175,290" />
                    <path id="int-l2" pathLength="100" d="M 190,139 C 190,190 190,240 190,290" />
                    <path id="int-l3" pathLength="100" d="M 285,139 C 285,210 250,250 205,290" />
                    {/* Linhas de baixo (4 cards) subindo até o núcleo */}
                    <path id="int-l4" pathLength="100" d="M 53,496 C 53,425 100,375 175,340" />
                    <path id="int-l5" pathLength="100" d="M 144,496 C 144,440 170,390 183,340" />
                    <path id="int-l6" pathLength="100" d="M 236,496 C 236,440 210,390 197,340" />
                    <path id="int-l7" pathLength="100" d="M 327,496 C 327,425 280,375 205,340" />
                  </defs>

                  <g className="int-base">
                    <use href="#int-l1" /><use href="#int-l2" /><use href="#int-l3" />
                    <use href="#int-l4" /><use href="#int-l5" /><use href="#int-l6" /><use href="#int-l7" />
                  </g>
                  <g className="int-brilho">
                    <use href="#int-l1" /><use href="#int-l2" /><use href="#int-l3" />
                    <use href="#int-l4" /><use href="#int-l5" /><use href="#int-l6" /><use href="#int-l7" />
                  </g>
                  <g className="int-pulso">
                    <use href="#int-l1" /><use href="#int-l2" /><use href="#int-l3" />
                    <use href="#int-l4" /><use href="#int-l5" /><use href="#int-l6" /><use href="#int-l7" />
                  </g>
                  {/* Pontos de conexão nos cards */}
                  <g className="int-ponto-halo">
                    <circle cx="95" cy="139" r="6" /><circle cx="190" cy="139" r="6" /><circle cx="285" cy="139" r="6" />
                    <circle cx="53" cy="496" r="6" /><circle cx="144" cy="496" r="6" /><circle cx="236" cy="496" r="6" /><circle cx="327" cy="496" r="6" />
                  </g>
                  <g className="int-ponto">
                    <circle cx="95" cy="139" r="3" /><circle cx="190" cy="139" r="3" /><circle cx="285" cy="139" r="3" />
                    <circle cx="53" cy="496" r="3" /><circle cx="144" cy="496" r="3" /><circle cx="236" cy="496" r="3" /><circle cx="327" cy="496" r="3" />
                  </g>
                </svg>

                {/* ORIGENS (topo) */}
                <div className="int-card int-c-erp"><span className="int-rotulo">SEU{"\n"}ERP</span></div>
                
                
                <div className="int-card int-c-planilha"><img className="int-logo-planilha" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAANwAAAEUCAYAAABAlljsAAAW00lEQVR42u2de3BcV33Hv+fcuw9ZK63ekiXZsWTJVixL1toJMSaGmtCUlFIYUxcaYKATmoR0Ap3QgdLSlhloJmlKKY+UUhJKCQPOAzKQ4CQmwZQ4dhLqV+I8nBRIJDmxLDu7kmOttHvPOf1j7yrCkfWId+/u3f1+ZjSa1Wuvzr2f+/v9zjn3HIFFYowRACwASghhZny9GsByAK0AlgIQIMS9PMbHx+Wtt956/3XXXffytm3brDvvvFOVY0OIRcpmCSHUjNcbAPwhgLcA6AXQBCDI64ucSSqVQiwWOzw+Pv7O4eHho9mbNoU7e1QTQghtjKkA8GcAPgpg82w/7n4QAq01pJQ4deqU7urqsuPx+HNbtmx5x86dO4fKUTqxANmmo5ox5v0A/gHAmhk/4rh/R76RqElKPJc0BkIIjI+PY/Xq1c6xY8fsSCTyXF9f36V79+59sdykk/M0li2EUMaYNmPMXQC2u7KpGY1ku40mKBuZ73oC4Lz66qurnnjiiYc2b97c4V5HVtkL58rmGGPeDuBxAO9zG0e7DWTxEiJvAFsI4Zw+fXrlvn37Htq0adNK97qyy1a4GbL9KYD7kel5dFzJJK8Zcq7SAVATExMdBw8efOjiiy9e5V5fdtkJN0O2DwO43W0EXS53IOIZlivdefv373/woosuOr8cpJOzdJA4xpgtAL7jimYY1UiepVv25JNP7rzwwgt7S106OUM2CUAbY5a5kU3MV+cRkkPp2g8fPvyzjRs39pWydDNlEu7MkW8DaHQLWcpGPJMumUwuPXTo0IObNm0aKFXp5IxUUrl12zvKpYAlRSld04EDB3ZedNFFG0rxOpTuLBJtjKkC8EXWbKQIpGt88sknH9iwYcObSk06CcByU8k/R2bysaZwpAhquvqnn376gfXr128sJekkAOXOALjajW6cLUKKQTqdTCZrnnnmmQd6e3s3lYp00o1uGwGcz3SSFFswSCaT1b/+9a/vW7Vq1cWudAG//1MA8C73s+Z5JsUW6SYnJ6sHBwd3dHd3vxVA2s+RLivcW894TUgxXaN6cnKyamhoaMfq1au3+Dm9lMaYZgA97mvWb6SYpat84YUX7l21atUlfpVOAugEUEvhiB+km5qaWvLiiy/e09XVdakfpZMAIq5ofEqb+EW6iqGhoR93dnZeBp91pEhwRgnxp3Th4eHhu7u6uv4IPupIkWDPJPGpdKlUKjQ4OPijlStXvscv6SV7JYnfpbOHhobu6uzs3OqH9JLCEb9LZ1KplDU8PHxHV1fXNje9DFA4QvIrnRwcHNze2dn5gWKu6SgcKSXpMDQ09P2urq4PCSGKMr2kcKSUpEM6nTaDg4O3dXR0fKQY00sKR0pNOpFKpfTw8PB3urq6rhBCFJV0FI6UGiIr3eDg4C3nnXfelcUkHYUjpSydOnr06Dfb29uvRpF0pFA4UsrSyXQ6rY4dO/aN1tbWa1AEg+MUjpSFdKOjoze3t7df6/Ze2hSOkDxLNzIy8tXW1ta/KqR0FI6Um3Rfbm5u/lShpKNwpKykcxxHnThx4l9aWlo+I6XMSicoHCH5k84ZHR29obm5+bOudJZX0lE4Uo7SWY7jOMePH7++qanpc15KR+FI2UqnlHJGR0e/0NTU9I9eSUfhCKUbHf18c3PzF1zpZD6lo3CE0inljIyMfK6pqel6y7JUPqWjcITSAbbW2jl+/PhnGxsbb8yndBSOkAxZ6T7d1NT0pXxJR+EIOUO6kZGR6xobG7+SD+koHCGzSDc6OvqJhoaGm3MtHYUjZBbplFLOiRMnrmloaPhGLqWjcITMId3o6OjVdXV138yVdBSOkLnTy/TJkyevrKmp+ZaUUrnCCQpHSH4IaK2deDz+sdra2v+yLEufi3QUjpAFRrp4PP7RaDT63XORjsIRsohIl0gkPhyNRr9njDGucJLCEZLfSPfB+vr672ecg1lMpKNwhCwy0hlj0vF4/AP19fXbjTFyMS5ROELeuHTbamtr7zDGWG6kkxSOkPxJ54yNjW2tq6u70xhjL0Q6CkfIOdR0xhgnkUi8t66u7oc7duwIIrPBqaRwhORPunQ8Hn/35ZdffveuXbvCc0lH4QjJQXoJwEkkEpdt3br1x3fccUfF2aSjcITkKNIBSMfj8Uuvuuqqe2666abK2aSjcITkONLF4/FLrr/++ntvvPHGqjOlo3CE5D7SOfF4/PduuOGGn1577bXVM6WjcITkGOFKl0gkNt922233XXnllVFXOovCEc9xp0SV7v/nRjp3yGDT9u3b79+2bVsUgLJ5+olXaK0hpYSUElrrskkvT58+vXHnzp339fT0vI/CkfymV0LAGIPKykrs2LEDB/bvn57tW+qRLiud1jrd0NDw5q7u7o9TOOKJdJZl4YILLkBbWxsOHTyIUChULlEOSinZ1tame9euFRSOeHnhoWXpUhx7+WUMDg4iGAxCaw0hRMn/3xMTE3JiYgIUjniGZVkwxqCvvx/jp07h1Pg4bNsu+dRSCDFdu7KXknhf1Ng21sdi0wKWExSOeH63N8agqroaff39SKfTJZ9SUjhSFNK1t7ejs7MTqVQKUkoKR0i+pVvT24v6+vqyiXQUjhT2ApQSA7EYAoFAWfRYUjhS8ChXWVmJdQMDUEoxwhHihXQtLS3o7u4u+XqOwpGikW51Tw+ampqQSqVKNrWkcKSoxBuIxVBRUVGy6SWFI0UV5cLhMNYNDJTsgDiFI0UnXWNjI3p6ekpyqIDCkaKUrqu7G0uXLkW6xOo5CkeKlnUDA6iMRKCUKhnpKBwp2igXDAYRi8UA9zWFIyTP0tXW1WHNmjUlU89ROFL00nV0dGDZsmUlMT5H4YgvpFvb349oNArHcXwtHYUjviBg24iVwEOrRbHEQjlMWiXnhjEGkepqnL9mDQ7s349QKPSGoiWFQ2atC0IWwooVKyCFwLPPPrtogZRSBY+OBRPOGAMhBEaOj+L6f/4SjHHXKuQ1ReaKUgDSjoOG2mo01NUh7czfeykAKG2wYvkyVFVFCro8X8GFSyQS+No3boHRmcFNCkfmUkcIwDgKbe2t2Pqud8KyrXkfXBUCSDsazU2NiFZXQbnXXlmmlJZlob6uFqYMnvYl53iTdj9LIRAfG8ee/92PS7dsRiqVnlc4ITRruGykU0pl1p1nhCMLqcUAhINBPH3keTQ11CPW34tkcnLOB1eLpWeTwwLEl2hjEAoGsefxfRg6+nJm6XQfDBdQOOLfik4IaK3x818+gomJJGwfjNFROOLfms4YBAI24okx/GL33kxKWeT9AL7ZW8CyrIK2pdZm3u7kzPrx7Pjx1jqgsnIJnv/NC2g6+ATetGEAyeRU0Z4HXwgnhEBibAzKKdyMlHBFGBXh8FlTFiEEkskkkslJSuB1mmZJVFdV4bF9B9HYUI8Vy9sxOZkqSulsP8iWTqdxxUc+hGXtbZ4/jKiNgW1Z+J/de7D7kUexZEnF6yKdlBITE0ls2nghtrxtMxylIDnE4UFKCUgpkEiM4bvfvx1KKex6eC+2vvsyRJZUwCnCB1d9IVwqlcK1H/8LrO1dU7iGuunLePDBXYhEKmcRTmAymcRbN78Fn/ubv6YJHnPyZBzf234nLMvCqVdPY9fDe/DuP7ikKMd1fZNSjo2Nw3EUlFawpHdzLx2tYEsLE8nk3AW5EEgmJ+E4avp3SL6zDw0pJOKJhFtna4RCQbwwOIRH9x3AxRsvxOTkVFGJ56tOE9u2IJTHk50VYFvWglYDllLAtq3p3yF5Fk5nNjqceT0YYxAKh7H/0GE0Nzagu7MDyamp4qk3edpIqSHcuvoXux/FyXgCwYANYzSFIyQ/nSkGlpUpAx765SNQShfNfgUUjpSsdMFgEEdfOoY9j+9DMBgoilkoFI6UtHThcAiHDj+Dp599HqFQELrA0+MpHCl162DbFh55bB/iiXFPe7gpHCk/35Dp1Z6YTKKpuQVLCrwzD4UjZYFWGo2NDehd21vQpdMpHCkLhACmpqYQralFZ+fKgi0qS+FIGUmXWVS2d20v6hsaCrJ8OoUjZSedlBKxWCzzlLjHK3hROFJ2KKWwZMkSrFu3zvN6jsKRsk0tm1tasGrVKkxNeTfBmcKRspZu1erVaGlp8ayeo3CkrKUTQmDdwAAq3PG5fEtH4UhZk5n+FcZALAZjTN7nW1I4wtTSGDQ0NOD888/Pe2pJ4Qilc6Vb2dWF1ra2vA6KUzhC8Nrecf39/aiqqspbPeebJRaU1lBKeT7xVCkFgcy6lAupB7LHyDW78o/WerrNc1XPBYNBDMRi2LtnT17qOV8IZ4xBtKoKlmV5vnlj9v0qKkKZddnOfpAIh0IFOcZyJdvONTXRnKaWtbW1WNPbiycOHUIwGMypeLYfZLNtGw889HP8dnAws8uOh4/LZ9/vqWeOIHCWxjfGIBAM4pkjz+OeHfd7fozlSnaPwePHT8y7R9xipVuxYgUS8TgGBwdzKp0vhAuFQvjs338BjnIgIGA8fGo3+37hUBiRSOWs6YtSGpFIJe756X2444d3e36MZVt3ue0spURVJDItS66kW9vXh/HxcYyPj8O27Zz8bd+klFVVkYKuL5itF+a7MVRUVNCEQtT4eajtbdvGQCyGR3bvLp8IN/OC98ONoZBPE5McRk83ylVXV6Ovvx/79+3LSWrJQoOQeaRrb29HR2dnTsbnKBwhC5Cut7cXdfX15zwThcIRshBR3IdWg8HgOZU3tp/+6UJ2miw0dxfcpqoQZwf5nHOcjXKVlZVYt24dfvWrXyEQeGMLy/pGOGNMZraHADztcXffT4j5ZSrYMZZtvrfwc5Mr6VqWLkVXdzeeO3IEoVBo0dL5RriAbUNIkbmQvQwi7vsppedNJTKzTKT3x1ju8c0AjuN4Vs/19PRgLJHA6OjooiNd0QuX2V10Arff9m2sj2XWoPBy6pSjFGzLwpe/+u/4t6//B+rqal93cm3bwiuvJPCXV1+BT1/3yenfIfklO6NnaPgo3rPtg5iamoJlWXl9pi0bSQcGBvDwww8jnUpBLuI9fTPw3da6FO1trQU7hpqa6JwRTmuNaDRa0GMs28xSSE9rZ2MMwhUViMViePTRRyFKKcJlSaVS0NoULMItJGVxHAdaG0Y4jyPclMcbLk4/tNrYiNU9PXj6qacWXM/5RrjMeoICxmQ+e5bSuu+3kDto9hilx8dYzr0mCz03+ZKuu7sbY4kEXnrppQXNROE4HCHnWM/1r1uHSCSyoIdWKRwh51jPBYNBxGKx6dcUjpA8p5a1dXXo7e2dd+oXhSMkR9Kt6OjAsuXL55zkTOEIyaF0fX19iEajcBxnVukoHCE5xLZtDKxfPz0Af6Z0FI6QHEe5aHU11vb1zVrPUThC8iDdsmXL0NHR8bqdeSgcIXmSbs0sD61SOELyhGVZv/PQqpSSwhGSzyhXWVmJfnenVcBnT3wT4kfp2tvbEQ6HMTk5SeEIybd0ANDQ0JBJK9kkhOQfYwxrOEK8jnQUjhAPoXCEUDhCKBwhhMIRQuEIIRSOkMLiq70FZn54/76LP07i3TVB4XJ9oLYNIQRs29tDDrjvZ1nzJwNSZlYADticMecF2QWBAwGbwuUSIQTiiQQSY2Nw0g6kh6saK6UQDAQwMTEx52pMQghMTCQxNjaOVDrt6erQZRvhtIZlWTh5Mg74JMoVvXBaa4RCIXzsmk8iGAhAe92wJhO5Tk+cRnV11axLnjuOQnV1FX5w+134yb33ZfYg4MLL3tyMIaCUQjqdhpSy6NNL30S4RGIMWhsUYr9DYzIppZRy7giXTOLUq6fBPRk9vR9CuCUHI1yOa7hCn9r5bp6WlEwlC3V2mFKWX4OabDgk5CxwHI4QCkdIaeKr/eH8kNIK9piw5CgF4bKrHhWqNpNi/o3/jDFQWnNEoBCpmpQULpeEw+G8b5g+V9RKp9NzbkVkjEHAthFYwC6YJJfnBtDaeL7tcMkKJ6XExMQEvvOfN2PD+gE4juPp3UxpjYBt41+/ejO+8vVvoq6u9nWD37Zt4ZVXErjmqivwmU99EmnHgSVZHnuRRkopMTR0FO99/4cwNTVVsJtySUU4Ywza21rR3tZasGOoranJzCA5C1pr1NREC3qM5ZxO+qV29k1KmUqloLWBUmpBE4lzhaM0bNuadUrX637WcaCNgeMo2BYjXL7ROhPhpqZSvjlmX/VSSilgjPA0pZTGLKjDZPoY3eOUTCm9UA5SCl/1DPOqIITCEULhCCEUjhAKRwihcIRQOEIoHCGEwhFC4QghFI4QCkcIhSOEUDhCKBwhhMIRQuEIIRSOEApHCIUjhFA4QnyKf5Y61xpKKc+XPFdKQQAL2nnVGDN9jFzuPP9orafbnMLlEGMMqqsisCzL8w0Ps+9XEQrNvfebMQiFQgU5xnIl287RaJTC5VI227ax88FdeHFwGEorz5c6ty0LTz175Kz7BhhjEAgG8eyR53DvfQ/AUYpLnXt0bUghMXJ8FFprX6xP6QvhgsEg/vbzX4RW2aXGvVw7PnMSg8EgIpHKWdMXpTQikUrcu+MB/PDuewpwjOVK5twIKVC5ZAmEEEW/kYpvarhIZeWMzeq9vJMZt14wc57M7I0hHA4V4BjLNsZls/k5932gcG+wQPZDNFaKkY2cHRYahFA4QigcIaQUajjhbgfFDelJPq8vCueilMrMGhCCnekk5xTTbJSCCyeEQDgchtYaksKRfNRNUkIpVRSbZNqFbAQAOG/5Mjz2y5/xqiB5j3LNzU0AUNCpdwWPcIFAAOctX8YrgpQFRVHD+WWWAPF/aknhiqQhCPHkWmcTEELhCKFwhBAKRwiFI4RQOEIoHCEUjhBC4QihcIQQCkcIhSOEwhFCKBwhFI4QQuEIoXCEEApHCIUjhMIRQigcIRSOEELhCKFwhFA4QgiFI4TCEUIoHCEUjhBC4QihcIRQOEIIhSOEwhFCKBwhFI4QCkcIoXCEUDhCCIUjhMIRQigcIRSOEApHCMmBcIrNQIgnJCkcIflHuJ/HJIBRAFPuFw3bhpC8CfdbCeBFACfZJoTkBeMKNwng/6QQ4hSAw+43NduHkJwLBwC/yUY4ANh9xjcJIblBu149JoRIZ4X7ifsNi+1DSE6Rbkr5IwAQxhgphNDGmD0ANlI8QnIa3QSAYQCrAUxKvDb4/TW81ptCCMmdcN8SQiQBWMIYk5UsAOCQa6IBZ6EQcq6yAUACQA+AEwAghRDG/ZwC8HeukeytJOTchZMA/kkIMZp1bTqFNMZYQghljLkLwPsAOABsthshi0Yh0w/yOIC3uBmjPlM44Ua3OgD7ACyf8YuEkMWlkqcBXCCEeC7bMYmZdZqbWgohxAkAHwCQdr/P9JKQhWHwWv/HR13ZrKxsvyOcK51yf2AvgMtn5KGUjpD5I5txM8JPCCF+ZIyxhRC/83DArMMA7g86xpg/BrAdQAVrOkLmrdkMgCuFELdkHTrzB2ft+ndls4UQPwHw+8jMA7PdP8xoR8hrUc1xZTsO4D1zyXZW4c6Q7hFkZqD8wP3D2WfoFDj3kpSvaMp1wQawA8CbhRD3zCXbnMLNkM4SQowKIS4H8CfIDI5b7odwDVczCkZCSrEzRLnXetYbC8BzbufIu4QQv3FdceZ0akHv5g4ZuHMug8j0Yl4N4E14/bABxSOlgjiLI/sA3Argv4UQEzP9WMgfXLjm7uD4jNe9AC4B8HYAMQBLkZkiRkgpdYiMAHgCwC4APxNCHDibEzkVbka0swAod+wu+/VqAB0AWgDUAAiDk6GJf5lCZh7kCIDfCiHiZ3hgn+nAQvh/DoKaC5r646wAAAAASUVORK5CYII=" alt="Planilhas" /></div>
                
                
                <div className="int-card int-c-whats"><img className="int-logo-whats" src="data:image/png;base64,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" alt="WhatsApp" /></div>

                {/* NÚCLEO (Marca central da Máquina.ISP com SVG/Letra "M" estilizada) */}
                <div className="int-nucleo">
                  <div className="int-onda"></div>
                  <div className="int-onda"></div>
                  <div className="int-onda"></div>
                  <div className="int-anel"></div>
                  <div className="int-tracejado"></div>
                  <div className="int-disco"></div>
                  <div className="int-marca"><img src="data:image/png;base64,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" alt="Marca" /></div>
                </div>

                {/* DESTINOS (base) */}
                <div className="int-card int-c-ixc"><img className="int-logo-larga" src="data:image/png;base64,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" alt="IXC Soft" /></div>
                <div className="int-card int-c-hubsoft"><img className="int-logo-larga" src="data:image/png;base64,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" alt="Hubsoft" /></div>
                <div className="int-card int-c-crm"><span className="int-rotulo">SEU{"\n"}CRM</span></div>
                <div className="int-card int-c-pipe"><img className="int-logo-larga" src="data:image/png;base64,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" alt="Marca" /></div>

              </div>
            </div>
          </div>

          {/* Lado Direito - Textos e Botão */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-virtual leading-[1.1] font-normal tracking-wide text-white">
              Totalmente<br />
              <span className="text-primary">integrado</span> com<br />
              seus sistemas
            </h2>
            <p className="text-sm sm:text-base text-white/70 font-light leading-relaxed font-open-sans">
              O Máquina.ISP atua diretamente nos sistemas já existentes da sua operação, sem a necessidade de trocas ou adaptações.
            </p>
            <div className="pt-2">
              <Button variant="primary" size="md" className="w-full sm:w-auto shadow-md shadow-primary/20">
                Teste a compatibilidade com os seus sistemas
              </Button>
            </div>
          </div>

        </div>

      </Container>
    </Section>
  );
}
