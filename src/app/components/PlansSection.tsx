import { Check, Star } from 'lucide-react';

export function PlansSection() {
  const plans = [
    {
      name: 'Básico',
      subtitle: 'Ideal para começar',
      price: 'Consulte',
      features: [
        'Aulas teóricas completas',
        '20 aulas práticas',
        'Material didático incluso',
        'Suporte durante o curso',
      ],
      popular: false,
      color: '#134686',
    },
    {
      name: 'Completo',
      subtitle: 'Mais escolhido',
      price: 'Consulte',
      features: [
        'Aulas teóricas completas',
        '30 aulas práticas',
        'Material didático premium',
        'Suporte durante todo processo',
        'Simulados extras',
        'Aulas de reciclagem grátis',
      ],
      popular: true,
      color: '#F45B26',
    },
    {
      name: 'Premium',
      subtitle: 'Experiência completa',
      price: 'Consulte',
      features: [
        'Aulas teóricas VIP',
        '40 aulas práticas',
        'Material didático exclusivo',
        'Suporte 24/7',
        'Simulados ilimitados',
        'Aulas em horários flexíveis',
        'Veículos de última geração',
      ],
      popular: false,
      color: '#FEB21A',
    },
  ];

  return (
    <section id="planos" className="py-20" style={{ backgroundColor: '#f9fafb' }}>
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
            Escolha o Plano Ideal
          </h2>
          <p className="max-w-2xl mx-auto" style={{ color: '#6b7280' }}>
            Oferecemos planos flexíveis com parcelamento facilitado para atender suas necessidades.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all hover:-translate-y-2 hover:shadow-2xl ${
                plan.popular ? 'ring-4 ring-opacity-50' : ''
              }`}
              style={
                plan.popular
                  ? { ringColor: plan.color, transform: 'scale(1.05)' }
                  : {}
              }
            >
              {plan.popular && (
                <div
                  className="py-2 text-center text-white flex items-center justify-center gap-2"
                  style={{ backgroundColor: plan.color }}
                >
                  <Star size={16} fill="white" />
                  <span style={{ fontWeight: '600' }}>MAIS POPULAR</span>
                </div>
              )}

              <div className="p-8">
                <h3
                  className="mb-1"
                  style={{
                    fontSize: '1.75rem',
                    fontWeight: '700',
                    color: plan.color,
                  }}
                >
                  {plan.name}
                </h3>
                <p className="mb-4" style={{ color: '#6b7280' }}>
                  {plan.subtitle}
                </p>

                <div className="mb-6">
                  <p
                    style={{
                      fontSize: '2rem',
                      fontWeight: '700',
                      color: '#134686',
                    }}
                  >
                    {plan.price}
                  </p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ backgroundColor: plan.color }}
                      >
                        <Check size={14} color="white" />
                      </div>
                      <span style={{ color: '#374151' }}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className="w-full py-3 rounded-lg text-white transition-all hover:opacity-90 hover:scale-105"
                  style={{
                    backgroundColor: plan.color,
                    fontWeight: '600',
                  }}
                >
                  Escolher Plano
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
