import React from 'react';
import clsx from 'clsx';
import styles from './index.module.css';

// pictures side by side with a name and a line below, one per line on phones.
// each item: { src, size: [width, height], name, text, alt }. A touch opens the picture alone
export default function Pictures({ items }) {
  return (
    <div className={clsx(styles.pictures, items.length === 2 && styles.two)}>
      {items.map(({ src, size, name, text, alt }) => (
        <figure key={src}>
          <a href={src} target="_blank" rel="noreferrer">
            <img src={src} width={size[0]} height={size[1]} alt={alt} loading="lazy" />
          </a>
          <figcaption>
            <strong>{name}</strong> {text}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
