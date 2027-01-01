import React, { useEffect, useState } from 'react';

// How many times the files of all the releases of a GitHub project were downloaded, read live.
// `atLeast` is what the page says before the answer, and when there is none:
// GitHub allows 60 reads per hour for each visitor, so the number is kept for the visit.
export default function Downloads({ repo, atLeast }) {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const key = `downloads:${repo}`;
    const show = (n) => n >= atLeast && setTotal(n);
    let saved = 0;
    try {
      saved = Number(sessionStorage.getItem(key));
    } catch {} // storage can be blocked
    if (saved) {
      show(saved);
      return undefined;
    }

    const abort = new AbortController();
    fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`, { signal: abort.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((releases) => {
        const n = releases.flatMap((r) => r.assets).reduce((sum, a) => sum + a.download_count, 0);
        show(n);
        sessionStorage.setItem(key, n);
      })
      .catch(() => {}); // keep the text of the page
    return () => abort.abort();
  }, [repo, atLeast]);

  return total
    ? `${total.toLocaleString('en-US')} downloads so far.`
    : `More than ${atLeast.toLocaleString('en-US')} downloads.`;
}
