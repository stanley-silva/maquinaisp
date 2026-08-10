"use client";

import React, { useState } from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const menuItems = [
    { label: "Início", href: "#hero" },
    { label: "Gargalos", href: "#section01" },
    { label: "Comparativo", href: "#section02" },
    { label: "Agentes", href: "#section03" },
    { label: "Painel", href: "#section04" },
    { label: "Processo", href: "#section05" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-white/5 bg-navy-dark/80 backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="font-open-sans text-xl font-bold tracking-tight text-white flex items-center gap-2">
          DEVELCODE
        </Link>
        
        {/* Menu Desktop */}
        <nav className="hidden lg:flex items-center gap-8">
          {menuItems.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className="text-sm font-open-sans font-semibold text-white/70 hover:text-primary transition-colors duration-150"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* CTA do Header */}
        <div className="hidden lg:block">
          <Button variant="primary" size="sm" className="shadow-md shadow-primary/20">
            Automatizar Provedor
          </Button>
        </div>

        {/* Botão de Menu Mobile */}
        <button
          onClick={toggleMenu}
          className="lg:hidden text-white/80 hover:text-white p-2 focus:outline-none"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

      </Container>

      {/* Drawer Menu Mobile */}
      <div
        className={`lg:hidden fixed inset-y-0 right-0 z-40 w-full max-w-xs bg-navy-deep border-l border-white/5 shadow-2xl p-6 transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-8">
          <span className="font-open-sans text-lg font-bold text-white">MENU</span>
          <button onClick={toggleMenu} className="text-white/60 hover:text-white p-2">
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex flex-col gap-6">
          {menuItems.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              onClick={toggleMenu}
              className="text-base font-open-sans font-semibold text-white/80 hover:text-primary transition-colors duration-150"
            >
              {item.label}
            </Link>
          ))}
          
          <div className="pt-6 border-t border-white/5">
            <Button
              variant="primary"
              size="md"
              className="w-full shadow-lg shadow-primary/25"
              onClick={toggleMenu}
            >
              Automatizar Provedor
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
