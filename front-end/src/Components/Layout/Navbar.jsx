import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const client = localStorage.getItem('client');
    const admin = localStorage.getItem('admin');
    if (client || admin) {
      setIsLoggedIn(true);
      setUser(JSON.parse(client || admin));
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Produits', path: '/produits' },
    { name: 'Services', path: '/services' },
    { name: 'À propos', path: '/a-propos' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('client');
    localStorage.removeItem('admin');
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setUser(null);
    navigate('/');
    window.location.reload();
  };

  return (
    <nav className={`
      fixed w-full top-0 z-50 transition-all duration-500
      ${scrolled
        ? 'bg-white/95 backdrop-blur-md shadow-xl text-gray-800'
        : 'bg-gradient-to-r from-primary/95 to-blue-800/95 backdrop-blur-sm text-white'
      }
    `}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo avec animation */}
          <Link
            to="/"
            className="flex items-center space-x-3 group relative"
          >
            <div className="relative">
              <img
                src="/logo.png"
                alt="Azrou Sani Logo"
                className="h-20 w-auto object-contain transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-accent/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            <span className={`
              text-2xl font-bold tracking-tight transition-colors duration-300
              ${scrolled ? 'text-primary' : 'text-white'}
            `}>

            </span>
          </Link>

          {/* Navigation centrée avec effet de soulignement */}
          <div className="hidden md:flex items-center justify-center flex-1">
            <div className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`
                    relative px-2 py-2 text-base font-medium transition-all duration-300
                    ${scrolled ? 'text-gray-700' : 'text-white/90'}
                    hover:text-accent group
                  `}
                >
                  {link.name}
                  <span className={`
                    absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300
                    group-hover:w-full
                    ${scrolled ? 'bg-accent' : 'bg-accent'}
                  `}></span>
                </Link>
              ))}
            </div>
          </div>

          {/* Section utilisateur avec design moderne */}
          <div className="hidden md:flex items-center space-x-4">
            {!isLoggedIn ? (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className={`
                    flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300
                    ${scrolled
                      ? 'text-gray-700 hover:bg-gray-100'
                      : 'text-white/90 hover:bg-white/10'
                    }
                  `}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                  <span>Connexion</span>
                </Link>

                <Link
                  to="/register"
                  className="relative overflow-hidden group bg-gradient-to-r from-accent to-orange-600 text-white px-5 py-2 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105"
                >
                  <span className="relative z-10">Créer un compte</span>
                  <div className="absolute inset-0 bg-white/20 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </Link>
              </div>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className={`
                    flex items-center space-x-3 focus:outline-none rounded-xl px-3 py-2 transition-all duration-300
                    ${scrolled
                      ? 'hover:bg-gray-100'
                      : 'hover:bg-white/10'
                    }
                  `}
                >
                  <div className="relative">
                    <div className="w-10 h-10 bg-gradient-to-r from-accent to-orange-600 rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-lg">
                        {user?.nom ? user.nom.charAt(0).toUpperCase() : 'U'}
                      </span>
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
                  </div>
                  <span className={`hidden lg:inline font-medium ${scrolled ? 'text-gray-700' : 'text-white'}`}>
                    {user?.nom?.split(' ')[0] || 'Compte'}
                  </span>
                  <svg className={`w-4 h-4 transition-transform duration-300 ${isUserMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Dropdown Menu moderne */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-2xl py-2 z-50 animate-fadeInUp border border-gray-100">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-base font-semibold text-gray-800">{user?.nom || 'Utilisateur'}</p>
                      <p className="text-sm text-gray-500">{user?.email}</p>
                    </div>
                    <Link
                      to="/profile"
                      className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span>Mon profil</span>
                    </Link>
                    <Link
                      to="/mescommandes"
                      className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <svg
                        className="w-5 h-5 text-gray-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 7h13M10 21a1 1 0 102 0 1 1 0 00-2 0zm6 0a1 1 0 102 0 1 1 0 00-2 0z"
                        />
                      </svg>
                      <span>Mes Commandes</span>
                    </Link>

                    {user?.role === 'admin' && (
                      <Link
                        to="/admin/produits"
                        className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                        </svg>
                        <span>Tableau de bord</span>
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-3 w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 transition-colors duration-200 border-t border-gray-100 mt-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      <span>Déconnexion</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Button - Moderne */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`
              md:hidden p-2 rounded-xl transition-all duration-300
              ${scrolled ? 'hover:bg-gray-100' : 'hover:bg-white/10'}
            `}
          >
            <div className="relative w-6 h-6">
              <span className={`
                absolute h-0.5 w-6 bg-current transform transition-all duration-300
                ${isOpen ? 'rotate-45 top-3' : 'top-1'}
              `}></span>
              <span className={`
                absolute h-0.5 w-6 bg-current top-3 transition-all duration-300
                ${isOpen ? 'opacity-0' : 'opacity-100'}
              `}></span>
              <span className={`
                absolute h-0.5 w-6 bg-current transform transition-all duration-300
                ${isOpen ? '-rotate-45 top-3' : 'top-5'}
              `}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu - Style moderne */}
        <div className={`
          md:hidden overflow-hidden transition-all duration-500 ease-in-out
          ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
        `}>
          <div className="py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`
                  block py-3 px-4 rounded-xl transition-all duration-300
                  ${scrolled
                    ? 'text-gray-700 hover:bg-gray-100'
                    : 'text-white/90 hover:bg-white/10'
                  }
                `}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            <div className={`my-3 h-px ${scrolled ? 'bg-gray-200' : 'bg-white/20'}`}></div>

            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  className={`
                    flex items-center space-x-3 py-3 px-4 rounded-xl transition-all duration-300
                    ${scrolled
                      ? 'text-gray-700 hover:bg-gray-100'
                      : 'text-white/90 hover:bg-white/10'
                    }
                  `}
                  onClick={() => setIsOpen(false)}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span>Connexion</span>
                </Link>
                <Link
                  to="/register"
                  className="block py-3 px-4 text-accent font-semibold rounded-xl transition-all duration-300 hover:bg-white/10"
                  onClick={() => setIsOpen(false)}
                >
                  Créer un compte
                </Link>
              </>
            ) : (
              <>
                <div className="py-3 px-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-accent to-orange-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">
                        {user?.nom ? user.nom.charAt(0).toUpperCase() : 'U'}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{user?.nom || 'Utilisateur'}</p>
                      <p className="text-xs opacity-80">{user?.email}</p>
                    </div>
                  </div>
                </div>
                <Link
                  to="/profile"
                  className="block py-3 px-4 rounded-xl transition-all duration-300 hover:bg-white/10"
                  onClick={() => setIsOpen(false)}
                >
                  Mon profil
                </Link>
                {user?.role === 'admin' && (
                  <Link
                    to="/admin/produits"
                    className="block py-3 px-4 rounded-xl transition-all duration-300 hover:bg-white/10"
                    onClick={() => setIsOpen(false)}
                  >
                    Tableau de bord
                  </Link>
                )}
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="block w-full text-left py-3 px-4 text-red-300 rounded-xl transition-all duration-300 hover:bg-white/10"
                >
                  Déconnexion
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;