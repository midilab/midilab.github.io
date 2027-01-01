import React from 'react';
import styles from './index.module.css';

const pillars = [
  {
    title: 'Open hardware',
    description:
      'Schematics and boards are published in KiCad. You can repair your instrument, change it or make another one.',
  },
  {
    title: 'Open firmware',
    description:
      'Read the code, change it or load another firmware. It runs on many boards: Teensy, ESP32, Arduino and more.',
  },
  {
    title: 'No account, no lock',
    description:
      'Everything works offline, with no registration. The licenses are open too: MIT, GPL and CC-BY-SA.',
  },
];

export default function PhilosophySection() {
  return (
    <section id="philosophy" className={`${styles.section} anchor-offset`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.heading}>Everything is open source</h2>
          <p className={styles.desc}>
            We publish the schematics, the boards and the code of what we make, so you can
            use it, repair it and change it for as long as you want.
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
