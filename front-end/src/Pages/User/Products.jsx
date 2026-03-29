import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Products = () => {
  const [produits, setProduits] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate()

function verifierClient(e,id) {
  e.preventDefault(); // ⛔ نوقف Link من يمشي مباشرة

  const client = localStorage.getItem("client");

  if (!client) {
    navigate("/login");
  } else {
    navigate(`/client/FaireCommande/${id}`);
  }
}

  useEffect(() => {
    fetchProduits();
  }, []);

  const fetchProduits = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        "http://localhost/App/back-end/get_Produits.php"
      );

      // ✅ Correction: S'assurer que les données sont toujours un tableau
      let data = [];
      
      if (res.data) {
        if (Array.isArray(res.data)) {
          data = res.data;
        } else if (typeof res.data === 'object') {
          data = Object.values(res.data);
        }
      }
      
      setProduits(data);
    } catch (error) {
      console.error("Erreur produits:", error);
      setProduits([]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Correction: Vérifier que produits est un tableau avant d'extraire les catégories
  const getCategories = () => {
    if (!Array.isArray(produits) || produits.length === 0) {
      return [{ id: "all", name: "Tous les produits", icon: "📦" }];
    }
    
    const uniqueCategories = [...new Set(produits.map((p) => p.categorie).filter(cat => cat))];
    
    const categoriesWithIcons = uniqueCategories.map(cat => ({
      id: cat,
      name: cat,
      icon: getCategoryIcon(cat)
    }));
    
    return [{ id: "all", name: "Tous les produits", icon: "📦" }, ...categoriesWithIcons];
  };

  // Fonction pour obtenir l'icône selon la catégorie
  function getCategoryIcon(category) {
    const icons = {
      "Hourdis": "🏗️",
      "Agglomérés": "🧱",
      "Béton": "🏭",
      "Treillis Soudé": "🔲",
      "Poutrelles": "📏"
    };
    return icons[category] || "📦";
  }

  // ✅ Correction: Vérifier que produits est un tableau avant de filtrer
  const getFilteredProduits = () => {
    if (!Array.isArray(produits)) return [];
    
    return produits.filter((p) => {
      const matchCategory = activeCategory === "all" || p.categorie === activeCategory;
      const matchSearch = searchTerm === "" ||
        (p.nom && p.nom.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (p.code_produit && p.code_produit.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (p.categorie && p.categorie.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchCategory && matchSearch;
    });
  };

  const filteredProduits = getFilteredProduits();
  const categories = getCategories();

  // Fonction pour formater le prix
  const formatPrice = (price) => {
    if (!price || price === "Sur devis") return "Sur devis";
    return `${parseFloat(price).toFixed(2)} DH`;
  };

  if (loading) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-500">Chargement des produits...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nos Produits
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez notre gamme complète de matériaux de construction de haute qualité
          </p>
        </div>

        {/* Barre de recherche */}
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Rechercher un produit..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                <svg className="h-5 w-5 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Categories Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`
                px-5 py-2.5 rounded-full font-medium transition-all duration-300
                flex items-center space-x-2 shadow-md
                ${activeCategory === cat.id
                  ? "bg-primary text-white scale-105 shadow-lg"
                  : "bg-white text-gray-700 hover:bg-gray-100"
                }
              `}
            >
              <span className="text-lg">{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Products Count */}
        <div className="text-center mb-6">
          <p className="text-gray-500 text-sm">
            {filteredProduits.length} produit(s) trouvé(s)
          </p>
        </div>

        {/* Products Grid */}
        {filteredProduits.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow-md">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Aucun produit trouvé</h3>
            <p className="text-gray-500">Aucun produit ne correspond à votre recherche</p>
            <button
              onClick={() => {
                setSearchTerm("");
                setActiveCategory("all");
              }}
              className="mt-4 text-primary hover:text-accent font-semibold"
            >
              Voir tous les produits
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProduits.map((product) => (
              <div
                key={product.id || Math.random()}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group"
              >
                {/* Image */}
                <div className="h-48 overflow-hidden bg-gray-100 relative">
                  {product.image_principale ? (
                    <img
                      src={`http://localhost/App/back-end/uploads/${product.image_principale}`}
                      alt={product.nom || "Produit"}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://via.placeholder.com/400x300?text=Image+non+disponible";
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-r from-primary/10 to-blue-100">
                      <span className="text-5xl">
                        {categories.find(c => c.id === product.categorie)?.icon || "🏗️"}
                      </span>
                    </div>
                  )}
                  
                  {/* Badge Catégorie */}
                  {product.categorie && (
                    <div className="absolute top-2 left-2">
                      <span className="px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-primary shadow-sm">
                        {product.categorie}
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1">
                    {product.nom || "Produit sans nom"}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {product.description_courte || product.usage || "Produit de qualité supérieure"}
                  </p>
                  
                  {/* Caractéristiques */}
                  {(product.longueur_cm || product.largeur_cm || product.hauteur_cm) && (
                    <div className="flex items-center text-xs text-gray-500 mb-2">
                      <svg className="w-3 h-3 mr-1 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16M8 4v16M16 4v16" />
                      </svg>
                      <span>
                        {product.longueur_cm && `${product.longueur_cm}×`}
                        {product.largeur_cm && `${product.largeur_cm}×`}
                        {product.hauteur_cm && `${product.hauteur_cm} cm`}
                      </span>
                    </div>
                  )}
                  
                  {product.poids_kg && (
                    <div className="flex items-center text-xs text-gray-500 mb-3">
                      <svg className="w-3 h-3 mr-1 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                      </svg>
                      <span>{product.poids_kg} kg</span>
                    </div>
                  )}
                  
                  {/* Prix */}
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                    <span className="text-xl font-bold text-accent">
                      {formatPrice(product.prix_unitaire_ht)}
                    </span>
                    <Link
                                                to="#"
                                                onClick={(e) => verifierClient(e, product.id)}
                                                className="inline-flex items-center text-primary hover:text-accent font-semibold text-sm group-hover:gap-2 transition-all"
                                              >
                                                Demander
                                                <svg
                                                  className="w-4 h-4 ml-1 group-hover:translate-x-1 transition"
                                                  fill="none"
                                                  stroke="currentColor"
                                                  viewBox="0 0 24 24"
                                                >
                                                  <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M9 5l7 7-7 7"
                                                  />
                                                </svg>
                                              </Link>

                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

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
