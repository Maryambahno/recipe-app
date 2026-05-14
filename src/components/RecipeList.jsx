import RecipeCard from './RecipeCard';

export default function RecipeList({ recipes, emptyMessage = 'Inga recept hittades.' }) {
  if (recipes.length === 0) {
    return <p className="message">{emptyMessage}</p>;
  }

  return (
    <div className="grid">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
}
