import React, { useEffect, useRef, useState } from 'react';
import styles from './index.module.css';

// The background of the whole page follows the section in the middle of the screen.
// A section asks for its colour with data-tone. Without JavaScript all stays in the
// first one.
export default function Tones({ first = 'dark', children }) {
  const ref = useRef(null);
  const [tone, setTone] = useState(first);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setTone(e.target.dataset.tone)),
      { rootMargin: '-50% 0px -50% 0px' },
    );
    ref.current.querySelectorAll('[data-tone]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={`${styles.tones} ${styles[tone]}`}>{children}</div>;
}
