import { Link } from 'react-router-dom';
import { Link2 } from 'lucide-react';
import ItemCard from '../components/ItemCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const SAMPLE_LOST = {
  id: 42,
  itemName: 'Navy backpack',
  category: 'Bags & Wallets',
  location: 'Library, ground floor',
  date: '2026-09-24',
  description: 'Two zips, a laptop sleeve and a keychain with a small brass tag.',
};

const SAMPLE_FOUND = {
  id: 77,
  itemName: 'Blue backpack',
  category: 'Bags & Wallets',
  location: 'Library reading hall',
  date: '2026-09-25',
  description: 'Handed in at the front desk. Laptop sleeve inside.',
};

const STEPS = [
  { title: 'Report', text: 'Describe what you lost, or what you found, with a place and a date.' },
  { title: 'Match', text: 'Pick your lost report and see found items with the same name, category or place.' },
  { title: 'Claim', text: 'Describe the brand, colour and any mark only the owner would know. An admin reviews it.' },
];

export default function Landing() {
  const { user, isAdmin } = useAuth();
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>Find what you lost. Return what you found.</h1>
          <p>
            Report a lost or found item, check it against what others have handed in, and claim it once an admin
            confirms it is yours.
          </p>
          <div className="hero-actions">
            {user ? (
              <Link className="btn btn-primary btn-lg" to={isAdmin ? '/admin' : '/dashboard'}>Open dashboard</Link>
            ) : (
              <>
                <Link className="btn btn-primary btn-lg" to="/register">Create account</Link>
                <Link className="btn btn-secondary btn-lg" to="/login">Sign in</Link>
              </>
            )}
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <ItemCard item={SAMPLE_LOST} kind="lost" />
          <span className="hero-match">
            <Link2 size={15} /> Same category and place
          </span>
          <ItemCard item={SAMPLE_FOUND} kind="found" />
          <p className="hero-caption">Example items</p>
        </div>
      </section>

      <section className="steps" aria-labelledby="how-title">
        <h2 id="how-title">How it works</h2>
        <ol>
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="step-no">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
