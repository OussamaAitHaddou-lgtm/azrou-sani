import Button from '../../common/Button';  // Ce chemin est correct si Button est dans Components/common/

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-r from-primary to-blue-800 text-white">
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="text-center md:text-left md:w-2/3">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            AZROU SANI
          </h1>
          <p className="text-xl md:text-2xl mb-6">
            Fabricant d'agglomérés de ciment et matériaux de construction
          </p>
          <p className="text-lg mb-8 text-gray-200">
            Des matériaux de qualité pour vos projets de construction et travaux divers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button variant="primary" href="/produits">
              Nos Produits
            </Button>
            <Button variant="outline" href="/contact">
              Demander un devis
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;