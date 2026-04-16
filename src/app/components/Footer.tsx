import { Facebook, Instagram, Youtube, Mail, Phone } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer style={{ backgroundColor: '#134686' }}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo e Descrição */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ backgroundColor: '#FEB21A' }}
              >
                <span style={{ fontSize: '24px', fontWeight: '700', color: '#003049' }}>
                  A
                </span>
              </div>
              <div>
                <h3 className="leading-tight" style={{ color: 'white', fontWeight: '700' }}>
                  Autoescola
                </h3>
                <p className="text-sm leading-tight" style={{ color: '#FEB21A', fontWeight: '600' }}>
                  Classe A
                </p>
              </div>
            </div>
            <p style={{ color: '#d1d5db', fontSize: '0.875rem' }}>
              Formando condutores há mais de 15 anos com qualidade e compromisso.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="mb-4" style={{ color: '#FEB21A', fontWeight: '600' }}>
              Links Rápidos
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('inicio')}
                  className="transition-colors hover:opacity-80"
                  style={{ color: '#d1d5db', fontSize: '0.875rem' }}
                >
                  Início
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('planos')}
                  className="transition-colors hover:opacity-80"
                  style={{ color: '#d1d5db', fontSize: '0.875rem' }}
                >
                  Planos
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('cnh')}
                  className="transition-colors hover:opacity-80"
                  style={{ color: '#d1d5db', fontSize: '0.875rem' }}
                >
                  Tipos de CNH
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('sobre')}
                  className="transition-colors hover:opacity-80"
                  style={{ color: '#d1d5db', fontSize: '0.875rem' }}
                >
                  Sobre
                </button>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="mb-4" style={{ color: '#FEB21A', fontWeight: '600' }}>
              Contato
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Phone size={16} style={{ color: '#FEB21A' }} />
                <span style={{ color: '#d1d5db', fontSize: '0.875rem' }}>
                  (19) 97417-3346
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} style={{ color: '#FEB21A' }} />
                <span style={{ color: '#d1d5db', fontSize: '0.875rem' }}>
                  contato@classea.com.br
                </span>
              </li>
            </ul>
          </div>

          {/* Redes Sociais */}
          <div>
            <h4 className="mb-4" style={{ color: '#FEB21A', fontWeight: '600' }}>
              Redes Sociais
            </h4>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/p/Autoescola-Classe-A-Elias-Fausto-100070054282994/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ backgroundColor: '#F45B26' }}
              >
                <Facebook size={20} color="white" />
              </a>
              <a
                href="https://www.instagram.com/classeaautoescola/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ backgroundColor: '#F45B26' }}
              >
                <Instagram size={20} color="white" />
              </a>
            </div>
          </div>
        </div>

        {/* Direitos Autorais */}
        <div className="pt-8 border-t" style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}>
          <p className="text-center" style={{ color: '#d1d5db', fontSize: '0.875rem' }}>
            © {currentYear} Autoescola Classe A. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
