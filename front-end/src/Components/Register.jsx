import { useState } from "react";
import axios from "axios";

function Register() {

  const [formData, setFormData] = useState({
    nom: "",
    entreprise: "",
    email: "",
    telephone: "",
    adresse: "",
    mot_de_passe: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost/App/back-end/register_client.php",
        formData
      );

      setMessage(response.data.message);

    } catch (error) {
      setMessage("Erreur serveur");
    }
  };

  return (
    <div>
      <h2>Inscription Client</h2>

      <form onSubmit={handleSubmit}>
        <input name="nom" placeholder="Nom" onChange={handleChange} />
        <br /><br />

        <input name="entreprise" placeholder="Entreprise" onChange={handleChange} />
        <br /><br />

        <input name="email" type="email" placeholder="Email" onChange={handleChange} />
        <br /><br />

        <input name="telephone" placeholder="Téléphone" onChange={handleChange} />
        <br /><br />

        <input name="adresse" placeholder="Adresse" onChange={handleChange} />
        <br /><br />

        <input name="mot_de_passe" type="password" placeholder="Mot de passe" onChange={handleChange} />
        <br /><br />

        <button type="submit">S'inscrire</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default Register;
