import { Bike, Car, Truck } from 'lucide-react';

export function CNHTypesSection() {
  const cnhTypes = [
    {
      icon: Bike,
      type: 'CNH A',
      vehicle: 'Motocicletas',
      description: 'Habilitação para conduzir veículos de duas ou três rodas, com ou sem carro lateral.',
      image: 'https://images.unsplash.com/photo-1764605513771-c6a9789a4eb2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwcmlkZXIlMjBsaWNlbnNlfGVufDF8fHx8MTc3NjM3MjA1MHww&ixlib=rb-4.1.0&q=80&w=1080',
      color: '#F45B26',
    },
    {
      icon: Car,
      type: 'CNH B',
      vehicle: 'Automóveis',
      description: 'Habilitação para conduzir veículos de passeio, utilitários e pick-ups leves.',
      image: 'https://images.unsplash.com/photo-1772631300201-b34b1ea7ce1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBzdGVlcmluZyUyMHdoZWVsJTIwbW9kZXJufGVufDF8fHx8MTc3NjM3MjA0OXww&ixlib=rb-4.1.0&q=80&w=1080',
      color: '#134686',
    },
    {
      icon: Truck,
      type: 'CNH C',
      vehicle: 'Caminhões',
      description: 'Habilitação para conduzir veículos de carga, como caminhões e tratores.',
      image: 'https://images.unsplash.com/photo-1760662052295-f84068499a03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpdmVyeSUyMHRydWNrJTIwY29tbWVyY2lhbHxlbnwxfHx8fDE3NzYzMjA0ODF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      color: '#FEB21A',
    },
  ];

  return (
    <section id="cnh" className="py-20" style={{ backgroundColor: '#003049' }}>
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
            Tipos de CNH Disponíveis
          </h2>
          <p className="max-w-2xl mx-auto" style={{ color: '#d1d5db' }}>
            Oferecemos formação completa para diferentes categorias de habilitação.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cnhTypes.map((cnh, index) => {
            const Icon = cnh.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={cnh.image}
                    alt={cnh.vehicle}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute top-4 right-4 w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: cnh.color }}
                  >
                    <Icon size={28} color="white" />
                  </div>
                </div>
                <div className="p-6">
                  <h3
                    className="mb-2"
                    style={{
                      fontSize: '1.5rem',
                      fontWeight: '700',
                      color: cnh.color,
                    }}
                  >
                    {cnh.type}
                  </h3>
                  <p
                    className="mb-4"
                    style={{ color: '#134686', fontWeight: '600' }}
                  >
                    {cnh.vehicle}
                  </p>
                  <p style={{ color: '#6b7280' }}>{cnh.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
