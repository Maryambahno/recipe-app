import { Link } from 'react-router-dom';
import useFavoritesStore from '../store/favoritesStore';

export default function RecipeCard({ recipe }) {
  const { toggleFavorite, isFavorite } = useFavoritesStore();
  const favorite = isFavorite(recipe.id);

  function handleToggleFavorite() {
    toggleFavorite(recipe);
  }

  return (
    <article className="card">
      <img src={recipe.image} alt={recipe.name} />
      <div className="card-content">
        <h2>{recipe.name}</h2>
        <p>{recipe.cuisine} • {recipe.difficulty}</p>
        <Link className="button" to={`/recipes/${recipe.id}`}>Visa detaljer</Link>
        <button onClick={handleToggleFavorite}>
          {favorite ? 'Ta bort favorit' : 'Lägg till favorit'}
        </button>
      </div>
    </article>
  );
}
