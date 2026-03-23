const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">AZROU SANI</h3>
            <p className="text-gray-400">
              Fabricant d'agglomérés de ciment et matériaux de construction de qualité.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <p className="text-gray-400">📍 Azrou, Maroc</p>
            <p className="text-gray-400">📞 +212 5XX-XXXXXX</p>
            <p className="text-gray-400">✉️ contact@azrou-sani.ma</p>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Horaires</h4>
            <p className="text-gray-400">Lundi - Vendredi: 8h - 18h</p>
            <p className="text-gray-400">Samedi: 8h - 13h</p>
            <p className="text-gray-400">Dimanche: Fermé</p>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-4 text-center text-gray-400">
          <p>&copy; 2026 AZROU SANI. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;