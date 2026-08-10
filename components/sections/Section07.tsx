import React from "react";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import AnimatedElement from "@/components/ui/AnimatedElement";

export default function Section07() {
  return (
    <Section id="section07" className="bg-white text-text-dark">
      <Container>
        <AnimatedElement direction="up" className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-primary font-semibold uppercase text-sm tracking-wider">Seção 07</span>
          <h2 className="text-3xl md:text-4xl font-virtual">Garantia / Selo de Qualidade</h2>
          <p className="text-text-muted">
            Placeholder para a sétima seção do projeto. Corresponderá ao bloco de garantia do produto/serviço do layout original.
          </p>
        </AnimatedElement>
      </Container>
    </Section>
  );
}
