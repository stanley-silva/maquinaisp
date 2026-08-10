/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState } from "react";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import AnimatedElement from "@/components/ui/AnimatedElement";

interface Agent {
  name: string;
  role: string;
  image: string;
  features: string[];
}

const agents: Agent[] = [
  {
    name: "NOAH",
    role: "Agente de Retenção",
    image: "/images/15.webp",
    features: [
      "Recebe solicitação de cancelamento",
      "Conduz retenção estruturada",
      "Identifica causa raiz e contraoferta",
      "Registra desfecho automatizado",
    ],
  },
  {
    name: "GABI",
    role: "Agente de Suporte",
    image: "/images/m3iPEsXRvRsGLCTHJlOvLd9x.webp",
    features: [
      "Triagem e resolução de primeiro nível",
      "Automatiza pesquisas de NPS",
      "Mantém histórico unificado",
      "Encaminha ao humano apenas exceções",
    ],
  },
  {
    name: "LIA",
    role: "Agente de Cobrança",
    image: "/images/hlKEwjRIO9g5eHCLgcbnUIUR.webp",
    features: [
      "Executa régua de cobrança inteligente",
      "Negocia parcelamentos e condições",
      "Realiza desbloqueios de confiança",
      "Acompanha até a quitação",
    ],
  },
  {
    name: "TEO",
    role: "Agente de Vendas",
    image: "/images/tYWoEVD1rUH9O3hnz9woY4uD.webp",
    features: [
      "Atende leads no momento da chegada",
      "Qualifica leads conforme perfil",
      "Valida cobertura técnica direto no ERP",
      "Conduz até a assinatura do contrato",
    ],
  },
];

export default function Section03() {
  // Inicializa com 1 (GABI) para coincidir com a visualização inicial do print original
  const [activeIdx, setActiveIdx] = useState(1);

  const nextAgent = () => {
    setActiveIdx((prev) => (prev + 1) % agents.length);
  };

  const prevAgent = () => {
    setActiveIdx((prev) => (prev - 1 + agents.length) % agents.length);
  };

  return (
    <Section id="section03" className="bg-white text-text-dark py-24 relative overflow-hidden md:min-h-[860px] flex flex-col justify-center">
      <Container>
        
        {/* Título Bicolor Centralizado do Print Original */}
        <AnimatedElement direction="up" className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-virtual leading-tight mt-2 text-navy-dark font-normal tracking-wide">
            Conheça nossos<br />
            <span className="text-[#006fff] font-semibold">agentes Especialistas</span>
          </h2>
        </AnimatedElement>

        {/* Layout do Carrossel com Vídeo e Card Lateral do Print */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto mb-16 relative">
          
          {/* Lado Esquerdo - Vídeo RENDER.mp4 */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="relative w-full aspect-[16/9] md:aspect-[4/3] max-w-xl overflow-hidden rounded-2xl flex justify-center items-center">
              <video
                src="/RENDER.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>

          {/* Lado Direito - Card do Agente Ativo original */}
          <div className="lg:col-span-5 w-full flex flex-col items-center justify-center relative px-6 lg:px-0">
            
            {/* Bloco de Estilo Local para o Widget de Agentes */}
            <style dangerouslySetInnerHTML={{ __html: `
              .carousel-wrap {
                position: relative;
                width: 280px;
                height: 500px;
                user-select: none;
              }
              .agent-card {
                position: absolute;
                inset: 0;
                width: 280px;
                height: 500px;
                border-radius: 20px;
                background: #010916;
                box-shadow: 0 8px 32px rgba(0,0,0,0.13);
                overflow: hidden;
                display: flex;
                flex-direction: column;
                opacity: 0;
                pointer-events: none;
                transform: scale(0.96);
                transition: opacity 0.45s ease, transform 0.45s ease;
              }
              .agent-card.active {
                opacity: 1;
                pointer-events: all;
                transform: scale(1);
              }
              .agent-card.active:hover {
                transform: scale(1.04);
                box-shadow: 0 16px 48px rgba(0,85,255,0.18);
              }
              .carousel-wrap:has(.agent-card:hover) .progress-bar-fill {
                animation-play-state: paused !important;
              }
              .card-photo {
                position: relative;
                width: 100%;
                height: 255px;
                flex-shrink: 0;
                overflow: hidden;
                background: #010916;
              }
              .card-photo img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                object-position: top center;
                display: block;
              }
              .card-body {
                flex: 1;
                padding: 14px 16px 16px;
                display: flex;
                flex-direction: column;
                gap: 7px;
                background: #010916;
              }
              .card-name {
                font-family: var(--font-virtual), sans-serif;
                font-size: 23px;
                color: #0052ff;
                letter-spacing: 0.04em;
                line-height: 1;
                margin-bottom: 0;
              }
              .card-role {
                font-family: 'Inter', sans-serif;
                font-size: 12px;
                font-weight: 700;
                color: #FFFFFF;
                letter-spacing: 0.01em;
                line-height: 1.2;
                margin-bottom: 4px;
              }
              .card-features {
                list-style: none;
                display: flex;
                flex-direction: column;
                gap: 5px;
                padding: 0;
                margin: 0;
              }
              .card-features li {
                display: flex;
                align-items: flex-start;
                gap: 6px;
                font-size: 12px;
                font-weight: 500;
                color: #FFFFFF;
                line-height: 1.35;
              }
              .check-icon {
                flex-shrink: 0;
                width: 14px;
                height: 14px;
                margin-top: 1px;
                animation: check-pulse 3s ease-in-out infinite;
              }
              .card-features li:nth-child(1) .check-icon { animation-delay: 0s; }
              .card-features li:nth-child(2) .check-icon { animation-delay: 0.6s; }
              .card-features li:nth-child(3) .check-icon { animation-delay: 1.2s; }
              .card-features li:nth-child(4) .check-icon { animation-delay: 1.8s; }
              .card-features li:nth-child(5) .check-icon { animation-delay: 2.4s; }
              
              @keyframes check-pulse {
                0%, 70%, 100% { opacity: 1; filter: drop-shadow(0 0 0px #0052ff); }
                80% { opacity: 0.25; filter: drop-shadow(0 0 4px #0052ff); }
                90% { opacity: 1; filter: drop-shadow(0 0 7px #4d8aff); }
              }
              .progress-bar {
                position: absolute;
                bottom: 0;
                left: 0;
                width: 100%;
                height: 3px;
                background: rgba(0,82,255,0.12);
                border-radius: 0 0 20px 20px;
                overflow: hidden;
                z-index: 10;
              }
              .progress-bar-fill {
                height: 100%;
                width: 0%;
                background: linear-gradient(90deg, #0052ff, #5599ff);
                border-radius: 0 0 20px 20px;
                animation: progress-fill 4s linear infinite;
              }
              @keyframes progress-fill {
                0% { width: 0%; }
                100% { width: 100%; }
              }
              .carousel-dots {
                position: absolute;
                bottom: -22px;
                left: 50%;
                transform: translateX(-50%);
                display: flex;
                gap: 6px;
                align-items: center;
              }
              .dot {
                width: 6px;
                height: 6px;
                border-radius: 50%;
                background: rgba(0,82,255,0.25);
                transition: background .3s, transform .3s;
                cursor: pointer;
              }
              .dot.active {
                background: #0052ff;
                transform: scale(1.4);
              }
              .carousel-arrow {
                position: absolute;
                top: 50%;
                transform: translateY(-50%);
                width: 26px;
                height: 26px;
                border-radius: 50%;
                background: rgba(255,255,255,0.9);
                border: 1.5px solid rgba(0,82,255,0.3);
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                z-index: 20;
                box-shadow: 0 2px 8px rgba(0,0,0,0.12);
                transition: background .2s, border-color .2s;
              }
              .carousel-arrow:hover {
                background: #0052ff;
                border-color: #0052ff;
              }
              .carousel-arrow:hover svg path {
                stroke: #fff;
              }
              .carousel-arrow.prev {
                left: -36px;
              }
              .carousel-arrow.next {
                right: -36px;
              }
              
              /* Tag Máquina.ISP na Imagem do Card */
              .ag-badge {
                position: absolute;
                top: 12px;
                right: 12px;
                background: rgba(14, 24, 64, 0.72);
                border: 1px solid rgba(126, 160, 255, 0.20);
                border-radius: 99px;
                padding: 4px 10px;
                font-size: 8px;
                font-weight: 700;
                letter-spacing: 0.15em;
                color: #8dffbe;
                backdrop-filter: blur(4px);
                -webkit-backdrop-filter: blur(4px);
                z-index: 10;
              }
            ` }} />

            <div className="carousel-wrap">
              
              {/* Botões de seta para navegar */}
              <button onClick={prevAgent} className="carousel-arrow prev" aria-label="Agente anterior">
                <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 9L1 5L5 1" stroke="#0052ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              
              <button onClick={nextAgent} className="carousel-arrow next" aria-label="Próximo agente">
                <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 9L5 5L1 1" stroke="#0052ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              {/* Cards dos Agentes */}
              {agents.map((agent, index) => (
                <div key={index} className={`agent-card ${activeIdx === index ? "active" : ""}`}>
                  <div className="card-photo">
                    <img src={agent.image} alt={agent.name} />
                    <div className="ag-badge">MÁQUINA.ISP</div>
                  </div>
                  <div className="card-body">
                    <div>
                      <h3 className="card-name">{agent.name}</h3>
                      <span className="card-role">{agent.role}</span>
                    </div>
                    <div className="w-full h-[1px] bg-[rgba(80,125,255,0.55)] my-1" />
                    <ul className="card-features">
                      {agent.features.map((feature, fIdx) => (
                        <li key={fIdx}>
                          <svg className="check-icon" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="7" cy="7" r="7" fill="#0052ff"/>
                            <path d="M4 7L6 9L10 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {activeIdx === index && (
                    <div className="progress-bar">
                      <div className="progress-bar-fill" style={{ animationDuration: '4s' }} />
                    </div>
                  )}
                </div>
              ))}

              {/* Bolinhas / Dots */}
              <div className="carousel-dots">
                {agents.map((_, index) => (
                  <span
                    key={index}
                    onClick={() => setActiveIdx(index)}
                    className={`dot ${activeIdx === index ? "active" : ""}`}
                  />
                ))}
              </div>

            </div>

          </div>

        </div>

        {/* Botão de Ação Centralizado no Rodapé da Seção */}
        <div className="flex justify-center mt-12">
          <Button variant="primary" size="lg" className="w-full sm:w-auto shadow-lg shadow-primary/25 rounded-md">
            Faça um teste gratuito
          </Button>
        </div>

      </Container>
    </Section>
  );
}
