import Button from '../common/Button';

const About = () => {
  return (
    <main className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">À propos d'Azrou Sani</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Votre partenaire de confiance dans le domaine de la construction et des matériaux
          </p>
        </div>

        {/* Company Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Notre Histoire</h2>
            <p className="text-gray-600 mb-4">
              Azrou Sani est une entreprise marocaine spécialisée dans la fabrication d'agglomérés de ciment 
              et divers articles de matériaux de construction. Basée à Azrou, nous servons toute la région 
              et au-delà depuis plusieurs années.
            </p>
            <p className="text-gray-600 mb-4">
              Forts de notre expérience et de notre savoir-faire, nous nous engageons à fournir des matériaux 
              de qualité supérieure et des services de construction fiables à nos clients.
            </p>
            <p className="text-gray-600">
              Notre mission est de contribuer au développement du secteur de la construction au Maroc en 
              offrant des produits durables, des services professionnels et un accompagnement personnalisé.
            </p>
          </div>
          <div className="bg-gradient-to-r from-primary/10 to-blue-100 rounded-2xl p-8 flex items-center justify-center">
            <div className="text-center">
              <span className="text-8xl block mb-4">🏗️</span>
              <p className="text-gray-700 font-semibold">Des matériaux de qualité pour construire l'avenir</p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">Nos Valeurs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <span className="text-4xl block mb-3">⭐</span>
              <h3 className="font-semibold text-lg mb-2">Qualité</h3>
              <p className="text-gray-600 text-sm">Des matériaux conformes aux normes et une fabrication rigoureuse</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <span className="text-4xl block mb-3">🤝</span>
              <h3 className="font-semibold text-lg mb-2">Confiance</h3>
              <p className="text-gray-600 text-sm">Une relation de confiance durable avec nos clients</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <span className="text-4xl block mb-3">💡</span>
              <h3 className="font-semibold text-lg mb-2">Innovation</h3>
              <p className="text-gray-600 text-sm">Des solutions adaptées aux besoins modernes de construction</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-primary text-white rounded-2xl p-8 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">500+</div>
              <p className="text-white/80">Projets réalisés</p>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">100+</div>
              <p className="text-white/80">Clients satisfaits</p>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">10+</div>
              <p className="text-white/80">Années d'expérience</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Vous avez un projet ?</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Faites confiance à notre expertise pour la réalisation de vos projets de construction.
          </p>
          <Button variant="primary" href="/contact">
            Contactez-nous
          </Button>
        </div>
      </div>
    </main>
  );
};

export default About;