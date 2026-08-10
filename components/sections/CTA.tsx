import React from "react";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import AnimatedElement from "@/components/ui/AnimatedElement";

export default function CTA() {
  return (
    <Section id="cta" className="bg-primary text-white text-center">
      <Container className="max-w-4xl space-y-6">
        <AnimatedElement direction="up">
          <h2 className="text-3xl md:text-5xl font-virtual leading-tight">
            Pronto para impulsionar o seu negócio?
          </h2>
          <p className="text-lg md:text-xl text-white/80 mt-4 max-w-2xl mx-auto">
            Fale com um dos nossos consultores agora mesmo e descubra como podemos ajudar a sua empresa a alcançar novos patamares tecnológicos.
          </p>
        </AnimatedElement>
        
        <AnimatedElement direction="up" delay={0.2}>
          <div className="flex justify-center gap-4 mt-6">
            <Button variant="secondary" size="lg" className="shadow-lg hover:shadow-xl">
              Falar com Consultor
            </Button>
          </div>
        </AnimatedElement>
      </Container>
    </Section>
  );
}
