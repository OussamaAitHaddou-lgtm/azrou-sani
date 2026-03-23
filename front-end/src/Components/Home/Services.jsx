const services = [
  {
    title: 'Matériaux de Construction',
    description: 'Agglomérés de ciment, parpaings, hourdis et tous types de blocs de construction.',
    icon: '🧱',
  },
  {
    title: 'Travaux Divers',
    description: 'Maçonnerie générale, rénovation, aménagement et construction sur mesure.',
    icon: '🔨',
  },
  {
    title: 'Conseil Technique',
    description: 'Accompagnement personnalisé pour vos projets de construction.',
    icon: '📐',
  },
];

const Services = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Des solutions complètes pour tous vos besoins en construction
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition duration-300"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;