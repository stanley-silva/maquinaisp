import React from "react";
import Image from "next/image";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import AnimatedElement from "@/components/ui/AnimatedElement";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

const steps: ProcessStep[] = [
  {
    number: "01",
    title: "MAPEAMENTO",
    description: "Reunião de onboarding, diagnóstico da operação e escopo.",
  },
  {
    number: "02",
    title: "INTEGRAÇÃO",
    description: "Conexão API aos sistemas e ajuste dos fluxos.",
  },
  {
    number: "03",
    title: "CALIBRAÇÃO",
    description: "Treino em fluxos reais, ajuste de scripts e regras.",
  },
  {
    number: "04",
    title: "GO LIVE",
    description: "Agentes ativos, monitoramento e dashboard real-time.",
  },
];

export default function Section05() {
  return (
    <Section id="section05" className="relative text-text-dark py-20 overflow-hidden bg-white md:min-h-[753px] flex flex-col justify-center">
      
      {/* Imagem de Fundo Suave com Opacidade Reduzida */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none opacity-20">
        <Image
          src="/images/backgrounds/background_secao_implantacao_guiada.png"
          alt="Implantação Guiada Background"
          fill
          className="object-cover"
          priority
        />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
          
          {/* Lado Esquerdo - Título e CTA */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <AnimatedElement direction="up" className="space-y-4">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-virtual leading-[1.1] font-normal tracking-wide text-navy-dark">
                Implantação guiada<br />
                em <span className="text-[#006fff]">4 etapas</span>
              </h2>
            </AnimatedElement>
            
            <AnimatedElement direction="up" delay={0.15}>
              <Button variant="primary" size="lg" className="w-full sm:w-auto shadow-lg shadow-primary/25 rounded-md font-semibold">
                Automatize seu provedor
              </Button>
            </AnimatedElement>
          </div>

          {/* Lado Direito - Timeline em Tailwind 100% Nativo e Robusto */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px] pl-4 sm:pl-6">
              
              {/* Linha Azul Vertical contínua passando pelas badges */}
              <div className="absolute left-[31px] sm:left-[35px] top-6 bottom-6 w-[2px] bg-[#0055ff] z-0" />

              <div className="space-y-6 relative z-10">
                {steps.map((step, index) => {
                  const isActive = index === 3;
                  return (
                    <AnimatedElement
                      key={step.number}
                      direction="left"
                      delay={0.1 * index}
                      className="relative flex items-center"
                    >
                      {/* Badge Circular sobreposta à esquerda */}
                      <div
                        className={`absolute left-0 w-[52px] h-[52px] rounded-full flex items-center justify-center font-bold italic text-xl z-20 shadow-md transition-all ${
                          isActive
                            ? "bg-[#0052ff] border-2 border-[#0052ff] text-white shadow-blue-500/40"
                            : "bg-white border-2 border-[#0055ff] text-[#0055ff] shadow-blue-500/15"
                        }`}
                        style={{ fontFamily: "'Virtual', sans-serif" }}
                      >
                        {step.number}
                      </div>

                      {/* Card da Etapa com cantos arredondados e preenchimento correto */}
                      <div
                        className={`ml-7 w-full max-w-[380px] min-h-[125px] py-5 px-6 pl-12 rounded-[21px] flex flex-col justify-center transition-all duration-300 hover:scale-[1.02] cursor-pointer ${
                          isActive
                            ? "bg-[#0052ff] text-white shadow-xl shadow-blue-600/35"
                            : "bg-white text-gray-800 shadow-md shadow-black/5 hover:shadow-lg hover:shadow-blue-500/15"
                        }`}
                      >
                        <h3
                          className={`text-sm sm:text-base font-bold tracking-[0.15em] uppercase mb-1.5 ${
                            isActive ? "text-white" : "text-black"
                          }`}
                          style={{ fontFamily: "'Syncopate', sans-serif" }}
                        >
                          {step.title}
                        </h3>
                        <p
                          className={`text-xs sm:text-sm leading-relaxed ${
                            isActive ? "text-white/95" : "text-gray-600"
                          }`}
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          {step.description}
                        </p>
                      </div>
                    </AnimatedElement>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
