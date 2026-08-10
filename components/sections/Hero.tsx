import React from "react";
import Image from "next/image";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import AnimatedElement from "@/components/ui/AnimatedElement";

export default function Hero() {
  return (
    <Section id="hero" className="relative text-white md:min-h-[800px] flex flex-col justify-between pt-28 sm:pt-32 md:pt-36 pb-0 overflow-hidden bg-navy-dark">
      
      {/* Imagem de Fundo Ancorada (Contém o homem e o anel futurista) */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <Image
          src="/images/backgrounds/background_secao_herov2.png"
          alt="Máquina.ISP Hero Background"
          fill
          className="object-cover object-[75%_center] md:object-right"
          priority
        />
        {/* Overlay escuro adaptativo no mobile para excelente legibilidade do texto */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent md:from-black/60 md:via-transparent md:to-transparent z-1" />
      </div>

      {/* Conteúdo Principal */}
      <Container className="relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Coluna do Conteúdo (Lado Esquerdo) */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left max-w-xl">
            <AnimatedElement direction="up">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-virtual leading-[1.15] sm:leading-[1.1] font-normal tracking-wide text-white drop-shadow-md">
                Coloque seu <br className="hidden sm:inline" />
                provedor para <br className="hidden sm:inline" />
                <span className="text-[#006fff]">rodar sozinho</span>
              </h1>
              
              <p className="text-sm sm:text-base md:text-lg text-white/90 mt-4 sm:mt-6 leading-relaxed font-light font-open-sans">
                Tenha agentes de IA especializados para{" "}
                <span className="text-accent font-semibold">vender</span>,{" "}
                <span className="text-accent font-semibold">cobrar</span>,{" "}
                <span className="text-accent font-semibold">atender e reter</span> clientes do seu provedor.{" "}
                <span className="block sm:inline mt-2 sm:mt-0 text-white/80 sm:text-white/70">
                  24 horas por dia, direto nos sistemas que você já usa.
                </span>
              </p>
            </AnimatedElement>
            
            <AnimatedElement direction="up" delay={0.2}>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Button variant="primary" size="lg" className="w-full sm:w-auto shadow-xl shadow-primary/30 rounded-md font-open-sans text-sm sm:text-base py-3 sm:py-3.5">
                  Automatize seu provedor
                </Button>
              </div>
            </AnimatedElement>
          </div>
          
          {/* Espaço do lado direito para o homem e o anel da imagem aparecerem no desktop */}
          <div className="hidden lg:block lg:col-span-5 h-[350px] md:h-[400px]" />
          
        </div>
      </Container>

      {/* Faixa Ciano Horizontal Inferior */}
      <div className="relative z-10 w-full bg-[#01c8ff] py-3 sm:py-4 px-4 text-center mt-8 sm:mt-12">
        <span className="text-navy-dark font-open-sans font-extrabold text-xs sm:text-sm md:text-base tracking-wider sm:tracking-widest uppercase block leading-snug">
          EXPERIMENTE POR 90 DIAS SEM CUSTOS DE IMPLEMENTAÇÃO
        </span>
      </div>

    </Section>
  );
}
