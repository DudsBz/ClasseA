import { CheckCircle2, Target, Shield } from 'lucide-react';

export function AboutSection() {
  const stats = [
    { value: '15+', label: 'Anos de Experiência' },
    { value: '10.000+', label: 'Alunos Formados' },
    { value: '95%', label: 'Taxa de Aprovação' },
  ];

  const values = [
    {
      icon: Target,
      title: 'Excelência no Ensino',
      description: 'Metodologia comprovada e instrutores altamente capacitados.',
    },
    {
      icon: Shield,
      title: 'Segurança em Primeiro Lugar',
      description: 'Frota moderna e manutenção rigorosa de todos os veículos.',
    },
    {
      icon: CheckCircle2,
      title: 'Compromisso com Resultados',
      description: 'Acompanhamento personalizado até sua aprovação final.',
    },
  ];

  return (
    <section id="sobre" className="py-20" style={{ backgroundColor: 'white' }}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Imagem */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1638870691071-1dfd98a79f1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkcml2aW5nJTIwaW5zdHJ1Y3RvciUyMHRlYWNoaW5nfGVufDF8fHx8MTc3NjI3MjgyMHww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Instrutor profissional"
              className="rounded-xl shadow-2xl w-full"
            />
            <div
              className="absolute -bottom-6 -right-6 p-6 rounded-xl shadow-xl"
              style={{ backgroundColor: '#F45B26' }}
            >
              <p className="text-white text-center" style={{ fontWeight: '700', fontSize: '2rem' }}>
                95%
              </p>
              <p className="text-white text-center" style={{ fontWeight: '600' }}>
                Aprovação
              </p>
            </div>
          </div>

          {/* Conteúdo */}
          <div>
            <h2
              className="mb-6"
              style={{
                fontSize: 'clamp(2rem, 4vw, 2.5rem)',
                fontWeight: '700',
                color: '#134686',
              }}
            >
              Sobre a Autoescola Classe A
            </h2>
            <p className="mb-8 leading-relaxed" style={{ color: '#6b7280' }}>
              Com mais de 15 anos de experiência, somos referência em formação de condutores.
              Nossa missão é proporcionar ensino de qualidade, segurança e confiança para
              que você conquiste sua habilitação com tranquilidade.
            </p>

            {/* Estatísticas */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <p
                    style={{
                      fontSize: '2rem',
                      fontWeight: '700',
                      color: '#F45B26',
                    }}
                  >
                    {stat.value}
                  </p>
                  <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Valores */}
            <div className="space-y-4">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div key={index} className="flex gap-4">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: '#FEB21A' }}
                    >
                      <Icon size={24} style={{ color: '#003049' }} />
                    </div>
                    <div>
                      <h4 className="mb-1" style={{ color: '#134686', fontWeight: '600' }}>
                        {value.title}
                      </h4>
                      <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                        {value.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
