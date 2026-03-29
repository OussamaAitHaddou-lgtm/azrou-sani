import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function FaireCommande() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [produit, setProduit] = useState(null);
  const [quantite, setQuantite] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const client = JSON.parse(localStorage.getItem("client"));

  useEffect(() => {
    axios
      .get(`http://localhost/App/back-end/getProduitById.php?id=${id}`)
      .then((res) => setProduit(res.data))
      .catch((err) => {
        console.log(err);
        setError("Impossible de charger le produit");
      });
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    if (!client) {
      setError("Veuillez vous connecter pour passer une commande");
      setLoading(false);
      return;
    }

    if (quantite < 1) {
      setError("La quantité doit être au moins 1");
      setLoading(false);
      return;
    }

    if (produit && quantite > produit.stock_actuel) {
      setError(`Stock insuffisant. Stock disponible: ${produit.stock_actuel} unités`);
      setLoading(false);
      return;
    }

    axios.post("http://localhost/App/back-end/createCommande.php", {
      produit_id: id,
      user_id: client.id,
      quantite: quantite
    })
    .then(res => {
      if (res.data.success) {
        setMessage(res.data.message);
        setTimeout(() => {
          navigate("/mes-commandes");
        }, 2000);
      } else {
        setError(res.data.message);
      }
    })
    .catch(err => {
      console.log(err);
      setError("Erreur serveur. Veuillez réessayer plus tard.");
    })
    .finally(() => setLoading(false));
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value >= 1) {
      setQuantite(value);
    }
  };

  const incrementQuantity = () => {
    if (produit && quantite < produit.stock_actuel) {
      setQuantite(quantite + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantite > 1) {
      setQuantite(quantite - 1);
    }
  };

  if (!produit) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-500">Chargement du produit...</p>
        </div>
      </div>
    );
  }

  const prixTotal = produit.prix_unitaire_ht * quantite;
  const stockDisponible = produit.stock_actuel;
  const stockStatus = stockDisponible > 10 ? "success" : stockDisponible > 0 ? "warning" : "danger";
  const stockText = stockDisponible > 10 ? "Stock disponible" : stockDisponible > 0 ? "Stock limité" : "Rupture de stock";

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link to="/produits" className="inline-flex items-center text-primary hover:text-accent mb-4">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Retour aux produits
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Passer une commande</h1>
          <p className="text-gray-600 mt-2">Complétez les informations ci-dessous pour finaliser votre commande</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulaire de commande */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-800">Détails de la commande</h2>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Messages */}
                {error && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-red-700 text-sm">{error}</span>
                    </div>
                  </div>
                )}

                {message && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-green-700 text-sm">{message}</span>
                    </div>
                  </div>
                )}

                {/* Informations client */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-800 mb-3">Informations client</h3>
                  <div className="space-y-2">
                    <div className="flex items-center text-gray-600">
                      <svg className="w-5 h-5 mr-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span>{client?.nom || "Client non connecté"}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <svg className="w-5 h-5 mr-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span>{client?.email || "Non renseigné"}</span>
                    </div>
                    {client?.telephone && (
                      <div className="flex items-center text-gray-600">
                        <svg className="w-5 h-5 mr-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <span>{client.telephone}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Quantité */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Quantité
                  </label>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={decrementQuantity}
                      disabled={quantite <= 1}
                      className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </button>
                    <input
                      type="number"
                      min="1"
                      max={produit.stock_actuel}
                      value={quantite}
                      onChange={handleQuantityChange}
                      className="w-24 text-center py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                    />
                    <button
                      type="button"
                      onClick={incrementQuantity}
                      disabled={quantite >= produit.stock_actuel}
                      className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Stock disponible: {produit.stock_actuel} unités
                  </p>
                </div>

                {/* Prix total */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Prix unitaire</span>
                    <span className="font-semibold">{produit.prix_unitaire_ht} DH</span>
                  </div>
                  <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-200">
                    <span className="text-gray-600 font-semibold">Total TTC</span>
                    <span className="text-2xl font-bold text-accent">{prixTotal.toFixed(2)} DH</span>
                  </div>
                </div>

                {/* Bouton de confirmation */}
                <button
                  type="submit"
                  disabled={loading || !client}
                  className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-secondary transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Confirmation en cours...
                    </span>
                  ) : (
                    'Confirmer la commande'
                  )}
                </button>

                {!client && (
                  <p className="text-center text-sm text-red-500">
                    Veuillez vous connecter pour passer une commande
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Résumé produit */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden sticky top-24">
              <div className="bg-gradient-to-r from-primary to-blue-800 p-4 text-white">
                <h3 className="font-bold text-lg">Résumé du produit</h3>
              </div>
              
              <div className="p-6">
                {/* Image du produit */}
                <div className="h-40 bg-gray-100 rounded-lg overflow-hidden mb-4">
                  {produit.image_principale ? (
                    <img
                      src={`http://localhost/App/back-end/uploads/${produit.image_principale}`}
                      alt={produit.nom}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://via.placeholder.com/200x200?text=Image+non+disponible";
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-r from-primary/10 to-blue-100">
                      <span className="text-4xl">🏗️</span>
                    </div>
                  )}
                </div>

                <h4 className="text-lg font-bold text-gray-800 mb-2">{produit.nom}</h4>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {produit.description_courte || "Produit de qualité supérieure"}
                </p>

                {/* Caractéristiques */}
                <div className="space-y-2 text-sm">
                  {produit.code_produit && (
                    <div className="flex justify-between">
                      <span className="text-gray-500">Code produit</span>
                      <span className="font-medium">{produit.code_produit}</span>
                    </div>
                  )}
                  {produit.longueur_cm && (
                    <div className="flex justify-between">
                      <span className="text-gray-500">Dimensions</span>
                      <span className="font-medium">
                        {produit.longueur_cm}×{produit.largeur_cm}×{produit.hauteur_cm} cm
                      </span>
                    </div>
                  )}
                  {produit.poids_kg && (
                    <div className="flex justify-between">
                      <span className="text-gray-500">Poids</span>
                      <span className="font-medium">{produit.poids_kg} kg</span>
                    </div>
                  )}
                </div>

                {/* Stock status */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Disponibilité</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      stockStatus === "success" ? "bg-green-100 text-green-800" :
                      stockStatus === "warning" ? "bg-yellow-100 text-yellow-800" :
                      "bg-red-100 text-red-800"
                    }`}>
                      {stockText}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FaireCommande;