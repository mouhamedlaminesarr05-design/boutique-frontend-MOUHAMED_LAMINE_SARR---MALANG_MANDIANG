import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getProduits } from "../services/api";

function Produits() {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    getProduits()
      .then((data) => {
        setProduits(data);
        setLoading(false);
      })
      .catch((err) => {
        setErreur(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="container"><p>Chargement des produits...</p></div>;
  }

  if (erreur) {
    return <div className="container"><p>Erreur : {erreur}</p></div>;
  }

  return (
    <div className="container">
      <h1>Nos produits</h1>

      <div className="produits-grid">
        {produits.length === 0 && <p>Aucun produit pour le moment.</p>}

        {produits.map((produit) => (
          <Link to={`/produits/${produit.id}`} key={produit.id} className="produit-card">
            <h3>{produit.nom}</h3>
            <p className="produit-categorie">{produit.categorie?.nom}</p>
            <p className="produit-prix">{Number(produit.prix).toLocaleString('fr-FR')} FCFA</p>
            <p className="produit-stock">Stock : {produit.stock}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Produits;