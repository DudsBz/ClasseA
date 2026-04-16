import { Phone, MessageCircle, MapPin, Mail, Clock } from 'lucide-react';

export function ContactSection() {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefone',
      content: '(19) 97417-3346',
      link: 'tel:+5519974173346',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      content: '(19) 97417-3346',
      link: 'https://wa.me/5519974173346',
    },
    {
      icon: Mail,
      title: 'E-mail',
      content: 'contato@classea.com.br',
      link: 'mailto:contato@classea.com.br',
    },
    {
      icon: MapPin,
      title: 'Endereço',
      content: 'R. Vinte e Quatro de Fevereiro, 172 - Centro, Elias Fausto - SP, 13350-000',
      link: 'https://www.google.com/maps/search/?api=1&query=R.+Vinte+e+Quatro+de+Fevereiro,+172+Elias+Fausto+SP',
    },
  ];

  return (
    <section id="contato" className="py-20" style={{ backgroundColor: '#003049' }}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2
            className="mb-4"
            style={{
              fontSize: 'clamp(2rem, 4vw, 2.5rem)',
              fontWeight: '700',
              color: 'white',
            }}
          >
            Entre em Contato
          </h2>
          <p className="max-w-2xl mx-auto" style={{ color: '#d1d5db' }}>
            Estamos prontos para atender você e tirar todas as suas dúvidas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Informações de Contato */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <a
                  key={index}
                  href={info.link}
                  target={info.link.startsWith('http') ? '_blank' : undefined}
                  rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-start gap-4 p-6 rounded-xl transition-all hover:scale-105"
                  style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: '#F45B26' }}
                  >
                    <Icon size={24} color="white" />
                  </div>
                  <div>
                    <p className="mb-1" style={{ color: '#FEB21A', fontWeight: '600' }}>
                      {info.title}
                    </p>
                    <p style={{ color: 'white' }}>{info.content}</p>
                  </div>
                </a>
              );
            })}

            {/* Horário de Funcionamento */}
            <div
              className="p-6 rounded-xl"
              style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: '#FEB21A' }}
                >
                  <Clock size={24} style={{ color: '#003049' }} />
                </div>
                <div>
                  <p className="mb-2" style={{ color: '#FEB21A', fontWeight: '600' }}>
                    Horário de Funcionamento
                  </p>
                  <p style={{ color: 'white' }}>Segunda a Sexta: 8h - 20h</p>
                  <p style={{ color: 'white' }}>Sábado: 8h - 14h</p>
                </div>
              </div>
            </div>
          </div>

          {/* Mapa Placeholder */}
          <div className="relative">
            <div
              className="w-full h-full min-h-[400px] rounded-xl overflow-hidden shadow-xl flex items-center justify-center"
              style={{ backgroundColor: '#134686' }}
            >
              <div className="text-center p-8">
                <MapPin size={64} style={{ color: '#FEB21A', margin: '0 auto 1rem' }} />
                <p className="mb-4" style={{ color: 'white', fontWeight: '600', fontSize: '1.25rem' }}>
                  Autoescola Classe A
                </p>
                <p style={{ color: '#d1d5db' }}>
                  R. Vinte e Quatro de Fevereiro, 172 - Centro
                  <br />
                  Elias Fausto - SP, 13350-000
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=R.+Vinte+e+Quatro+de+Fevereiro,+172+Elias+Fausto+SP"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block px-6 py-3 rounded-lg text-white transition-all hover:opacity-90"
                  style={{ backgroundColor: '#F45B26', fontWeight: '600' }}
                >
                  Ver no Mapa
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Final */}
        <div className="mt-16 text-center">
          <div
            className="inline-block p-8 md:p-12 rounded-2xl shadow-2xl max-w-3xl"
            style={{ backgroundColor: '#F45B26' }}
          >
            <h3
              className="mb-4"
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                fontWeight: '700',
                color: 'white',
              }}
            >
              Pronto para conquistar sua CNH?
            </h3>
            <p className="mb-6" style={{ color: 'white' }}>
              Entre em contato agora e dê o primeiro passo rumo à sua habilitação!
            </p>
            <a
              href="https://wa.me/5519974173346"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 rounded-lg bg-white transition-all hover:scale-105"
              style={{ color: '#F45B26', fontWeight: '600' }}
            >
              <MessageCircle size={20} className="inline mr-2" />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
