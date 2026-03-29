import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Layout/Navbar';
import Footer from './Components/Layout/Footer';

import Home from './Pages/Home';
import Products from './Pages/User/Products';
import Services from './Pages/Services';
import About from './Pages/About';
import Contact from './Pages/Contact';

import Register from './Components/Register';
import Login from './Components/Login';
import DashboardAdmin from './Components/Admin/DashboardAdmin';
import DashboardLayout from './Components/Admin/DashboardLayout';
import AjouterProduit from './Components/Admin/AjouterProduit';
import ProtectedRouteAdmin from './ProtectedRouteAdmin';
import ProfileAdmin from './Components/Admin/ProfileAdmin';
import MesProduits from './Components/Admin/MesProduits';
import ModifierProduit from './Components/Admin/ModifierProduit';
import VoirCommandes from './Components/Admin/VoirCommandes';
import Clients from './Components/Admin/Clients';
import UserLayout from './Components/UsersDashbord/UserLayout';
import FaireCommande from './Pages/User/FaireCommande';
import MesCommandes from './Pages/User/MesCommandes';

function App() {
  return (
    <Router>
      <Routes>

        {/* 🌐 ROUTES NORMAL */}
        <Route path="/*" element={
          <div className="min-h-screen flex flex-col">
            <Navbar />

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/produits" element={<Products />} />
              <Route path="/services" element={<Services />} />
              <Route path="/a-propos" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />
              <Route path="/mescommandes" element={<MesCommandes />} />
            </Routes>

            <Footer />
          </div>
        } />

        {/* 🔐 ADMIN */}
        <Route path="/admin" element={ <ProtectedRouteAdmin><DashboardLayout /></ProtectedRouteAdmin>}>
          <Route index element={<ProfileAdmin />} />
          <Route path="produits" element={<div>Produits</div>} />
          <Route path="ajouter-produit" element={<AjouterProduit/>} />
          <Route path="clients" element={<Clients/>} />
          <Route path="profileAdmin" element={<ProfileAdmin/>} />
          <Route path="MesProduits" element={<MesProduits/>} />
          <Route path="modifier-produit/:id" element={<ModifierProduit/>} />
          <Route path="Commandes" element={<VoirCommandes/>} />
        </Route>
          <Route path="/Client/FaireCommande/:id" element={<FaireCommande/>} />

        <Route path='/client' element={<UserLayout/>}>
          <Route path="Produits" element={<Products/>} />
            <Route path="FaireCommande/:id" element={<FaireCommande/>} />



        </Route>

      </Routes>
    </Router>
  );
}

export default App;