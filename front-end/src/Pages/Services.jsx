import Button from '../common/Button';

const servicesList = [
  {
    id: 1,
    title: 'Fabrication de Matériaux',
    description: 'Nous fabriquons des matériaux de construction de haute qualité selon les normes marocaines.',
    icon: '🏭',
    details: [
      'Agglomérés de ciment toutes dimensions',
      'Parpaings standards et spéciaux',
      'Hourdis pour planchers',
      'Blocs de chaînage',
      'Bordures et caniveaux',
      'Pavés et dalles'
    ]
  },
  {
    id: 2,
    title: 'Travaux de Maçonnerie',
    description: 'Notre équipe expérimentée réalise tous types de travaux de maçonnerie.',
    icon: '🔨',
    details: [
      'Construction de murs porteurs',
      'Fondations et semelles',
      'Élévation de structures',
      'Rénovation et réhabilitation',
      'Enduits et crépis',
      'Ragréage et chapes'
    ]
  },
  {
    id: 3,
    title: 'Aménagement Extérieur',
    description: 'Aménagez vos espaces extérieurs avec nos solutions sur mesure.',
    icon: '🌳',
    details: [
      'Terrasses et patios',
      'Allées et parkings',
      'Murs de soutènement',
      'Bordures de jardin',
      'Caniveaux et drainage',
      'Espaces verts'
    ]
  },
  {
    id: 4,
    title: 'Conseil et Expertise',
    description: 'Nous vous accompagnons dans la réalisation de vos projets.',
    icon: '📋',
    details: [
      'Études de faisabilité',
      'Calcul de quantitatif',
      'Devis personnalisés',
      'Suivi de chantier',
      'Conseils techniques',
      'Respect des délais'
    ]
  },
];

const Services = () => {
  return (
    <main className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Nos Services</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Une gamme complète de services pour répondre à tous vos besoins en construction
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {servicesList.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition duration-300"
            >
              <div className="p-8">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-5xl">{service.icon}</span>
                  <h2 className="text-2xl font-bold text-gray-800">{service.title}</h2>
                </div>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.details.map((detail, idx) => (
                    <li key={idx} className="text-gray-600 flex items-center gap-2">
                      <span className="text-accent">✓</span> {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="bg-gray-100 rounded-2xl p-8 mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">Notre Processus de Travail</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h3 className="font-semibold mb-2">Consultation</h3>
              <p className="text-gray-600 text-sm">Étude de votre projet et de vos besoins</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="font-semibold mb-2">Devis</h3>
              <p className="text-gray-600 text-sm">Proposition détaillée et devis personnalisé</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="font-semibold mb-2">Réalisation</h3>
              <p className="text-gray-600 text-sm">Exécution des travaux avec suivi qualité</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">4</div>
              <h3 className="font-semibold mb-2">Livraison</h3>
              <p className="text-gray-600 text-sm">Remise du projet et satisfaction client</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-primary to-blue-800 rounded-2xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Prêt à réaliser votre projet ?</h2>
          <p className="mb-6 max-w-2xl mx-auto">
            Contactez-nous dès aujourd'hui pour discuter de vos besoins et obtenir un devis gratuit.
          </p>
          <Button variant="outline" href="/contact">
            Nous contacter
          </Button>
        </div>
      </div>
    </main>
  );
};

export default Services;