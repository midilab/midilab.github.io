import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import { MessagesSquare } from 'lucide-react';
import { GithubIcon } from '../Icons';
import styles from './index.module.css';

const MAIL = 'contact@midilab.co';
const forms = ['Assembled', 'Kit to solder', 'Not sure yet'];

// the site has no server: the watchlist is a mail, ready to be sent
export default function Watchlist({ products, watched, toggle }) {
  useBrokenLinks().collectAnchor('watchlist');
  const [form, setForm] = useState(forms[2]);
  const names = products.filter((p) => watched.includes(p.id)).map((p) => p.name);
  const body = [
    'Hi midilab,',
    '',
    'Please tell me when it is ready:',
    ...names.map((n) => `- ${n}`),
    '',
    `I would like it: ${form}`,
    'My country: ',
  ].join('\r\n');
  const href = `mailto:${MAIL}?subject=${encodeURIComponent('uONE watchlist')}&body=${encodeURIComponent(body)}`;

  return (
    <section id="watchlist" className={`${styles.card} anchor-offset`}>
      <div>
        <h2>Watchlist</h2>
        <p>
          Be the first to know when the uONE is ready. It also tells us how many to make, and
          which version.
        </p>
      </div>
      <div className={styles.form}>
        <fieldset>
          <legend>I'm watching</legend>
          {products.map((p) => (
            <label key={p.id}>
              <input type="checkbox" checked={watched.includes(p.id)} onChange={() => toggle(p.id)} />
              {p.name}
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend>I would like it</legend>
          {forms.map((f) => (
            <label key={f}>
              <input type="radio" name="form" checked={form === f} onChange={() => setForm(f)} />
              {f}
            </label>
          ))}
        </fieldset>
        {names.length > 0 ? (
          <a className="button button--primary button--lg" href={href}>Join by e-mail</a>
        ) : (
          <button type="button" className="button button--primary button--lg" disabled>
            Choose one to join
          </button>
        )}
        <p className={styles.small}>
          Opens your mail app with the message ready: send it and you are on the list. Or write to{' '}
          <a href={`mailto:${MAIL}`}>{MAIL}</a>.
        </p>
        <div className={styles.other}>
          <Link to="https://discord.gg/EzbaPqwCJG"><MessagesSquare className="icon-sm" />Follow on Discord</Link>
          <Link to="https://github.com/midilab/uMODULAR"><GithubIcon className="icon-sm" />Watch on GitHub</Link>
        </div>
      </div>
    </section>
  );
}

const uone = [
  { id: 'desktop', name: 'uONE Desktop' },
  { id: 'eurorack', name: 'uONE Eurorack' },
];

// to use it alone, inside a post
export function UoneWatchlist() {
  const [watched, setWatched] = useState([]);
  const toggle = (id) =>
    setWatched((w) => (w.includes(id) ? w.filter((i) => i !== id) : [...w, id]));

  return <Watchlist products={uone} watched={watched} toggle={toggle} />;
}
