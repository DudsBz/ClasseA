import { Star, Quote } from 'lucide-react';

export function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Maria Silva',
      role: 'CNH B - 2025',
      text: 'A melhor autoescola da região! Instrutores pacientes e muito profissionais. Passei de primeira na prova prática graças ao excelente ensino.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1680428605711-cbce24bb22f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHlvdW5nJTIwZHJpdmVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc2MzcyMDUxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Carlos Mendes',
      role: 'CNH A - 2026',
      text: 'Ambiente acolhedor e estrutura de primeira. O parcelamento facilitado também ajudou muito. Recomendo de olhos fechados!',
      rating: 5,
      image: 'https://i.pravatar.cc/150?img=13',
    },
    {
      name: 'Ana Paula',
      role: 'CNH B - 2026',
      text: 'Conquistei minha CNH com muita confiança. As aulas são dinâmicas e os carros são novos. Valeu muito a pena!',
      rating: 5,
      image: 'https://i.pravatar.cc/150?img=45',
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
            O que nossos alunos dizem
          </h2>
          <p className="max-w-2xl mx-auto" style={{ color: '#6b7280' }}>
            Veja o depoimento de quem já conquistou a CNH com a Autoescola Classe A.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
            >
              <Quote size={40} style={{ color: '#FEB21A', marginBottom: '1rem' }} />

              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={20} fill="#FEB21A" style={{ color: '#FEB21A' }} />
                ))}
              </div>

              <p className="mb-6 leading-relaxed" style={{ color: '#374151' }}>
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <p style={{ fontWeight: '600', color: '#134686' }}>
                    {testimonial.name}
                  </p>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
