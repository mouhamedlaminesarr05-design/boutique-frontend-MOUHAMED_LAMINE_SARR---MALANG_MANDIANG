import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../services/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">Sama-Boutique</Link>
        <div className="navbar-links">
          <Link to="/">Accueil</Link>
          <Link to="/produits">Produits</Link>
          <Link to="/categories">Catégories</Link>

          {user ? (
            <>
              <span className="navbar-user">{user.name} ({user.role})</span>
              <button onClick={handleLogout} className="navbar-logout">Déconnexion</button>
            </>
          ) : (
            <Link to="/login">Connexion</Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;