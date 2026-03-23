import { Link } from 'react-router-dom';
import Button from '../common/Button';

const allProducts = [
  {
    id: 1,
    name: 'Agglomérés de ciment',
    description: 'Blocs de construction résistants et durables pour murs porteurs. Fabriqués avec des matériaux de haute qualité pour garantir une longue durée de vie.',
    icon: '🧱',
    specs: ['Dimensions: 15x20x40 cm', 'Dimensions: 20x20x40 cm', 'Résistance à la compression: 100 bars', 'Poids: 12-15 kg'],
    usage: 'Murs porteurs, fondations, murs de soutènement',
    price: 'Sur devis'
  },
  {
    id: 2,
    name: 'Parpaings',
    description: 'Blocs standards pour tous types de constructions. Idéal pour les murs intérieurs et extérieurs.',
    icon: '🧱',
    specs: ['Dimensions: 10x20x40 cm', 'Dimensions: 15x20x40 cm', 'Dimensions: 20x20x40 cm', 'Résistance: 80 bars'],
    usage: 'Murs intérieurs, extérieurs, cloisons',
    price: 'Sur devis'
  },
  {
    id: 3,
    name: 'Hourdis',
    description: 'Pour planchers et dalles de béton. Assurent une excellente isolation et résistance.',
    icon: '🏗️',
    specs: ['Dimensions: 16x20x50 cm', 'Dimensions: 20x20x50 cm', 'Isolation thermique', 'Résistance: 120 bars'],
    usage: 'Planchers, dalles, toitures terrasses',
    price: 'Sur devis'
  },
  {
    id: 4,
    name: 'Blocs de chaînage',
    description: 'Pour renforcement structurel des murs et poteaux. Garantissent une meilleure stabilité.',
    icon: '🔧',
    specs: ['Dimensions: 10x20x40 cm', 'Dimensions: 15x20x40 cm', 'Renforcement structurel', 'Forme en U'],
    usage: 'Poteaux, chaînages horizontaux et verticaux',
    price: 'Sur devis'
  },
  {
    id: 5,
    name: 'Bordures et Caniveaux',
    description: 'Pour aménagement extérieur, trottoirs et évacuation des eaux.',
    icon: '🛣️',
    specs: ['Bordures T2', 'Bordures T4', 'Caniveaux préfabriqués', 'Grilles d\'évacuation'],
    usage: 'Trottoirs, jardins, voirie',
    price: 'Sur devis'
  },
  {
    id: 6,
    name: 'Pavés et Dalles',
    description: 'Pour revêtement de sol extérieur, terrasses et allées.',
    icon: '🔲',
    specs: ['Pavés autobloquants', 'Dalles 30x30 cm', 'Dalles 40x40 cm', 'Finition lisse ou antidérapante'],
    usage: 'Allées, terrasses, parkings',
    price: 'Sur devis'
  },
];

const Products = () => {
  return (
    <main className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Nos Produits</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez notre gamme complète de matériaux de construction de haute qualité
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition duration-300"
            >
              <div className="h-48 bg-gradient-to-r from-primary/10 to-blue-100 flex items-center justify-center">
                <span className="text-7xl">{product.icon}</span>
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-2 text-gray-800">{product.name}</h2>
                <p className="text-gray-600 mb-4">{product.description}</p>
                
                <div className="mb-4">
                  <h3 className="font-semibold text-gray-800 mb-2">Caractéristiques :</h3>
                  <ul className="space-y-1">
                    {product.specs.map((spec, idx) => (
                      <li key={idx} className="text-gray-600 text-sm flex items-start gap-2">
                        <span className="text-accent mt-1">✓</span> {spec}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-4">
                  <h3 className="font-semibold text-gray-800 mb-1">Utilisation :</h3>
                  <p className="text-gray-600 text-sm">{product.usage}</p>
                </div>

                <div className="flex justify-between items-center mt-4 pt-4 border-t">
                  <span className="text-primary font-bold">{product.price}</span>
                  <Link
                    to="/contact"
                    className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-secondary transition text-sm"
                  >
                    Demander un devis
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-primary/10 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Vous avez un projet ?</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Contactez-nous pour obtenir un devis personnalisé et des conseils techniques adaptés à vos besoins.
          </p>
          <Button variant="primary" href="/contact">
            Demander un devis gratuit
          </Button>
        </div>
      </div>
    </main>
  );
};

export default Products;