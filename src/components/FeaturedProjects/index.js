import React from 'react';
import Link from '@docusaurus/Link';
import { ArrowRight } from 'lucide-react';
import { Pattern } from '../Pattern';
import Downloads from '../Downloads';
import styles from './index.module.css';

const builders = [
  ['µMODULAR', '/umodular', 'Open boards and schematics for your own MIDI controller'],
  ['µClock', '/uClock', 'BPM clock library for Arduino, with MIDI and analog sync'],
  ['µCtrl', '/uCtrl', 'Drivers for knobs, buttons, LEDs, display and MIDI'],
  ['OpenDSP', '/opendsp', 'Synths, effects and DJ setups on a PC or a Raspberry Pi'],
];

export default function FeaturedProjects() {
  return (
    <>
      <section id="projects" data-tone="silver" className={`${styles.product} anchor-offset`}>
        <div className={styles.text}>
          <h2>JC-303</h2>
          <p>
            The 303 for everyone: a free <span className="nowrap">TB-303</span> clone with mods from its
            community, an AI overdrive trained on real pedals and amps, and an acid sequencer inside.
          </p>
          <p>
            Open source, for Windows, macOS and Linux.{' '}
            <Downloads repo="midilab/jc303" atLeast={68000} />
          </p>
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
            Turn your synths into an acid machine: a <span className="nowrap">TB-303</span> and{' '}
            <span className="nowrap">TR-808</span> step sequencer clone and MIDI controller. Pattern
            grid like Ableton Live, mute grid, pattern generators and live recording.
          </p>
          <p>Open source, for Teensy, ESP32 and Arduino Mega.</p>
          <Link className="button button--lg" to="/aciduino">
            See Aciduino <ArrowRight className="icon-sm" />
          </Link>
        </div>
        <Pattern />
      </section>

      <section id="build" data-tone="dark" className={`${styles.builders} anchor-offset`}>
        <div className={styles.text}>
          <h2>Build your own</h2>
          <p>The parts inside our instruments. Use one, or all of them.</p>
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
