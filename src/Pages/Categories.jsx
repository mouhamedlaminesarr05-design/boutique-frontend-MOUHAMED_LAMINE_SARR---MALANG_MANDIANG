import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getCategories } from "../services/api";
import { useAuth } from "../services/AuthContext";

function Categories() {
  const { token, user, loading: authLoading } = useAuth();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    if (authLoading) return;

    if (!token) {
      setLoading(false);
      return;
    }

    getCategories(token)
      .then((data) => {
        setCategories(data);
        setLoading(false);
      })
      .catch((err) => {
        setErreur(err.message);
        setLoading(false);
      });
  }, [token, authLoading]);

  if (authLoading || loading) {
    return <div className="container"><p>Chargement...</p></div>;
  }

  if (!user) {
    return (
      <div className="container">
        <div className="form-card">
          <p>Vous devez être connecté pour consulter les catégories.</p>
          <Link to="/login" className="btn-primary">Se connecter</Link>
        </div>
      </div>
    );
  }

  if (erreur) {
    return <div className="container"><p>Erreur : {erreur}</p></div>;
  }

  return (
    <div className="container">
      <h1>Nos catégories</h1>

      <div className="categories-grid">
        {categories.length === 0 && <p>Aucune catégorie pour le moment.</p>}

        {categories.map((categorie) => (
          <div key={categorie.id} className="categorie-card">
            <h3>{categorie.nom}</h3>
            <p>{categorie.description || "Aucune description."}</p>
            <p className="categorie-count">{categorie.produits_count} produit(s)</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;