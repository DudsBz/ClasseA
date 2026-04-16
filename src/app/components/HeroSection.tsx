import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center pt-20"
      style={{
        backgroundImage: 'url(/images/hero-bg.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay escuro */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Conteúdo */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-3xl">
          <h1
            className="mb-6 leading-tight"
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: '800',
              color: 'white',
            }}
          >
            Conquiste sua CNH com quem é{' '}
            <span style={{ color: '#FEB21A' }}>Classe A</span>
          </h1>

          <p
            className="mb-8 text-lg md:text-xl leading-relaxed"
            style={{ color: '#f3f4f6' }}
          >
            Instrutores qualificados, frota moderna e alto índice de aprovação.
            Comece agora sua jornada rumo à habilitação com facilidade e segurança.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => scrollToSection('planos')}
              className="px-8 py-4 rounded-lg text-white transition-all hover:opacity-90 hover:scale-105 flex items-center justify-center gap-2"
              style={{ backgroundColor: '#F45B26', fontWeight: '600' }}
            >
              Ver Planos
              <ArrowRight size={20} />
            </button>
            <button
              onClick={() => scrollToSection('contato')}
              className="px-8 py-4 rounded-lg border-2 text-white transition-all hover:bg-white hover:scale-105"
              style={{
                borderColor: 'white',
                fontWeight: '600',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#134686';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'white';
              }}
            >
              Fale Conosco
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
