import React from "react";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/5 bg-navy-deep py-8 text-white/40">
      <Container className="flex items-center justify-center">
        <p className="text-sm font-light text-center">
          Develcode© 2026 Todos os direitos reservados
        </p>
      </Container>
    </footer>
  );
}
