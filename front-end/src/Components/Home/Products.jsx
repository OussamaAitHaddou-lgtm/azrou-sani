import { Link } from 'react-router-dom';

const Products = () => {
  // Les vraies catégories de produits avec images
  const categories = [
    {
      id: 'hourdis',
      name: 'Hourdis',
      icon: '🏗️',
      description: 'Pour planchers et dalles de béton',
      products: ['Hourdis 8', 'Hourdis 12', 'Hourdis 15', 'Hourdis 20', 'Hourdis 25'],
      image: '/images/hourdis.jpg',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'agglomeres',
      name: 'Agglomérés',
      icon: '🧱',
      description: 'Blocs de construction résistants et durables',
      products: ['Agglos 7', 'Agglos 10', 'Agglos 15', 'Agglos 20'],
      image: '/images/agglomeres.jpg',
      color: 'from-orange-500 to-orange-600'
    },
    {
      id: 'beton',
      name: 'Béton',
      icon: '🏭',
      description: 'Béton prêt à l\'emploi pour tous vos projets',
      products: ['Béton B10', 'Béton B15', 'Béton B20', 'Béton B25', 'Béton B30'],
      image: '/images/beton.jpg',
      color: 'from-gray-500 to-gray-600'
    },
    {
      id: 'treillis',
      name: 'Treillis Soudé',
      icon: '🔲',
      description: 'Renforcement pour dalles et planchers',
      products: ['Panneau Treillis Soudé'],
      image: '/images/treillis.jpg',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'poutrelles',
      name: 'Poutrelles',
      icon: '📏',
      description: 'Pour planchers et structures en béton armé',
      products: ['Poutrelle P12', 'Poutrelle P15', 'Poutrelle P20', 'Poutrelle P25'],
      image: '/images/poutrelles.jpg',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos Produits</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Des matériaux de qualité supérieure pour tous vos projets de construction
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/produits?categorie=${category.id}`}
              className="group"
            >
              <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                {/* Image */}
                <div className="h-40 overflow-hidden">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = `<div class="bg-gradient-to-r ${category.color} h-40 flex items-center justify-center"><span class="text-5xl">${category.icon}</span></div>`;
                    }}
                  />
                </div>
                
                {/* Content */}
                <div className="p-5 text-center">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{category.name}</h3>
                  <p className="text-gray-500 text-sm mb-3">{category.description}</p>
                  <p className="text-primary text-sm font-medium mb-3">
                    {category.products.length} produit(s)
                  </p>
                  <div className="inline-flex items-center text-primary group-hover:text-accent font-semibold text-sm">
                    Découvrir
                    <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            to="/produits"
            className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-secondary transition duration-300 shadow-md hover:shadow-lg"
          >
            Voir tous nos produits
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;