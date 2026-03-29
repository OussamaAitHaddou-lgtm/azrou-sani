import { useEffect, useState } from "react";
import axios from "axios";

function VoirCommandes() {

  const [commandes, setCommandes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchCommandes();
  }, []);

  const fetchCommandes = async () => {
    try {
      const res = await axios.get("http://localhost/App/back-end/VoirCommandes.php");

      console.log("DATA BACKEND:", res.data);

      // 🔥 حماية مهمة: نتأكد أنه Array
      const data = Array.isArray(res.data)
        ? res.data
        : Object.values(res.data || {});

      setCommandes(data);

    } catch (error) {
      console.error("Erreur fetch commandes:", error);
      setCommandes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer cette commande ?")) {
      try {
        await axios.delete(
          `http://localhost/App/back-end/delete_commande.php?id=${id}`
        );
        fetchCommandes();
      } catch (error) {
        alert("Erreur lors de la suppression");
      }
    }
  };

  // 🔥 حماية filter
  const commandesArray = Array.isArray(commandes) ? commandes : [];

  const filteredCommandes = commandesArray.filter((c) =>
    (c.produit_nom || "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase()) ||
    (c.client_nom || "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <p className="text-center mt-10 text-lg">
        Chargement des commandes...
      </p>
    );
  }

  return (
    <div className="p-6">

      <h2 className="text-2xl font-bold mb-4">
        Mes Commandes
      </h2>

      <input
        type="text"
        placeholder="Rechercher par produit ou client..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="mb-4 p-2 border rounded w-full"
      />

      {filteredCommandes.length === 0 ? (
        <p className="text-gray-500">
          Aucune commande trouvée.
        </p>
      ) : (
        <table className="w-full border-collapse shadow-md bg-white">

          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Produit</th>
              <th className="border px-4 py-2">Client</th>
              <th className="border px-4 py-2">Quantité</th>
              <th className="border px-4 py-2">Prix Total</th>
              <th className="border px-4 py-2">Date</th>
              <th className="border px-4 py-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredCommandes.map((c) => (
              <tr key={c.id} className="text-center hover:bg-gray-50">

                <td className="border px-4 py-2">
                  {c.produit_nom}
                </td>

                <td className="border px-4 py-2">
                  {c.client_nom}
                </td>

                <td className="border px-4 py-2">
                  {c.quantite}
                </td>

                <td className="border px-4 py-2">
                  {c.prix_total} DH
                </td>

                <td className="border px-4 py-2">
                  {c.date_commande
                    ? new Date(c.date_commande).toLocaleString()
                    : ""}
                </td>

                <td className="border px-4 py-2">
                  <button
                    onClick={() => handleDelete(c.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Supprimer
                  </button>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      )}
    </div>
  );
}

export default VoirCommandes;

