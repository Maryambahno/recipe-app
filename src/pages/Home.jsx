import { useState } from 'react';
import RecipeList from '../components/RecipeList';
import useFetch from '../hooks/useFetch';

export default function Home() {
  const [search, setSearch] = useState('');
  const { data, loading, error } = useFetch('https://dummyjson.com/recipes');
  const recipes = data?.recipes || [];

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="message">Laddar recept...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section>
      <h2>Recept</h2>
      <p>Sök recept och spara dina favoriter.</p>

      <label className="visually-hidden" htmlFor="recipe-search">
        Sök recept
      </label>
      <input
        id="recipe-search"
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Sök recept..."
      />

      <RecipeList recipes={filteredRecipes} />
    </section>
  );
}
