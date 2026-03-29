import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function MesProduits() {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchProduits();
  }, []);

  const fetchProduits = async () => {
    try {
      const res = await axios.get("http://localhost/App/back-end/MesProduits.php");
      setProduits(res.data);
      // Extraire les catégories uniques
      const uniqueCategories = [...new Set(res.data.map(p => p.categorie_nom || p.categorie_id))];
      setCategories(uniqueCategories);
    } catch (error) {
      console.error("Erreur:", error);
      setProduits([]);
    } finally {
      setLoading(false);
    }
  };


  const handleDelete = async (id) => {
  if (window.confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")) {
    try {
      const res = await axios.delete(`http://localhost/App/back-end/delete_product.php?id=${id}`);
      console.log(res.data)
      if (res.data.success) {
        alert(res.data.message);
        fetchProduits(); 
      } else {
        alert(res.data.message);
      }
    } catch (error) {
      alert("Erreur lors de la suppression");
      console.error(error);
    }
  }
};


  const filteredProduits = produits.filter(produit => {
    const matchesSearch = searchTerm === "" ||
      produit.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      produit.code_produit?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || 
      (produit.categorie_nom === selectedCategory || produit.categorie_id === selectedCategory);
    return matchesSearch && matchesCategory;
  });

  const getStockStatus = (stock) => {
    if (stock > 50) return { text: "Stock élevé", color: "bg-green-100 text-green-800", icon: "✅" };
    if (stock > 10) return { text: "Stock moyen", color: "bg-yellow-100 text-yellow-800", icon: "⚠️" };
    return { text: "Stock faible", color: "bg-red-100 text-red-800", icon: "🔴" };
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-500">Chargement des produits...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Mes Produits</h1>
            <p className="text-gray-600 mt-1">Gérez votre catalogue de produits</p>
          </div>
          <Link
            to="/admin/ajouter-produit"
            className="bg-accent text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition flex items-center space-x-2 shadow-md"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>Ajouter un produit</span>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-primary">
          <p className="text-gray-500 text-sm">Total produits</p>
          <p className="text-2xl font-bold text-gray-800">{produits.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-green-500">
          <p className="text-gray-500 text-sm">En stock</p>
          <p className="text-2xl font-bold text-green-600">
            {produits.filter(p => p.stock_actuel > 0).length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-yellow-500">
          <p className="text-gray-500 text-sm">Stock faible</p>
          <p className="text-2xl font-bold text-yellow-600">
            {produits.filter(p => p.stock_actuel <= 10 && p.stock_actuel > 0).length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-red-500">
          <p className="text-gray-500 text-sm">Rupture</p>
          <p className="text-2xl font-bold text-red-600">
            {produits.filter(p => p.stock_actuel === 0).length}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Rechercher par nom ou code..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary bg-white"
            >
              <option value="all">Toutes les catégories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProduits.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Aucun produit trouvé</h3>
          <p className="text-gray-500 mb-4">Commencez par ajouter votre premier produit</p>
          <Link
            to="/admin/ajouter-produit"
            className="inline-block bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary transition"
          >
            Ajouter un produit
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProduits.map((produit) => {
            const stockStatus = getStockStatus(produit.stock_actuel);
            return (
              <div
                key={produit.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group"
              >
                {/* Image */}
                <div className="h-48 overflow-hidden bg-gray-100 relative">
                  {produit.image_principale ? (
                    <img
                      src={`http://localhost/App/back-end/uploads/${produit.image_principale}`}
                      alt={produit.nom}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = `<div class="w-full h-full flex items-center justify-center bg-gradient-to-r from-primary/10 to-blue-100"><span class="text-5xl">🏗️</span></div>`;
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-r from-primary/10 to-blue-100">
                      <span className="text-5xl">🏗️</span>
                    </div>
                  )}
                  {/* Stock Badge */}
                  <div className="absolute top-2 right-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${stockStatus.color}`}>
                      {stockStatus.icon} {stockStatus.text}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-xs text-gray-500">{produit.code_produit}</p>
                      <h3 className="text-lg font-bold text-gray-800">{produit.nom}</h3>
                    </div>
                    <span className="text-xl font-bold text-accent">
                      {produit.prix_unitaire_ht} DH
                    </span>
                  </div>

                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {produit.description_courte || "Aucune description"}
                  </p>

                  {/* Category */}
                  {produit.categorie_nom && (
                    <div className="mb-3">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                        <span className="mr-1">📁</span> {produit.categorie_nom}
                      </span>
                    </div>
                  )}

                  {/* Stock Info */}
                  <div className="flex items-center justify-between text-sm mb-4">
                    <div className="flex items-center text-gray-600">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                      <span>Stock: <strong>{produit.stock_actuel}</strong> unités</span>
                    </div>
                    {produit.stock_minimum && (
                      <div className="text-gray-500 text-xs">
                        Min: {produit.stock_minimum}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-3 border-t border-gray-100">
                    <Link
                      to={`/admin/modifier-produit/${produit.id}`}
                      className="flex-1 text-center bg-primary text-white px-3 py-2 rounded-lg hover:bg-secondary transition text-sm"
                    >
                      Modifier
                    </Link>
                    <button
                      onClick={() => handleDelete(produit.id)}
                      className="flex-1 text-center border border-red-500 text-red-500 px-3 py-2 rounded-lg hover:bg-red-500 hover:text-white transition text-sm"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MesProduits;
