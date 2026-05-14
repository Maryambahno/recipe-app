import { NavLink } from 'react-router-dom';
import useFavoritesStore from '../store/favoritesStore';

export default function Navbar() {
  const favorites = useFavoritesStore((state) => state.favorites);

  return (
    <header className="navbar">
      <h1>Recipe Finder</h1>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/favorites">Favoriter ({favorites.length})</NavLink>
        <NavLink to="/contact">Kontakt</NavLink>
      </nav>
    </header>
  );
}
