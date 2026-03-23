import { Link } from 'react-router-dom';

const products = [
  {
    name: 'Agglomérés de ciment',
    description: 'Blocs de construction résistants et durables pour murs porteurs.',
    image: '/images/agglomeres.jpg',
  },
  {
    name: 'Parpaings',
    description: 'Blocs standards pour tous types de constructions.',
    image: '/images/parpaings.jpg',
  },
  {
    name: 'Hourdis',
    description: 'Pour planchers et dalles de béton.',
    image: '/images/hourdis.jpg',
  },
];

const Products = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos Produits</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Des matériaux de qualité supérieure pour vos projets
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition duration-300"
            >
              <div className="h-48 bg-gray-300 flex items-center justify-center">
                <span className="text-4xl">🏗️</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <Link
                  to="/produits"
                  className="text-primary hover:text-accent font-semibold"
                >
                  En savoir plus →
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/produits"
            className="inline-block bg-primary text-white px-6 py-3 rounded-lg hover:bg-secondary transition duration-300"
          >
            Voir tous nos produits
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;