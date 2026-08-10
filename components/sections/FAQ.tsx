"use client";

import React, { useState } from "react";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import AnimatedElement from "@/components/ui/AnimatedElement";
import { Plus, Minus } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "Preciso pagar alguma coisa para testar a solução?",
    answer: "Não. Você tem 90 dias de teste completo, sem custo nenhum da nossa parte. A cobrança só começa depois que você testar, validar que faz sentido para o seu provedor e der o aceite final da proposta."
  },
  {
    question: "E se eu decidir não seguir depois do teste?",
    answer: "Sem problema. Se ao final dos 90 dias você entender que a solução não aderiu à sua operação, é só encerrar sem pagar nada. O custo só existe a partir do aceite."
  },
  {
    question: "A máquina ISP integra com quais ERP?",
    answer: "Com qualquer ERP. Trabalhamos nativamente com os mais usados no mercado de provedores (IXC Soft, Hubbysoft, Voalle, entre outros) e também nos integramos com ERPs próprios/caseiros. Se você construiu o seu, a gente conecta."
  },
  {
    question: "Quanto tempo leva o setup?",
    answer: "O setup envolve configurar as regras e ajustar a solução à sua operação. A cada evolução da plataforma esse tempo tem diminuído, caminhando para um modelo cada vez mais plug and play."
  },
  {
    question: "Além da mensalidade, existe algum outro custo?",
    answer: "Sim, dois custos que já são do seu provedor hoje com qualquer solução do tipo: o token da API do WhatsApp (Meta) e o custo da LLM (broker de IA). São cobrados diretamente pelos provedores, não pela Develcode."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Section id="faq" className="bg-[#f6f7fb] text-text-dark py-24 md:min-h-[960px] flex flex-col justify-center">
      <Container className="max-w-3xl">
        
        {/* Título do FAQ do Print 3 */}
        <AnimatedElement direction="up" className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-virtual leading-tight mt-2 text-navy-dark font-normal">
            Perguntas frequentes
          </h2>
        </AnimatedElement>

        {/* Accordions */}
        <div className="space-y-4">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <AnimatedElement
                key={index}
                direction="up"
                delay={index * 0.08}
                className="border border-black/5 bg-white rounded-lg overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex w-full items-center justify-between p-5 text-left font-open-sans font-bold text-navy-dark hover:text-primary transition-colors focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base leading-relaxed pr-4">{item.question}</span>
                  {isOpen ? (
                    <Minus className="h-5 w-5 text-primary flex-shrink-0" />
                  ) : (
                    <Plus className="h-5 w-5 text-text-muted flex-shrink-0" />
                  )}
                </button>
                <div
                  className={`transition-all duration-250 ease-in-out ${
                    isOpen ? "max-h-60 border-t border-black/5" : "max-h-0"
                  } overflow-hidden`}
                >
                  <p className="p-5 text-sm md:text-base text-text-muted leading-relaxed font-light font-open-sans">
                    {item.answer}
                  </p>
                </div>
              </AnimatedElement>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
