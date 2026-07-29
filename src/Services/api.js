const API_URL = "http://127.0.0.1:8000/api";

export async function getProduits() {
  const response = await fetch(`${API_URL}/produits`);
  if (!response.ok) {
    throw new Error("Erreur lors du chargement des produits");
  }
  return response.json();
}

export async function getProduit(id) {
  const response = await fetch(`${API_URL}/produits/${id}`);
  if (!response.ok) {
    throw new Error("Produit introuvable");
  }
  return response.json();
}

export async function getCategories(token) {
  const response = await fetch(`${API_URL}/categories`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error("Erreur lors du chargement des catégories");
  }
  return response.json();
}