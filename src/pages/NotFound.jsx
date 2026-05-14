import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section>
      <h2>Sidan hittades inte</h2>
      <p>URL:en är fel eller sidan finns inte.</p>
      <Link to="/">Gå till startsidan</Link>
    </section>
  );
}
