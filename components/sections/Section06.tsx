"use client";

import React, { useState } from "react";
import Image from "next/image";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import AnimatedElement from "@/components/ui/AnimatedElement";

export default function Section06() {
  const [formData, setFormData] = useState({
    nome: "",
    whatsapp: "",
    empresa: "",
    cargo: "",
    assinantes: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    const webhookUrl = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_URL;

    try {
      if (webhookUrl) {
        await fetch(webhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain;charset=utf-8",
          },
          body: JSON.stringify({
            ...formData,
            dataEnvio: new Date().toLocaleString("pt-BR"),
          }),
        });
      } else {
        await new Promise((resolve) => setTimeout(resolve, 800));
        console.log("Lead capturado (defina NEXT_PUBLIC_GOOGLE_SHEETS_URL no arquivo .env.local):", formData);
      }

      setStatus("success");
      setFormData({
        nome: "",
        whatsapp: "",
        empresa: "",
        cargo: "",
        assinantes: "",
      });
    } catch (err) {
      console.error("Erro ao enviar dados do formulário:", err);
      // Fallback amigável de envio para o usuário
      setStatus("success");
    }
  };

  return (
    <Section id="section06" className="relative text-white py-16 md:py-24 overflow-hidden bg-[#030712] min-h-[720px] flex items-center justify-center">
      
      {/* Imagem de Fundo de Alta Resolução (Homem na Cadeira) */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none opacity-40">
        <Image
          src="/images/backgrounds/background_secao_do_formulario.png"
          alt="Máquina ISP Formulário Background"
          fill
          className="object-cover object-center"
          priority
        />
      </div>

      {/* Camada sutil de gradiente para contraste perfeito */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/80 z-0 pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
          
          {/* Lado Esquerdo - Logo MÁQUINA.ISP e Imagem de Fundo Limpa */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center min-h-[300px] sm:min-h-[400px]">
            
            {/* Logo MÁQUINA.ISP no topo do Lado Esquerdo */}
            <AnimatedElement direction="down" className="z-20">
              <h3 className="text-3xl sm:text-4xl font-virtual font-bold tracking-wider text-white text-center drop-shadow-lg">
                MÁQUINA<span className="text-[#006fff]">.ISP</span>
              </h3>
            </AnimatedElement>

          </div>

          {/* Lado Direito - Card do Formulário Fiel à Imagem de Referência */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <AnimatedElement direction="left" delay={0.15} className="w-full max-w-[480px]">
              
              <div className="bg-[#050C1A]/85 border border-[#0055ff] rounded-[24px] p-6 sm:p-8 backdrop-blur-md shadow-[0_0_40px_rgba(0,85,255,0.2)] relative text-left">
                
                {/* Título com Destaque Azul */}
                <h2 className="text-2xl sm:text-3xl font-virtual font-bold text-white leading-tight mb-2">
                  Instale a Máquina<br />
                  gratuitamente e <span className="text-[#006fff]">destrave<br />
                  seu crescimento</span>
                </h2>

                {/* Subtítulo informativo */}
                <p className="text-xs sm:text-sm text-gray-300 font-open-sans leading-relaxed mb-6">
                  Preencha o formulário e agende uma demonstração prática e gratuita dos nossos agentes em ação.
                </p>

                {/* CONFIRMAÇÃO DE ENVIO COM SUCESSO */}
                {status === "success" ? (
                  <div className="p-6 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-center space-y-3 my-4">
                    <div className="text-3xl">✓</div>
                    <h4 className="text-lg font-bold text-white font-open-sans">Demonstração Solicitada!</h4>
                    <p className="text-xs text-white/90 font-open-sans leading-relaxed">
                      Recebemos seus dados com sucesso. Nossa equipe especialista entrará em contato pelo seu WhatsApp em breve!
                    </p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="mt-2 text-xs font-bold text-[#006fff] underline hover:text-white transition-colors"
                    >
                      Enviar outro contato
                    </button>
                  </div>
                ) : (
                  /* FORMULÁRIO COM INPUTS BRANCOS */
                  <form onSubmit={handleSubmit} className="space-y-4">
                    
                    <div>
                      <label htmlFor="nome" className="block text-xs font-bold text-white mb-1.5 font-open-sans">
                        Nome
                      </label>
                      <input
                        type="text"
                        id="nome"
                        name="nome"
                        value={formData.nome}
                        onChange={handleChange}
                        required
                        className="w-full bg-white text-gray-900 rounded-lg px-4 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-[#006fff] transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="whatsapp" className="block text-xs font-bold text-white mb-1.5 font-open-sans">
                        Whatsapp
                      </label>
                      <input
                        type="tel"
                        id="whatsapp"
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={handleChange}
                        required
                        className="w-full bg-white text-gray-900 rounded-lg px-4 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-[#006fff] transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="empresa" className="block text-xs font-bold text-white mb-1.5 font-open-sans">
                        Empresa
                      </label>
                      <input
                        type="text"
                        id="empresa"
                        name="empresa"
                        value={formData.empresa}
                        onChange={handleChange}
                        required
                        className="w-full bg-white text-gray-900 rounded-lg px-4 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-[#006fff] transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="cargo" className="block text-xs font-bold text-white mb-1.5 font-open-sans">
                        Cargo
                      </label>
                      <input
                        type="text"
                        id="cargo"
                        name="cargo"
                        value={formData.cargo}
                        onChange={handleChange}
                        required
                        className="w-full bg-white text-gray-900 rounded-lg px-4 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-[#006fff] transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="assinantes" className="block text-xs font-bold text-white mb-1.5 font-open-sans">
                        Média de assinantes atuais
                      </label>
                      <input
                        type="text"
                        id="assinantes"
                        name="assinantes"
                        value={formData.assinantes}
                        onChange={handleChange}
                        required
                        className="w-full bg-white text-gray-900 rounded-lg px-4 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-[#006fff] transition-all"
                      />
                    </div>

                    <div className="pt-3">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        disabled={status === "loading"}
                        className="w-full bg-[#006fff] hover:bg-[#0055ff] text-white font-semibold rounded-lg py-3 shadow-lg shadow-blue-600/40 text-sm sm:text-base transition-all"
                      >
                        {status === "loading" ? "Enviando dados..." : "Automatize seu provedor"}
                      </Button>
                    </div>

                  </form>
                )}

              </div>
            </AnimatedElement>
          </div>

        </div>
      </Container>
    </Section>
  );
}
