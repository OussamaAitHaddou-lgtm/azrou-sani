import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const MesCommandes = () => {
  const [commandes, setCommandes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchCommandes();
  }, []);

  const fetchCommandes = async () => {
    try {
      const response = await axios.get('http://localhost/App/back-end/user/get_orders.php');
      console.log("=====>",response.data)
      return;
      setCommandes(response.data.orders);
    } catch (error) {
      // Données de démonstration
      setCommandes([
        { id: 'CMD-001', date: '2024-03-20', total: 12500, statut: 'Livrée', produits: 3 },
        { id: 'CMD-002', date: '2024-03-15', total: 8900, statut: 'En cours', produits: 2 },
        { id: 'CMD-003', date: '2024-03-10', total: 15000, statut: 'En attente', produits: 5 }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (statut) => {
    switch(statut) {
      case 'Livrée': return 'bg-green-100 text-green-800';
      case 'En cours': return 'bg-blue-100 text-blue-800';
      case 'En attente': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredCommandes = filter === 'all' 
    ? commandes 
    : commandes.filter(c => c.statut === filter);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Mes Commandes</h1>

      {/* Filtres */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg transition ${filter === 'all' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          Toutes
        </button>
        <button
          onClick={() => setFilter('En cours')}
          className={`px-4 py-2 rounded-lg transition ${filter === 'En cours' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          En cours
        </button>
        <button
          onClick={() => setFilter('Livrée')}
          className={`px-4 py-2 rounded-lg transition ${filter === 'Livrée' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          Livrées
        </button>
        <button
          onClick={() => setFilter('En attente')}
          className={`px-4 py-2 rounded-lg transition ${filter === 'En attente' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          En attente
        </button>
      </div>

      {filteredCommandes.length === 0 ? (
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <p className="text-gray-500">Aucune commande trouvée</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredCommandes.map((commande) => (
            <div key={commande.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
              <div className="flex flex-wrap justify-between items-start">
                <div>
                  <p className="text-sm text-gray-500">N° Commande</p>
                  <p className="text-lg font-bold text-gray-800">{commande.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Date</p>
                  <p className="text-gray-800">{new Date(commande.date).toLocaleDateString('fr-FR')}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total</p>
                  <p className="text-lg font-bold text-accent">{commande.total.toLocaleString()} DH</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Statut</p>
                  <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(commande.statut)}`}>
                    {commande.statut}
                  </span>
                </div>
                <div>
                  <Link
                    to={`/user/commande/${commande.id}`}
                    className="text-primary hover:text-accent font-semibold"
                  >
                    Voir détails →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MesCommandes;