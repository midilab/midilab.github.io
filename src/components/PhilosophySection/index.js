import React from 'react';
import styles from './index.module.css';

const pillars = [
  {
    title: 'The hardware is yours',
    description:
      'Schematics and boards are published, in KiCad. Repair your instrument, change it, or have another one made.',
  },
  {
    title: 'The firmware is yours',
    description:
      'Read it, change it, or load another one. The same code runs on many boards, so you are not tied to one chip.',
  },
  {
    title: 'And it stays yours',
    description:
      'No account, no online check, no end of support that kills it. Open licenses (MIT, GPL and CC-BY-SA) do not expire.',
  },
];

export default function PhilosophySection() {
  return (
    <section id="philosophy" className={`${styles.section} anchor-offset`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.heading}>Open from the copper to the code</h2>
          <p className={styles.desc}>
            A live set depends on gear that you can trust for years. With ours, nothing
            is locked: not the board, not the code, not the files.
          </p>
        </div>

        <div className={styles.grid}>
          {pillars.map((pillar) => (
            <div key={pillar.title}>
              <h3 className={styles.cardTitle}>{pillar.title}</h3>
              <p className={styles.cardDesc}>{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
