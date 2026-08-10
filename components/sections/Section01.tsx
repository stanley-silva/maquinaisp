import React from "react";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import AnimatedElement from "@/components/ui/AnimatedElement";
import { Timer, UserMinus, Users } from "lucide-react";

interface PainCard {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const pains: PainCard[] = [
  {
    title: "LEADS PERDIDOS",
    description: "Nenhum atendimento fora do horário comercial. O lead chega, esfria e fecha com o concorrente que respondeu primeiro.",
    icon: <Timer className="h-6 w-6" />,
  },
  {
    title: "INADIMPLÊNCIA CRÔNICA",
    description: "Cobrança manual e sem cadência. A inadimplência corrói o seu caixa silenciosamente, mês após mês.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        {/* Torneira */}
        <path d="M7 10h10a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v2" />
        <path d="M7 14h6" />
        <path d="M12 10v4" />
        {/* Gota de água */}
        <path d="M12 18a1.5 1.5 0 0 1-3 0c0-1.5 1.5-2.5 1.5-2.5s1.5 1 1.5 2.5z" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "CHURN SILENCIOSO",
    description: "Cobrança manual e sem cadência. A inadimplência corrói o seu caixa silenciosamente, mês após mês.",
    icon: <UserMinus className="h-6 w-6" />,
  },
  {
    title: "CUSTO DE CONTRATAÇÃO",
    description: "Aumentar a operação exige inchar o time. Mais pessoas significa mais OPEX e gestão complexa.",
    icon: <Users className="h-6 w-6" />,
  },
];

export default function Section01() {
  return (
    <Section id="section01" className="bg-white text-text-dark grid-bg-light relative py-24 md:min-h-[749px] flex flex-col justify-center">
      {/* Gradiente azul de glow no canto superior esquerdo */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#006fff]/5 blur-[120px] rounded-full pointer-events-none" />

      <Container>
        
        {/* Título Bicolor do Print 1 */}
        <AnimatedElement direction="up" className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-virtual leading-tight mt-2 text-[#0f172a] font-normal tracking-wide">
            Você tem <span className="text-[#ef4444] font-semibold">custos altos</span> por<br />
            ter processos manuais
          </h2>
        </AnimatedElement>

        {/* Grid de 4 Cards lado a lado no Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {pains.map((pain, index) => (
            <AnimatedElement
              key={index}
              direction="up"
              delay={index * 0.1}
              className="bg-white p-8 rounded-[24px] border border-slate-100/80 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col items-center text-center space-y-6 hover:shadow-[0_8px_30px_rgb(0,0,0,0.05)] transition-all duration-300"
            >
              {/* Círculo do Ícone */}
              <div className="w-14 h-14 bg-[#eff6ff] text-[#2563eb] border border-blue-50/50 rounded-full flex items-center justify-center flex-shrink-0">
                {pain.icon}
              </div>
              
              <div className="space-y-3">
                <h3 className="text-[12px] sm:text-[13px] font-syncopate font-bold text-[#0e163b] tracking-wider uppercase leading-snug">
                  {pain.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed font-light font-open-sans">
                  {pain.description}
                </p>
              </div>
            </AnimatedElement>
          ))}
        </div>

        {/* Botão de Ação Centralizado */}
        <AnimatedElement direction="up" className="text-center mt-16">
          <Button variant="primary" size="lg" className="w-full sm:w-auto shadow-lg shadow-[#006fff]/25 rounded-md font-open-sans font-semibold">
            Automatize seu provedor
          </Button>
        </AnimatedElement>

      </Container>
    </Section>
  );
}
