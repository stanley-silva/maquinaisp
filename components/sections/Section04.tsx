"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import AnimatedElement from "@/components/ui/AnimatedElement";
import { Orbitron } from "next/font/google";

const orbitronFont = Orbitron({
  subsets: ["latin"],
  weight: ["800", "900"],
  variable: "--font-orbitron",
});

export default function Section04() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    
    const circumference = 2 * Math.PI * 61.75; // ~388px
    let isCancelled = false;
    const activeTimers: NodeJS.Timeout[] = [];
    const activeAnimationFrames: number[] = [];

    const runAnimation = () => {
      if (isCancelled) return;

      const items = [
        { selector: '[data-gauge="0"]', target: 30, prefix: "-", progress: 0.30 },
        { selector: '[data-gauge="1"]', target: 25, prefix: "-", progress: 0.25 },
        { selector: '[data-gauge="2"]', target: 15, prefix: "+", progress: 0.15 }
      ];

      items.forEach(item => {
        const gaugeEl = container.querySelector(item.selector);
        if (!gaugeEl) return;

        const bar = gaugeEl.querySelector('.gp-gauge-bar') as SVGCircleElement | null;
        const num = gaugeEl.querySelector('.gp-gauge-number') as HTMLSpanElement | null;
        if (!bar || !num) return;

        // 1. SUBIDA (2 Segundos) - Cubic-bezier original
        bar.style.transition = 'stroke-dashoffset 2s cubic-bezier(0.1, 0.7, 0.1, 1)';
        const offsetTarget = circumference * (1 - item.progress);
        bar.style.strokeDashoffset = `${offsetTarget}px`;

        let start: number | null = null;
        const countUp = (timestamp: number) => {
          if (isCancelled) return;
          if (!start) start = timestamp;
          const elapsed = timestamp - start;
          const progress = Math.min(elapsed / 2000, 1);
          const val = Math.floor(progress * item.target);
          num.textContent = `${item.prefix}${val}%`;

          if (progress < 1) {
            const frameId = requestAnimationFrame(countUp);
            activeAnimationFrames.push(frameId);
          } else {
            num.textContent = `${item.prefix}${item.target}%`;
          }
        };
        const frameId = requestAnimationFrame(countUp);
        activeAnimationFrames.push(frameId);

        // 2. PAUSA DE 5 SEGUNDOS APÓS CHEGAR NO TOPO
        const pauseTimer = setTimeout(() => {
          if (isCancelled) return;
          // 3. DESCE RAPIDAMENTE PARA ZERO (0.35s) - Ease-in original
          bar.style.transition = 'stroke-dashoffset 0.35s ease-in';
          bar.style.strokeDashoffset = `${circumference}px`;
          num.textContent = "0%";
        }, 2000 + 5000); // 2s de subida + 5s de pausa
        
        activeTimers.push(pauseTimer);
      });

      // 4. RESET E REINÍCIO DO CICLO (0.5s após descer)
      const loopTimer = setTimeout(() => {
        if (!isCancelled) {
          runAnimation();
        }
      }, 2000 + 5000 + 350 + 500);
      activeTimers.push(loopTimer);
    };

    runAnimation();

    return () => {
      isCancelled = true;
      activeTimers.forEach(clearTimeout);
      activeAnimationFrames.forEach(cancelAnimationFrame);
    };
  }, []);

  return (
    <Section id="section04" className="relative text-white py-24 overflow-hidden bg-navy-dark md:min-h-[700px] flex flex-col justify-center">
      
      {/* Imagem de Fundo Otimizada (Contém o homem segurando o tablet no lado direito) */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <Image
          src="/images/backgrounds/background_secao_tudo_isso_na_palma_da_sua_mao.png"
          alt="Dashboard e Métricas Background"
          fill
          className="object-cover object-right md:object-center"
          priority
        />
        {/* Overlay escuro apenas em telas muito pequenas */}
        <div className="absolute inset-0 bg-navy-dark/45 md:bg-transparent z-1" />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Coluna Esquerda - Textos, CTA e Círculos de Progresso */}
          <div className="lg:col-span-6 space-y-8 text-left max-w-xl">
            <AnimatedElement direction="up" className="space-y-4">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-virtual leading-[1.1] font-normal tracking-wide text-white">
                Tudo isso na<br />
                <span className="text-primary">palma da sua mão</span>
              </h2>
              <div className="inline-block bg-primary/10 border border-primary/20 text-accent font-open-sans font-semibold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                e com resultados tangíveis
              </div>
              <p className="text-sm sm:text-base text-white/70 font-light leading-relaxed font-open-sans pt-2">
                Tenha acesso a dashboards completos, analises avançadas e indicadores para cada área da sua operação.
              </p>
            </AnimatedElement>

            {/* Botão de Conversão */}
            <AnimatedElement direction="up" delay={0.15}>
              <Button variant="primary" size="md" className="w-full sm:w-auto shadow-md shadow-primary/20">
                Veja o resultado na prática
              </Button>
            </AnimatedElement>

            {/* Wrapper de Gauges do GreatPages */}
            <AnimatedElement direction="up" delay={0.25} className={`pt-4 ${orbitronFont.variable}`}>
              
              {/* Bloco de Estilo Local para os Gauges */}
              <style dangerouslySetInnerHTML={{ __html: `
                .gp-gauge-wrapper {
                    width: 100%;
                    display: flex;
                    justify-content: flex-start;
                    align-items: center;
                    padding: 12px 0 0 0;
                    font-family: 'Inter', sans-serif;
                    background-color: transparent;
                }
                .gp-gauges-container {
                    display: flex;
                    gap: 20px;
                    align-items: center;
                    justify-content: flex-start;
                    flex-wrap: wrap;
                }
                .gp-gauge-item {
                    position: relative;
                    width: 143px;
                    height: 143px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }
                .gp-gauge-svg {
                    width: 100%;
                    height: 100%;
                    transform: rotate(-90deg);
                }
                .gp-gauge-track {
                    fill: none;
                    stroke: #252b36;
                    stroke-width: 7.8;
                }
                .gp-gauge-bar {
                    fill: none;
                    stroke: #00ff66;
                    stroke-width: 7.8;
                    stroke-linecap: round;
                    stroke-dasharray: 388;
                    stroke-dashoffset: 388;
                }
                .gp-gauge-content {
                    position: absolute;
                    text-align: center;
                    width: 85%;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                }
                .gp-gauge-number {
                    font-family: var(--font-orbitron), sans-serif;
                    font-size: 1.7rem;
                    font-weight: 900;
                    color: #ffffff;
                    letter-spacing: -0.5px;
                    font-style: italic;
                    line-height: 1;
                }
                .gp-gauge-label {
                    font-size: 0.82rem;
                    color: #e2e8f0;
                    font-weight: 600;
                    margin-top: 4px;
                    line-height: 1.15;
                }
              ` }} />

              <div className="gp-gauge-wrapper" ref={containerRef}>
                <div className="gp-gauges-container">
                  
                  {/* Gauge 1: -30% */}
                  <div className="gp-gauge-item" data-gauge="0">
                      <svg className="gp-gauge-svg" viewBox="0 0 143 143">
                          <circle className="gp-gauge-track" cx="71.5" cy="71.5" r="61.75" />
                          <circle className="gp-gauge-bar" cx="71.5" cy="71.5" r="61.75" />
                      </svg>
                      <div className="gp-gauge-content">
                          <span className="gp-gauge-number">0%</span>
                          <span className="gp-gauge-label">Redução da<br/>inadimplência</span>
                      </div>
                  </div>

                  {/* Gauge 2: -25% */}
                  <div className="gp-gauge-item" data-gauge="1">
                      <svg className="gp-gauge-svg" viewBox="0 0 143 143">
                          <circle className="gp-gauge-track" cx="71.5" cy="71.5" r="61.75" />
                          <circle className="gp-gauge-bar" cx="71.5" cy="71.5" r="61.75" />
                      </svg>
                      <div className="gp-gauge-content">
                          <span className="gp-gauge-number">0%</span>
                          <span className="gp-gauge-label">Redução do<br/>churn</span>
                      </div>
                  </div>

                  {/* Gauge 3: +15% */}
                  <div className="gp-gauge-item" data-gauge="2">
                      <svg className="gp-gauge-svg" viewBox="0 0 143 143">
                          <circle className="gp-gauge-track" cx="71.5" cy="71.5" r="61.75" />
                          <circle className="gp-gauge-bar" cx="71.5" cy="71.5" r="61.75" />
                      </svg>
                      <div className="gp-gauge-content">
                          <span className="gp-gauge-number">0%</span>
                          <span className="gp-gauge-label">Aumento de<br/>assinantes</span>
                      </div>
                  </div>

                </div>
              </div>
            </AnimatedElement>
          </div>

          {/* Lado Direito livre para o design original na imagem de background aparecer (homem segurando o tablet) */}
          <div className="hidden lg:block lg:col-span-6 h-[450px]" />
          
        </div>
      </Container>
    </Section>
  );
}
