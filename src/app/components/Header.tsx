import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#134686' }}>
              <span className="text-white" style={{ fontSize: '24px', fontWeight: '700' }}>A</span>
            </div>
            <div>
              <h1 className="text-lg leading-tight" style={{ color: '#134686', fontWeight: '700' }}>
                Autoescola
              </h1>
              <p className="text-sm leading-tight" style={{ color: '#F45B26', fontWeight: '600' }}>
                Classe A
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('inicio')}
              className="transition-colors hover:opacity-80"
              style={{ color: '#134686', fontWeight: '500' }}
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection('planos')}
              className="transition-colors hover:opacity-80"
              style={{ color: '#134686', fontWeight: '500' }}
            >
              Planos
            </button>
            <button
              onClick={() => scrollToSection('cnh')}
              className="transition-colors hover:opacity-80"
              style={{ color: '#134686', fontWeight: '500' }}
            >
              Tipos de CNH
            </button>
            <button
              onClick={() => scrollToSection('sobre')}
              className="transition-colors hover:opacity-80"
              style={{ color: '#134686', fontWeight: '500' }}
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection('contato')}
              className="transition-colors hover:opacity-80"
              style={{ color: '#134686', fontWeight: '500' }}
            >
              Contato
            </button>
            <button
              className="px-6 py-2.5 rounded-lg text-white transition-all hover:opacity-90 hover:scale-105"
              style={{ backgroundColor: '#F45B26', fontWeight: '600' }}
            >
              Matricule-se agora
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ color: '#134686' }}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection('inicio')}
                className="text-left py-2 transition-colors hover:opacity-80"
                style={{ color: '#134686', fontWeight: '500' }}
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection('planos')}
                className="text-left py-2 transition-colors hover:opacity-80"
                style={{ color: '#134686', fontWeight: '500' }}
              >
                Planos
              </button>
              <button
                onClick={() => scrollToSection('cnh')}
                className="text-left py-2 transition-colors hover:opacity-80"
                style={{ color: '#134686', fontWeight: '500' }}
              >
                Tipos de CNH
              </button>
              <button
                onClick={() => scrollToSection('sobre')}
                className="text-left py-2 transition-colors hover:opacity-80"
                style={{ color: '#134686', fontWeight: '500' }}
              >
                Sobre
              </button>
              <button
                onClick={() => scrollToSection('contato')}
                className="text-left py-2 transition-colors hover:opacity-80"
                style={{ color: '#134686', fontWeight: '500' }}
              >
                Contato
              </button>
              <button
                className="px-6 py-2.5 rounded-lg text-white transition-all hover:opacity-90"
                style={{ backgroundColor: '#F45B26', fontWeight: '600' }}
              >
                Matricule-se agora
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
