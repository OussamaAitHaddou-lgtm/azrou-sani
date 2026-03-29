import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function ModifierProduit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    categorie_id: "",
    code_produit: "",
    nom: "",
    description_courte: "",
    longueur_cm: "",
    largeur_cm: "",
    hauteur_cm: "",
    poids_kg: "",
    prix_unitaire_ht: "",
    stock_actuel: "",
    image_principale: null,
    image_preview: null,
    image_actuelle: null
  });

  const [categories, setCategories] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeSection, setActiveSection] = useState("general");

  // Charger les catégories et le produit
  useEffect(() => {
    // Fetch categories
    axios.get("http://localhost/App/back-end/get_Categorie.php")
      .then((res) => {
        setCategories(res.data);
      })
      .catch(() => {
        setError("Erreur chargement des catégories");
      });

    // Fetch produit
    axios.get(`http://localhost/App/back-end/get_product_Id.php?id=${id}`)
      .then((res) => {
        const productData = res.data;
        setForm({
          categorie_id: productData.categorie_id || "",
          code_produit: productData.code_produit || "",
          nom: productData.nom || "",
          description_courte: productData.description_courte || "",
          longueur_cm: productData.longueur_cm || "",
          largeur_cm: productData.largeur_cm || "",
          hauteur_cm: productData.hauteur_cm || "",
          poids_kg: productData.poids_kg || "",
          prix_unitaire_ht: productData.prix_unitaire_ht || "",
          stock_actuel: productData.stock_actuel || "",
          image_principale: null,
          image_preview: null,
          image_actuelle: productData.image_principale || null
        });
      })
      .catch(() => setError("Impossible de récupérer le produit"));
  }, [id]);

  // Handle change (text + file)
  const handleChange = (e) => {
    const { name, value, type, files } = e.target;

    if (type === "file") {
      const file = files[0];
      setForm({ 
        ...form, 
        [name]: file,
        image_preview: URL.createObjectURL(file)
      });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!form.nom || !form.code_produit || !form.prix_unitaire_ht) {
      setError("Veuillez remplir tous les champs obligatoires (*)");
      return;
    }

    if (!form.categorie_id) {
      setError("Veuillez sélectionner une catégorie");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    Object.keys(form).forEach((key) => {
      if (key !== "image_preview" && key !== "image_actuelle") {
        formData.append(key, form[key]);
      }
    });
    formData.append("id", id);

    try {
      const res = await axios.post(
        "http://localhost/App/back-end/update_product.php",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (res.data.success) {
        setMessage(res.data.message);
        setTimeout(() => {
          navigate("/admin/MesProduits");
        }, 1500);
      } else {
        setError(res.data.message);
      }
    } catch {
      setError("Erreur serveur. Veuillez réessayer plus tard.");
    } finally {
      setLoading(false);
    }
  };

  const sections = [
    { id: "general", name: "Informations générales", icon: "📋" },
    { id: "dimensions", name: "Dimensions & Caractéristiques", icon: "📏" },
    { id: "prix", name: "Prix & Stock", icon: "💰" },
    { id: "image", name: "Image du produit", icon: "🖼️" }
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Modifier le produit</h1>
        <p className="text-gray-600 mt-1">Modifiez les informations du produit</p>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        {/* Navigation par sections */}
        <div className="border-b border-gray-200 bg-gray-50">
          <div className="flex overflow-x-auto">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`
                  px-6 py-3 font-medium transition duration-200 whitespace-nowrap
                  ${activeSection === section.id
                    ? "border-b-2 border-primary text-primary bg-white"
                    : "text-gray-600 hover:text-gray-800"
                  }
                `}
              >
                <span className="mr-2">{section.icon}</span>
                {section.name}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 md:p-8">
          {/* Messages */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-red-700 text-sm">{error}</span>
              </div>
            </div>
          )}

          {message && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-green-700 text-sm">{message}</span>
              </div>
            </div>
          )}

          {/* Section: Informations générales */}
          {activeSection === "general" && (
            <div className="space-y-5">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Catégorie *
                </label>
                <select
                  name="categorie_id"
                  value={form.categorie_id}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition bg-white"
                >
                  <option value="">Sélectionner une catégorie</option>
                  {categories.length > 0 ? (
                    categories.map((c) => (
                      <option value={c.id} key={c.id}>
                        {c.nom}
                      </option>
                    ))
                  ) : (
                    <option disabled>Chargement des catégories...</option>
                  )}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Code produit *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    name="code_produit"
                    value={form.code_produit}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                    placeholder="Ex: AGC-001"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Nom du produit *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    name="nom"
                    value={form.nom}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                    placeholder="Ex: Aggloméré de ciment"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Description courte
                </label>
                <textarea
                  name="description_courte"
                  value={form.description_courte}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                  placeholder="Description brève du produit..."
                />
              </div>
            </div>
          )}

          {/* Section: Dimensions & Caractéristiques */}
          {activeSection === "dimensions" && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Longueur (cm)
                  </label>
                  <input
                    type="number"
                    name="longueur_cm"
                    value={form.longueur_cm}
                    onChange={handleChange}
                    step="0.1"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                    placeholder="40"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Largeur (cm)
                  </label>
                  <input
                    type="number"
                    name="largeur_cm"
                    value={form.largeur_cm}
                    onChange={handleChange}
                    step="0.1"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                    placeholder="20"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Hauteur (cm)
                  </label>
                  <input
                    type="number"
                    name="hauteur_cm"
                    value={form.hauteur_cm}
                    onChange={handleChange}
                    step="0.1"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                    placeholder="15"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Poids (kg)
                </label>
                <input
                  type="number"
                  name="poids_kg"
                  value={form.poids_kg}
                  onChange={handleChange}
                  step="0.1"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                  placeholder="12.5"
                />
              </div>
            </div>
          )}

          {/* Section: Prix & Stock */}
          {activeSection === "prix" && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Prix unitaire HT (DH) *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <input
                      type="number"
                      name="prix_unitaire_ht"
                      value={form.prix_unitaire_ht}
                      onChange={handleChange}
                      required
                      step="0.01"
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Stock actuel
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                    </div>
                    <input
                      type="number"
                      name="stock_actuel"
                      value={form.stock_actuel}
                      onChange={handleChange}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                      placeholder="0"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Section: Image du produit */}
          {activeSection === "image" && (
            <div className="space-y-5">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Image actuelle
                </label>
                {form.image_actuelle ? (
                  <div className="mb-4">
                    <img
                      src={`http://localhost/App/back-end/uploads/${form.image_actuelle}`}
                      alt="Image actuelle"
                      className="h-40 w-auto object-cover rounded-lg border"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://via.placeholder.com/200x200?text=Image+non+disponible";
                      }}
                    />
                    <p className="text-xs text-gray-500 mt-2">Image actuelle du produit</p>
                  </div>
                ) : (
                  <p className="text-gray-500 mb-4">Aucune image actuelle</p>
                )}
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Nouvelle image (optionnel)
                </label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-primary transition">
                  <div className="space-y-1 text-center">
                    {form.image_preview ? (
                      <div className="relative">
                        <img
                          src={form.image_preview}
                          alt="Aperçu"
                          className="mx-auto h-48 w-auto object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => setForm({ ...form, image_principale: null, image_preview: null })}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <>
                        <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                          <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <div className="flex text-sm text-gray-600">
                          <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-accent focus-within:outline-none">
                            <span>Changer l'image</span>
                            <input
                              id="file-upload"
                              name="image_principale"
                              type="file"
                              className="sr-only"
                              onChange={handleChange}
                              accept="image/*"
                            />
                          </label>
                          <p className="pl-1">ou glisser-déposer</p>
                        </div>
                        <p className="text-xs text-gray-500">PNG, JPG, GIF jusqu'à 10MB</p>
                      </>
                    )}
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Laissez vide pour conserver l'image actuelle
                </p>
              </div>
            </div>
          )}

          {/* Boutons de soumission */}
          <div className="flex flex-col sm:flex-row gap-4 pt-8 mt-6 border-t border-gray-200">
            <button
              type="submit"
              disabled={loading}
              className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-secondary transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Mise à jour...
                </span>
              ) : (
                'Mettre à jour le produit'
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition duration-300"
            >
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ModifierProduit;