import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const UserDashboard = () => {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    commandes: 0,
    enCours: 0,
    livrees: 0,
    devis: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('client') || '{}');
    setUser(userData);
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost/App/back-end/user/dashboard_stats.php');
      setStats(response.data.stats);
      setRecentOrders(response.data.recentOrders);
    } catch (error) {
      // Données de démonstration
      setStats({
        commandes: 5,
        enCours: 2,
        livrees: 3,
        devis: 1
      });
      setRecentOrders([
        { id: 'CMD-001', date: '2024-03-20', total: 12500, statut: 'Livrée' },
        { id: 'CMD-002', date: '2024-03-15', total: 8900, statut: 'En cours' },
        { id: 'CMD-003', date: '2024-03-10', total: 15000, statut: 'Livrée' }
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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-500">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-blue-800 rounded-2xl p-6 text-white mb-6">
        <h1 className="text-2xl font-bold mb-2">
          Bonjour, {user?.nom || 'Client'} !
        </h1>
        <p className="text-blue-100">
          Bienvenue dans votre espace client. Gérez vos commandes et vos informations personnelles.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Commandes</p>
              <p className="text-2xl font-bold text-gray-800 mt-2">{stats.commandes}</p>
            </div>
            <div className="bg-blue-100 rounded-full p-3">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">En cours</p>
              <p className="text-2xl font-bold text-blue-600 mt-2">{stats.enCours}</p>
            </div>
            <div className="bg-yellow-100 rounded-full p-3">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Livrées</p>
              <p className="text-2xl font-bold text-green-600 mt-2">{stats.livrees}</p>
            </div>
            <div className="bg-green-100 rounded-full p-3">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Devis</p>
              <p className="text-2xl font-bold text-accent mt-2">{stats.devis}</p>
            </div>
            <div className="bg-purple-100 rounded-full p-3">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-gray-800">Mes dernières commandes</h2>
          <Link to="/user/commandes" className="text-primary hover:text-accent text-sm">
            Voir toutes →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 text-xs font-medium text-gray-500">N° Commande</th>
                <th className="text-left py-3 text-xs font-medium text-gray-500">Date</th>
                <th className="text-right py-3 text-xs font-medium text-gray-500">Total</th>
                <th className="text-left py-3 text-xs font-medium text-gray-500">Statut</th>
                <th className="text-left py-3 text-xs font-medium text-gray-500">Actions</th>
               </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 text-sm font-medium">{order.id}</td>
                  <td className="py-3 text-sm text-gray-600">{new Date(order.date).toLocaleDateString('fr-FR')}</td>
                  <td className="py-3 text-sm text-right font-semibold">{order.total.toLocaleString()} DH</td>
                  <td className="py-3">
                    <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(order.statut)}`}>
                      {order.statut}
                    </span>
                  </td>
                  <td className="py-3">
                    <Link to={`/user/commande/${order.id}`} className="text-primary hover:text-accent text-sm">
                      Détails
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="/user/commandes"
          className="flex items-center justify-between p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition"
        >
          <div>
            <p className="font-semibold text-gray-800">Suivre commande</p>
            <p className="text-sm text-gray-500">Voir l'état de vos commandes</p>
          </div>
          <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>

        <Link
          to="/user/devis"
          className="flex items-center justify-between p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition"
        >
          <div>
            <p className="font-semibold text-gray-800">Demander un devis</p>
            <p className="text-sm text-gray-500">Obtenez un prix personnalisé</p>
          </div>
          <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </Link>

        <Link
          to="/user/profile"
          className="flex items-center justify-between p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition"
        >
          <div>
            <p className="font-semibold text-gray-800">Mon profil</p>
            <p className="text-sm text-gray-500">Modifier mes informations</p>
          </div>
          <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default UserDashboard;