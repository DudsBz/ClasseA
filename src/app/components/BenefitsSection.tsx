import { Award, TrendingUp, CreditCard, Users } from 'lucide-react';

export function BenefitsSection() {
  const benefits = [
    {
      icon: Users,
      title: 'Instrutores Qualificados',
      description: 'Profissionais experientes e credenciados prontos para ensinar com paciência e didática.',
    },
    {
      icon: TrendingUp,
      title: 'Alto Índice de Aprovação',
      description: 'Nossos alunos alcançam excelentes taxas de aprovação nas provas teóricas e práticas.',
    },
    {
      icon: CreditCard,
      title: 'Parcelamento Facilitado',
      description: 'Condições especiais de pagamento para facilitar sua entrada na autoescola.',
    },
    {
      icon: Award,
      title: 'Atendimento Personalizado',
      description: 'Acompanhamento individual e suporte em todas as etapas do processo de habilitação.',
    },
  ];

  return (
    <section className="py-20" style={{ backgroundColor: '#f9fafb' }}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2
            className="mb-4"
            style={{
              fontSize: 'clamp(2rem, 4vw, 2.5rem)',
              fontWeight: '700',
              color: '#134686',
            }}
          >
            Por que escolher a Classe A?
          </h2>
          <p className="max-w-2xl mx-auto" style={{ color: '#6b7280' }}>
            Oferecemos uma experiência completa e de qualidade para você conquistar sua habilitação com segurança.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ backgroundColor: '#FEB21A' }}
                >
                  <Icon size={32} style={{ color: '#003049' }} />
                </div>
                <h3 className="mb-3" style={{ color: '#134686', fontWeight: '600' }}>
                  {benefit.title}
                </h3>
                <p style={{ color: '#6b7280' }}>{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
