import React from 'react';
import { ArrowDown } from 'lucide-react';
import { Steps } from '../Pattern';
import styles from './index.module.css';

export default function HeroSection() {
  return (
    <section data-tone="dark" className={styles.hero}>
      <h1>Instruments you really own.</h1>
      <p>
        Electronic musical instruments: sequencers, plugins, firmware and libraries.
        Open from the hardware to the code.
      </p>
      <div className={styles.ctas}>
        <a className="button button--primary button--lg" href="#projects">
          Explore the instruments <ArrowDown className="icon-sm" />
        </a>
        <a className="button button--outline button--lg" href="#build">
          Build your own
        </a>
      </div>
      <Steps />
    </section>
  );
}
