import { useParams, Link } from 'react-router-dom';
import useFavoritesStore from '../store/favoritesStore';
import useFetch from '../hooks/useFetch';

export default function RecipeDetails() {
  const { id } = useParams();
  const { data: recipe, loading, error } = useFetch(`https://dummyjson.com/recipes/${id}`);
  const { toggleFavorite, isFavorite } = useFavoritesStore();

  if (loading) return <p className="message">Laddar detaljer...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!recipe || !recipe.id) return <p className="error">Receptet hittades inte.</p>;

  const favorite = isFavorite(recipe.id);
  const ingredients = recipe.ingredients || [];
  const instructions = recipe.instructions || [];

  function handleToggleFavorite() {
    toggleFavorite(recipe);
  }

  return (
    <section className="details">
      <Link to="/">← Tillbaka</Link>
      <img src={recipe.image} alt={recipe.name} />
      <h2>{recipe.name}</h2>
      <p><strong>Kök:</strong> {recipe.cuisine}</p>
      <p><strong>Svårighet:</strong> {recipe.difficulty}</p>
      <p><strong>Tid:</strong> {recipe.prepTimeMinutes + recipe.cookTimeMinutes} minuter</p>
      <button onClick={handleToggleFavorite}>
        {favorite ? 'Ta bort favorit' : 'Lägg till favorit'}
      </button>

      <h3>Ingredienser</h3>
      {ingredients.length === 0 ? (
        <p className="message">Det finns inga ingredienser för detta recept.</p>
      ) : (
        <ul>
          {ingredients.map((item, index) => (
            <li key={`${index}-${item}`}>{item}</li>
          ))}
        </ul>
      )}

      <h3>Instruktioner</h3>
      {instructions.length === 0 ? (
        <p className="message">Det finns inga instruktioner för detta recept.</p>
      ) : (
        <ol>
          {instructions.map((step, index) => (
            <li key={`${index}-${step}`}>{step}</li>
          ))}
        </ol>
      )}
    </section>
  );
}
