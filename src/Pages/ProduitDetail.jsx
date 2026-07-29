import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getProduit } from "../services/api";

function ProduitDetail() {
  const { id } = useParams();
  const [produit, setProduit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    setLoading(true);
    getProduit(id)
      .then((data) => {
        setProduit(data);
        setLoading(false);
      })
      .catch((err) => {
        setErreur(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="container"><p>Chargement...</p></div>;
  }

  if (erreur) {
    return <div className="container"><p>Erreur : {erreur}</p></div>;
  }

  return (
    <div className="container">
      <Link to="/produits" className="retour-lien">← Retour aux produits</Link>

      <div className="produit-detail">
        <h1>{produit.nom}</h1>
        <p className="produit-categorie">{produit.categorie?.nom}</p>
        <p className="produit-prix">{Number(produit.prix).toLocaleString('fr-FR')} FCFA</p>
        <p className="produit-stock">Stock disponible : {produit.stock}</p>
        <p className="produit-description">{produit.description || "Aucune description."}</p>
      </div>
    </div>
  );
}

export default ProduitDetail;