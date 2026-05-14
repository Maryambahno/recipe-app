import RecipeList from '../components/RecipeList';
import useFavoritesStore from '../store/favoritesStore';

export default function Favorites() {
  const favorites = useFavoritesStore((state) => state.favorites);

  return (
    <section>
      <h2>Mina favoriter</h2>
      <RecipeList
        recipes={favorites}
        emptyMessage="Du har inte sparat några favoriter än. Gå till startsidan och lägg till recept som favoriter."
      />
    </section>
  );
}
