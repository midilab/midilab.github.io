import React from 'react';
import Link from '@docusaurus/Link';
import { ArrowRight } from 'lucide-react';
import { Pattern } from '../Pattern';
import styles from './index.module.css';

const builders = [
  ['µMODULAR', '/umodular', 'Boards and schematics to make your own controller'],
  ['µClock', '/uClock', 'The tight BPM clock under Aciduino, from AVR to ESP32'],
  ['µCtrl', '/uCtrl', 'Drivers for pads, knobs, display and MIDI'],
  ['OpenDSP', '/opendsp', 'Turn a PC or a Raspberry Pi into a sound machine'],
];

export default function FeaturedProjects() {
  return (
    <>
      <section id="projects" data-tone="silver" className={`${styles.product} anchor-offset`}>
        <div className={styles.text}>
          <h2>JC-303</h2>
          <p>
            The sound of acid in your DAW: a bass line synth in the spirit of the TB-303, with eight
            filter models, overdrive, a mod matrix and a step sequencer inside.
          </p>
          {/* sum of all the files of the JC-303 releases on GitHub, January 2027 */}
          <p>Free for Windows, macOS and Linux. More than 68,000 downloads.</p>
          <Link className="button button--lg" to="/jc303">
            Download JC-303 <ArrowRight className="icon-sm" />
          </Link>
        </div>
        <img
          src="/img/home/jc303.webp"
          width="945"
          height="559"
          loading="lazy"
          alt="JC-303 panel with knobs, a display and 16 steps"
        />
      </section>

      <section data-tone="lime" className={styles.product}>
        <div className={styles.text}>
          <h2>Aciduino</h2>
          <p>
            A live sequencer: bass lines and drums on up to 16 tracks, with generators that write
            patterns with you and mute scenes to build a set. It plays your synths over MIDI.
          </p>
          <p>Open firmware for Teensy, ESP32 and Arduino Mega.</p>
          <Link className="button button--lg" to="/aciduino">
            See Aciduino <ArrowRight className="icon-sm" />
          </Link>
        </div>
        <Pattern />
      </section>

      <section id="build" data-tone="dark" className={`${styles.builders} anchor-offset`}>
        <div className={styles.text}>
          <h2>Build your own</h2>
          <p>The parts we build our instruments with. Each one works alone.</p>
        </div>
        <ul>
          {builders.map(([name, to, text]) => (
            <li key={to}>
              <Link to={to}>
                <strong>{name}</strong>
                <span>{text}</span>
                <ArrowRight className="icon-sm" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
