import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getProduits } from "../services/api";

function Accueil() {
  const [produits, setProduits] = useState([]);

  useEffect(() => {
    getProduits()
      .then((data) => setProduits(data.slice(0, 3)))
      .catch(() => setProduits([]));
  }, []);

  return (
    <div className="container">
      <div className="hero">
        <h1>Bienvenue dans SAMA-BOUTIQUE</h1>
        <p>Découvrez nos produits et catégories.</p>
        <Link to="/produits" className="btn-primary">Voir tous les produits</Link>
      </div>

      {produits.length > 0 && (
        <>
          <h2>Quelques produits</h2>
          <div className="produits-grid">
            {produits.map((produit) => (
              <Link to={`/produits/${produit.id}`} key={produit.id} className="produit-card">
                <h3>{produit.nom}</h3>
                <p className="produit-categorie">{produit.categorie?.nom}</p>
                <p className="produit-prix">{Number(produit.prix).toLocaleString('fr-FR')} FCFA</p>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Accueil;