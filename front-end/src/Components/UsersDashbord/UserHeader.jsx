import { useState, useEffect } from 'react';

const UserHeader = () => {
  const [user, setUser] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('client') || '{}');
    setUser(userData);

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDate = (date) => {
    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="px-6 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Tableau de bord
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              {formatDate(currentTime)} • {formatTime(currentTime)}
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-gray-800">
                {user?.nom || 'Client'}
              </p>
              <p className="text-xs text-gray-500">
                {user?.email || 'client@email.com'}
              </p>
            </div>
            <div className="w-10 h-10 bg-gradient-to-r from-accent to-orange-600 rounded-full flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-lg">
                {user?.nom ? user.nom.charAt(0).toUpperCase() : 'C'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default UserHeader;