import React from 'react';
import clsx from 'clsx';
import styles from './index.module.css';

// a drawn pattern, 16 steps per track: x is a note, X an accent, . a rest
const tracks = [
  ['303', 'X.xx.xX.x.xxX.x.'],
  ['303', '..x..X.x..x...Xx'],
  ['BD', 'X...X...X...X...'],
  ['CH', '..x...x...x..xx.'],
];

export function Pattern() {
  return (
    <div className={styles.pattern} aria-hidden="true">
      {tracks.map(([name, steps], row) => (
        <div key={row} className={styles.track}>
          <span>{name}</span>
          {[...steps].map((s, i) => (
            <i key={i} className={clsx(s !== '.' && styles.on, s === 'X' && styles.accent)} style={{ '--step': i }} />
          ))}
        </div>
      ))}
    </div>
  );
}

// the 16 pads of a sequencer, with the play light running
export function Steps() {
  return (
    <div className={styles.steps} aria-hidden="true">
      {[...tracks[0][1]].map((s, i) => (
        <i key={i} className={clsx(s !== '.' && styles.on)} style={{ '--step': i }}>
          {i + 1}
        </i>
      ))}
    </div>
  );
}
